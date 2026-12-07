import React, { useState, useEffect } from 'react';
import { 
  Wifi, WifiOff, Download, RefreshCw, CheckCircle2, 
  Database, ShieldCheck, AlertCircle, Clock, Sparkles
} from 'lucide-react';
import { api, UserSession } from '../services/api';
import { 
  cacheCurriculumPackage, getCachedCurriculum, 
  getPendingOfflineAttempts, syncPendingAttempts 
} from '../services/offlineStorage';

interface OfflineLearningPageProps {
  user: UserSession;
  language: string;
}

export const OfflineLearningPage: React.FC<OfflineLearningPageProps> = ({
  user,
  language
}) => {
  const [isOnline, setIsOnline] = useState<boolean>(navigator.onLine);
  const [cachedData, setCachedData] = useState<any>(null);
  const [pendingAttempts, setPendingAttempts] = useState<any[]>([]);
  const [isDownloading, setIsDownloading] = useState<boolean>(false);
  const [isSyncing, setIsSyncing] = useState<boolean>(false);
  const [syncStatusMsg, setSyncStatusMsg] = useState<string>('');

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    loadStatus();

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const loadStatus = async () => {
    try {
      const cached = await getCachedCurriculum();
      setCachedData(cached);
      const pending = await getPendingOfflineAttempts();
      setPendingAttempts(pending);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDownloadCurriculum = async () => {
    setIsDownloading(true);
    setSyncStatusMsg('');
    try {
      const pkg = await api.getOfflinePackage();
      await cacheCurriculumPackage(pkg);
      setCachedData(pkg);
      setSyncStatusMsg(`Successfully cached ${pkg.lessons.length} lessons & ${pkg.questions.length} questions in IndexedDB!`);
    } catch (e) {
      setSyncStatusMsg('Failed to download curriculum. Ensure internet is active.');
    } finally {
      setIsDownloading(false);
    }
  };

  const handleSyncNow = async () => {
    if (pendingAttempts.length === 0) return;
    setIsSyncing(true);
    setSyncStatusMsg('');
    try {
      const res = await syncPendingAttempts(user.id);
      setSyncStatusMsg(`Sync completed! ${res.synced} attempt(s) reconciled, ${res.duplicates} duplicates ignored. Earned +${res.xp} XP!`);
      const updatedPending = await getPendingOfflineAttempts();
      setPendingAttempts(updatedPending);
    } catch (e) {
      setSyncStatusMsg('Sync failed on server. Try again when connectivity stabilizes.');
    } finally {
      setIsSyncing(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d0f18] text-gray-100 py-8 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto space-y-8">
      {/* Top Header */}
      <div className="bg-[#121626] border border-amber-900/40 rounded-3xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/20 text-amber-300 text-xs font-semibold mb-2 border border-amber-500/30">
            <WifiOff className="w-4 h-4" />
            <span>PWA Offline-First Architecture</span>
          </div>
          <h1 className="text-2xl font-extrabold text-white">Offline Learning & Sync Hub</h1>
          <p className="text-xs text-gray-400 mt-1 max-w-xl">
            Never stop learning. Download curriculum packages to take interactive quizzes offline, then sync progress back to the cloud when you connect.
          </p>
        </div>

        {/* Live Network State Badge */}
        <div className={`flex items-center gap-3 px-5 py-3 rounded-2xl border ${
          isOnline 
            ? 'bg-emerald-950/40 border-emerald-700/50 text-emerald-300' 
            : 'bg-amber-950/40 border-amber-700/50 text-amber-300'
        }`}>
          {isOnline ? <Wifi className="w-6 h-6 text-emerald-400" /> : <WifiOff className="w-6 h-6 text-amber-400" />}
          <div>
            <div className="text-xs font-bold">{isOnline ? 'Online Connected' : 'Offline Mode'}</div>
            <div className="text-[10px] text-gray-400">{isOnline ? 'Direct Cloud Sync Active' : 'Saving to IndexedDB Queue'}</div>
          </div>
        </div>
      </div>

      {syncStatusMsg && (
        <div className="p-4 rounded-2xl bg-purple-950/40 border border-purple-500/50 text-purple-200 text-xs flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-pink-400 shrink-0" />
          <span>{syncStatusMsg}</span>
        </div>
      )}

      {/* IndexedDB Cache Status Card */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-purple-400" />
              <span>Local IndexedDB Cache Status</span>
            </h2>
            <p className="text-xs text-gray-400">Stores subjects, lessons, and questions locally on your phone or computer</p>
          </div>

          <button
            onClick={handleDownloadCurriculum}
            disabled={isDownloading || !isOnline}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 disabled:opacity-40 text-white font-semibold text-xs shadow-md shadow-purple-600/30 transition-all shrink-0"
          >
            <Download className={`w-4 h-4 ${isDownloading ? 'animate-bounce' : ''}`} />
            <span>{isDownloading ? 'Downloading Packages...' : 'Download / Update Offline Package'}</span>
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Cached Subjects</div>
            <div className="text-xl font-bold text-white mt-1">
              {cachedData ? cachedData.subjects?.length : 0} Subjects
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Cached Lessons</div>
            <div className="text-xl font-bold text-purple-300 mt-1">
              {cachedData ? cachedData.lessons?.length : 0} Lessons
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">Cached Questions</div>
            <div className="text-xl font-bold text-pink-300 mt-1">
              {cachedData ? cachedData.questions?.length : 0} Questions
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800">
            <div className="text-[10px] text-gray-400 uppercase font-semibold">PWA Offline State</div>
            <div className="text-sm font-bold text-emerald-400 mt-1.5 flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" /> Ready to Study
            </div>
          </div>
        </div>
      </div>

      {/* Pending Offline Attempts Queue */}
      <div className="bg-[#121626] border border-slate-800 rounded-3xl p-6 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-amber-400" />
              <span>Pending Offline Quiz Queue ({pendingAttempts.length})</span>
            </h2>
            <p className="text-xs text-gray-400">Quiz attempts taken while disconnected, waiting to upload</p>
          </div>

          <button
            onClick={handleSyncNow}
            disabled={isSyncing || pendingAttempts.length === 0 || !isOnline}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-500 hover:to-orange-500 disabled:opacity-40 text-white font-semibold text-xs shadow-md shadow-amber-600/30 transition-all shrink-0"
          >
            <RefreshCw className={`w-4 h-4 ${isSyncing ? 'animate-spin' : ''}`} />
            <span>{isSyncing ? 'Syncing Queue...' : `Sync All Attempts (${pendingAttempts.length})`}</span>
          </button>
        </div>

        {pendingAttempts.length === 0 ? (
          <div className="p-8 text-center bg-slate-900/40 rounded-2xl border border-slate-800/80 text-xs text-gray-400">
            All offline attempts have been synchronized! No pending items in IndexedDB queue.
          </div>
        ) : (
          <div className="space-y-2">
            {pendingAttempts.map((item, idx) => (
              <div 
                key={item.client_uuid || idx}
                className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-white">{item.topic} ({item.difficulty_level})</div>
                  <div className="text-[11px] text-gray-400 mt-0.5">
                    Score: {item.correct_answers}/{item.total_questions} • UUID: {item.client_uuid?.substring(0, 15)}...
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-amber-950/60 text-amber-300 border border-amber-800/50 text-[10px] font-semibold">
                  Pending Upload
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Deduplication & Conflict Handling Note */}
      <div className="p-5 rounded-2xl bg-indigo-950/20 border border-indigo-900/30 text-xs text-gray-300 space-y-2">
        <div className="font-bold text-indigo-300 flex items-center gap-1.5">
          <ShieldCheck className="w-4 h-4" />
          <span>Conflict Prevention & Deduplication Engine</span>
        </div>
        <p className="leading-relaxed">
          Every offline attempt receives a client-side cryptographically unique UUID. When internet connectivity is restored, 
          the synchronization endpoint reconciles records sequentially through the Deep Knowledge Tracing engine, 
          preventing duplicate XP inflation and updating the student's mastery profile chronologically.
        </p>
      </div>
    </div>
  );
};
