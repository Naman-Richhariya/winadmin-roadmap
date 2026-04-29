import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { Map, Lock, CheckCircle, Zap, Circle } from 'lucide-react';
import RoadmapGraph from '@/components/RoadmapGraph';
import type { ModuleStatus } from '@/data/types';
import { ALL_MODULES } from '@/data/modules';

interface HomeProps {
  getModuleStatus: (id: string) => ModuleStatus;
  completedCount: number;
  totalXp: number;
}

const TRACK_INFO = [
  { num: 1, label: 'Core Windows Server', color: '#3B82F6' },
  { num: 2, label: 'Automation & Scripting', color: '#06B6D4' },
  { num: 3, label: 'Virtualization & HA', color: '#8B5CF6' },
  { num: 4, label: 'Security, Patching, PKI', color: '#F59E0B' },
  { num: 5, label: 'Cloud & Hybrid Identity', color: '#10B981' },
];

export default function Home({ getModuleStatus, completedCount }: HomeProps) {
  const stats = useMemo(() => {
    const locked = ALL_MODULES.filter((m) => getModuleStatus(m.id) === 'locked').length;
    const available = ALL_MODULES.filter((m) => getModuleStatus(m.id) === 'available').length;
    const inProgress = ALL_MODULES.filter((m) => getModuleStatus(m.id) === 'in-progress').length;
    return { locked, available, inProgress, completed: completedCount };
  }, [getModuleStatus, completedCount]);

  return (
    <div className="flex flex-col h-[calc(100vh-56px)]">
      {/* Top legend bar */}
      <div className="flex-shrink-0 flex items-center justify-between px-4 py-2 border-b border-white/10 bg-slate-950/50 flex-wrap gap-2">
        <div className="flex items-center gap-4">
          <span className="text-xs text-white/40 font-mono uppercase tracking-wider">Tracks</span>
          {TRACK_INFO.map((t) => (
            <div key={t.num} className="flex items-center gap-1.5">
              <div className="w-2.5 h-2.5 rounded-sm" style={{ background: t.color }} />
              <span className="text-xs text-white/60 hidden lg:block">{t.label}</span>
              <span className="text-xs text-white/60 lg:hidden">T{t.num}</span>
            </div>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Lock size={11} className="text-gray-500" /><span className="text-xs text-white/30">{stats.locked} locked</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Circle size={11} className="text-blue-400" /><span className="text-xs text-white/50">{stats.available} available</span>
          </div>
          <div className="flex items-center gap-1.5">
            <Zap size={11} className="text-amber-400" /><span className="text-xs text-amber-300/70">{stats.inProgress} in progress</span>
          </div>
          <div className="flex items-center gap-1.5">
            <CheckCircle size={11} className="text-emerald-400" /><span className="text-xs text-emerald-300/70">{stats.completed} done</span>
          </div>
        </div>
      </div>

      {/* Graph */}
      <div className="flex-1 relative">
        {completedCount === 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="absolute top-4 left-1/2 -translate-x-1/2 z-10 bg-blue-600/90 backdrop-blur-sm text-white text-xs px-4 py-2 rounded-full flex items-center gap-2 shadow-lg pointer-events-none"
          >
            <Map size={12} />
            Click any blue node to begin your first module
          </motion.div>
        )}
        <RoadmapGraph getModuleStatus={getModuleStatus} />
      </div>

      {/* Mobile module list fallback */}
      <div className="md:hidden flex-shrink-0 border-t border-white/10 bg-slate-950 max-h-48 overflow-y-auto">
        <div className="p-3 space-y-2">
          {ALL_MODULES.map((mod) => {
            const status = getModuleStatus(mod.id);
            return (
              <a
                key={mod.id}
                href={`/module/${mod.id}`}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-xs transition-colors ${
                  status === 'locked'
                    ? 'bg-white/5 text-white/30 pointer-events-none'
                    : status === 'completed'
                    ? 'bg-emerald-500/10 text-emerald-300'
                    : 'bg-blue-500/10 text-blue-300 hover:bg-blue-500/20'
                }`}
              >
                <span>{mod.shortTitle}</span>
                {status === 'locked' && <Lock size={10} />}
                {status === 'completed' && <CheckCircle size={10} />}
                {status === 'in-progress' && <Zap size={10} className="text-amber-400" />}
              </a>
            );
          })}
        </div>
      </div>
    </div>
  );
}
