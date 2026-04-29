import { useState, useRef } from 'react';
import { Download, Upload, Trash2, User, AlertTriangle, CheckCircle, Info } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from '@/components/ui/button';
import { exportProgressToJson, downloadJson } from '@/lib/exporters';
import type { ProgressState } from '@/hooks/useProgress';

interface SettingsProps {
  progress: ProgressState;
  importProgress: (data: ProgressState) => void;
  resetProgress: () => void;
  setUserName: (name: string) => void;
}

export default function Settings({ progress, importProgress, resetProgress, setUserName }: SettingsProps) {
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [importError, setImportError] = useState<string | null>(null);
  const [importSuccess, setImportSuccess] = useState(false);
  const [userName, setUserNameLocal] = useState(progress.userName);
  const fileRef = useRef<HTMLInputElement>(null);

  function handleExport() {
    const json = exportProgressToJson(progress);
    downloadJson(json, `winadmin-progress-${new Date().toISOString().split('T')[0]}.json`);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const data = JSON.parse(ev.target?.result as string) as ProgressState;
        if (!data.completedModules || !data.totalXp) throw new Error('Invalid progress file');
        importProgress(data);
        setImportSuccess(true);
        setImportError(null);
        setTimeout(() => setImportSuccess(false), 3000);
      } catch {
        setImportError('Invalid file format. Please use a progress file exported from this app.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function handleReset() {
    resetProgress();
    setShowResetConfirm(false);
  }

  function handleSaveName() {
    setUserName(userName);
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Settings</h1>
        <p className="text-white/40 text-sm">Manage your data and preferences</p>
      </div>

      {/* Profile */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-4">
        <h2 className="font-semibold text-white flex items-center gap-2"><User size={14} /> Profile</h2>
        <div className="flex gap-3 items-end">
          <div className="flex-1">
            <label className="text-xs text-white/50 mb-1.5 block">Your name (used on Master Badge)</label>
            <input
              type="text"
              value={userName}
              onChange={(e) => setUserNameLocal(e.target.value)}
              className="w-full bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white placeholder:text-white/20 outline-none focus:border-blue-500/50"
              placeholder="Enter your name"
            />
          </div>
          <Button size="sm" onClick={handleSaveName}>Save</Button>
        </div>
      </div>

      {/* Data Management */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5 space-y-4">
        <h2 className="font-semibold text-white">Data Management</h2>

        {/* Summary */}
        <div className="grid grid-cols-3 gap-3">
          {[
            { label: 'Modules Done', value: progress.completedModules.length },
            { label: 'Total XP', value: progress.totalXp.toLocaleString() },
            { label: 'Badges', value: progress.earnedBadges.length },
          ].map(({ label, value }) => (
            <div key={label} className="bg-white/5 rounded-lg p-3 text-center">
              <p className="text-lg font-bold text-white">{value}</p>
              <p className="text-xs text-white/40">{label}</p>
            </div>
          ))}
        </div>

        {/* Export */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-blue-500/5 border border-blue-500/20">
          <Download size={16} className="text-blue-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Export Progress</p>
            <p className="text-xs text-white/40 mb-2">Download your complete progress as a JSON file for backup or migration.</p>
            <Button variant="outline" size="sm" onClick={handleExport}>
              <Download size={12} /> Export to JSON
            </Button>
          </div>
        </div>

        {/* Import */}
        <div className="flex items-start gap-3 p-4 rounded-lg bg-amber-500/5 border border-amber-500/20">
          <Upload size={16} className="text-amber-400 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <p className="text-sm font-medium text-white">Import Progress</p>
            <p className="text-xs text-white/40 mb-2">Restore progress from a previously exported JSON file. This will overwrite current progress.</p>
            <input ref={fileRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
            <Button variant="outline" size="sm" onClick={() => fileRef.current?.click()}>
              <Upload size={12} /> Import from JSON
            </Button>
            <AnimatePresence>
              {importError && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-red-400 mt-2 flex items-center gap-1">
                  <AlertTriangle size={11} /> {importError}
                </motion.p>
              )}
              {importSuccess && (
                <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                  <CheckCircle size={11} /> Progress imported successfully!
                </motion.p>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Reset */}
      <div className="rounded-xl border border-red-500/20 bg-red-500/5 p-5 space-y-3">
        <h2 className="font-semibold text-red-400 flex items-center gap-2"><Trash2 size={14} /> Danger Zone</h2>
        <p className="text-sm text-white/50">Permanently delete all progress, badges, XP, and notes. This cannot be undone.</p>

        {!showResetConfirm ? (
          <Button variant="destructive" size="sm" onClick={() => setShowResetConfirm(true)}>
            <Trash2 size={12} /> Reset Everything
          </Button>
        ) : (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            className="space-y-3"
          >
            <div className="flex items-start gap-2 p-3 bg-red-500/10 rounded-lg border border-red-500/30">
              <AlertTriangle size={14} className="text-red-400 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-300">This will erase ALL your progress including {progress.completedModules.length} completed modules, {progress.totalXp.toLocaleString()} XP, and {progress.earnedBadges.length} badges. Are you absolutely sure?</p>
            </div>
            <div className="flex gap-2">
              <Button variant="destructive" size="sm" onClick={handleReset}>Yes, Reset Everything</Button>
              <Button variant="ghost" size="sm" onClick={() => setShowResetConfirm(false)}>Cancel</Button>
            </div>
          </motion.div>
        )}
      </div>

      {/* Storage info */}
      <div className="rounded-xl border border-white/5 bg-white/2 p-4 flex items-start gap-3">
        <Info size={14} className="text-white/20 mt-0.5 flex-shrink-0" />
        <p className="text-xs text-white/30 leading-relaxed">
          All data is stored locally in your browser's localStorage. No account required. No data is sent to any server. Export regularly to a JSON backup to avoid losing progress if you clear browser data. Data key prefix: <code className="font-mono bg-white/10 px-1 rounded">winadmin_</code>
        </p>
      </div>
    </div>
  );
}
