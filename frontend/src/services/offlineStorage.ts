/**
 * IndexedDB Offline Storage and Synchronization Service
 * =====================================================
 * Enables offline quiz taking, local curriculum caching, and conflict-free background sync.
 */

const DB_NAME = 'RuralEduOfflineDB';
const DB_VERSION = 1;

export interface OfflineAttempt {
  client_uuid: string;
  student_id: string;
  subject_id: string;
  topic: string;
  difficulty_level: string;
  total_questions: number;
  correct_answers: number;
  time_taken_seconds: number;
  client_timestamp: string;
  responses: Array<{
    question_id: string;
    topic: string;
    selected_option: number;
    is_correct: boolean;
    response_time_seconds: number;
  }>;
}

export function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = (event) => {
      const db = (event.target as IDBOpenDBRequest).result;

      // Store 1: Curriculum package (subjects, lessons, questions)
      if (!db.objectStoreNames.contains('curriculum_cache')) {
        db.createObjectStore('curriculum_cache', { keyPath: 'key' });
      }

      // Store 2: Offline attempts queue waiting for network reconnection
      if (!db.objectStoreNames.contains('offline_attempts_queue')) {
        db.createObjectStore('offline_attempts_queue', { keyPath: 'client_uuid' });
      }

      // Store 3: Sync logs and history
      if (!db.objectStoreNames.contains('sync_logs')) {
        db.createObjectStore('sync_logs', { keyPath: 'batch_id' });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

/**
 * Cache complete curriculum package locally for offline access
 */
export async function cacheCurriculumPackage(pkg: any): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('curriculum_cache', 'readwrite');
    const store = tx.objectStore('curriculum_cache');
    store.put({ key: 'package', data: pkg, cached_at: new Date().toISOString() });
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Retrieve cached curriculum package from IndexedDB
 */
export async function getCachedCurriculum(): Promise<any | null> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('curriculum_cache', 'readonly');
    const store = tx.objectStore('curriculum_cache');
    const req = store.get('package');
    req.onsuccess = () => resolve(req.result ? req.result.data : null);
    req.onerror = () => reject(req.error);
  });
}

/**
 * Queue an offline quiz attempt in IndexedDB
 */
export async function queueOfflineAttempt(attempt: OfflineAttempt): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('offline_attempts_queue', 'readwrite');
    const store = tx.objectStore('offline_attempts_queue');
    store.put(attempt);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Retrieve all offline attempts waiting for sync
 */
export async function getPendingOfflineAttempts(): Promise<OfflineAttempt[]> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('offline_attempts_queue', 'readonly');
    const store = tx.objectStore('offline_attempts_queue');
    const req = store.getAll();
    req.onsuccess = () => resolve(req.result || []);
    req.onerror = () => reject(req.error);
  });
}

/**
 * Remove successfully synced attempts by client_uuid
 */
export async function removeSyncedAttempt(client_uuid: string): Promise<void> {
  const db = await openDatabase();
  return new Promise((resolve, reject) => {
    const tx = db.transaction('offline_attempts_queue', 'readwrite');
    const store = tx.objectStore('offline_attempts_queue');
    store.delete(client_uuid);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error);
  });
}

/**
 * Synchronize all pending offline attempts with backend
 */
export async function syncPendingAttempts(studentId: string): Promise<{ synced: number; duplicates: number; xp: number; badges: any[] }> {
  const pending = await getPendingOfflineAttempts();
  if (pending.length === 0) {
    return { synced: 0, duplicates: 0, xp: 0, badges: [] };
  }

  const batchId = `batch-${Date.now()}`;
  const response = await fetch('/api/sync/batch', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      student_id: studentId,
      batch_id: batchId,
      attempts: pending
    })
  });

  if (!response.ok) {
    throw new Error('Sync failed on server');
  }

  let data: any = {};
  try {
    const text = await response.text();
    data = text ? JSON.parse(text) : {};
  } catch (e) {
    data = {};
  }

  // Clean up synced items from IndexedDB
  for (const item of pending) {
    await removeSyncedAttempt(item.client_uuid);
  }

  return {
    synced: data.synced_count,
    duplicates: data.duplicate_count,
    xp: data.total_xp_awarded,
    badges: data.unlocked_badges || []
  };
}
