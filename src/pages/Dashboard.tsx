import { useMemo } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip,
  ResponsiveContainer, CartesianGrid
} from 'recharts';
import { Flame, Trophy, Zap, Star, Clock } from 'lucide-react';
import { motion } from 'framer-motion';
import { ALL_MODULES } from '@/data/modules';
import { BADGES } from '@/data/badges';
import { BadgeCard } from '@/components/BadgeDisplay';
import type { ProgressState } from '@/hooks/useProgress';
import { getLevelForXp, getXpProgressInLevel, LEVELS, formatXp } from '@/lib/xp';
import { Progress } from '@/components/ui/progress';
import { formatDate } from '@/lib/utils';

interface DashboardProps {
  progress: ProgressState;
}

function StatCard({ label, value, sub, icon, color }: { label: string; value: string | number; sub?: string; icon: React.ReactNode; color: string }) {
  return (
    <motion.div
      whileHover={{ y: -2 }}
      className="rounded-xl border border-white/10 bg-white/5 p-5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-white/40 uppercase tracking-wider mb-1">{label}</p>
          <p className="text-3xl font-bold" style={{ color }}>{value}</p>
          {sub && <p className="text-xs text-white/30 mt-1">{sub}</p>}
        </div>
        <div className="p-2 rounded-lg" style={{ background: `${color}20` }}>
          <div style={{ color }}>{icon}</div>
        </div>
      </div>
    </motion.div>
  );
}

// Generate last 30 days of streak calendar data
function generateStreakData(xpHistory: ProgressState['xpHistory']) {
  const days = 30;
  const today = new Date();
  const data: Array<{ date: string; xp: number; dayLabel: string }> = [];

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const dateStr = d.toDateString();
    const dayXp = xpHistory
      .filter((e) => new Date(e.timestamp).toDateString() === dateStr)
      .reduce((sum, e) => sum + e.amount, 0);
    data.push({
      date: dateStr,
      xp: dayXp,
      dayLabel: d.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
    });
  }
  return data;
}

export default function Dashboard({ progress }: DashboardProps) {
  const level = getLevelForXp(progress.totalXp);
  const xpProgress = getXpProgressInLevel(progress.totalXp);

  const completedCount = progress.completedModules.length;
  const totalModules = ALL_MODULES.length;

  const streakData = useMemo(() => generateStreakData(progress.xpHistory), [progress.xpHistory]);

  const xpCurveData = useMemo(() => {
    const sorted = [...progress.xpHistory].sort(
      (a, b) => new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
    );
    let running = 0;
    return sorted.slice(-30).map((e) => {
      running += e.amount;
      return {
        date: new Date(e.timestamp).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        xp: running,
        delta: e.amount,
      };
    });
  }, [progress.xpHistory]);

  const moduleTimeData = useMemo(() => {
    return ALL_MODULES.filter((m) => progress.completedModules.includes(m.id) || progress.moduleProgress[m.id]?.startedAt).map((m) => ({
      name: m.shortTitle.slice(0, 14),
      hours: m.estimatedHours,
      done: progress.completedModules.includes(m.id),
    }));
  }, [progress]);

  const earnedBadges = BADGES.filter((b) => progress.earnedBadges.includes(b.id));
  const unearnedBadges = BADGES.filter((b) => !progress.earnedBadges.includes(b.id));

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Progress Dashboard</h1>
        <p className="text-white/40 text-sm">Track your journey to Windows Admin mastery</p>
      </div>

      {/* Stats grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <StatCard label="Total XP" value={formatXp(progress.totalXp)} sub={`${level.name} level`} icon={<Zap size={20} />} color="#F59E0B" />
        <StatCard label="Modules Done" value={`${completedCount}/${totalModules}`} sub={`${Math.round(completedCount/totalModules*100)}% complete`} icon={<Trophy size={20} />} color="#10B981" />
        <StatCard label="Badges Earned" value={`${progress.earnedBadges.length}/18`} sub="unique badges" icon={<Star size={20} />} color="#8B5CF6" />
        <StatCard label="Streak" value={`${progress.streak}d`} sub={progress.lastActiveDate ? `Last: ${formatDate(new Date(progress.lastActiveDate ?? '').toISOString())}` : 'No activity yet'} icon={<Flame size={20} />} color="#EF4444" />
      </div>

      {/* Level progress */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <div className="flex items-center justify-between mb-3">
          <div>
            <span className="text-lg font-bold" style={{ color: level.color }}>{level.icon} {level.name}</span>
            <span className="text-white/40 text-sm ml-2">→ {LEVELS[LEVELS.indexOf(level) + 1]?.name ?? 'Max Level'}</span>
          </div>
          <span className="font-mono text-sm text-white/50">{xpProgress.current.toLocaleString()} / {xpProgress.total === 5000 ? '∞' : xpProgress.total.toLocaleString()} XP</span>
        </div>
        <Progress value={xpProgress.percent} indicatorClassName="" style={{ background: `${level.color}20` } as React.CSSProperties} className="h-3" />
        <div className="flex justify-between mt-2">
          {LEVELS.map((l) => (
            <div
              key={l.name}
              className={`text-xs font-medium ${progress.totalXp >= l.minXp ? 'opacity-100' : 'opacity-25'}`}
              style={{ color: l.color }}
            >
              {l.icon}
            </div>
          ))}
        </div>
      </div>

      {/* Charts row */}
      <div className="grid md:grid-cols-2 gap-6">
        {/* XP Curve */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Zap size={14} className="text-amber-400" /> XP Earned Over Time</h3>
          {xpCurveData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <LineChart data={xpCurveData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="date" tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} interval="preserveStartEnd" />
                <YAxis tick={{ fill: '#6b7280', fontSize: 10 }} tickLine={false} axisLine={false} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff' }} />
                <Line type="monotone" dataKey="xp" stroke="#F59E0B" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-white/20 text-sm">Complete modules to see XP chart</div>
          )}
        </div>

        {/* Module hours */}
        <div className="rounded-xl border border-white/10 bg-white/5 p-5">
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Clock size={14} className="text-blue-400" /> Time Invested by Module</h3>
          {moduleTimeData.length > 0 ? (
            <ResponsiveContainer width="100%" height={180}>
              <BarChart data={moduleTimeData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#6b7280', fontSize: 10 }} />
                <YAxis dataKey="name" type="category" tick={{ fill: '#9ca3af', fontSize: 9 }} width={80} />
                <Tooltip contentStyle={{ background: '#0f172a', border: '1px solid #1e293b', borderRadius: '8px', color: '#fff' }} />
                <Bar dataKey="hours" fill="#3B82F6" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-[180px] flex items-center justify-center text-white/20 text-sm">Start modules to track time investment</div>
          )}
        </div>
      </div>

      {/* Streak calendar */}
      <div className="rounded-xl border border-white/10 bg-white/5 p-5">
        <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Flame size={14} className="text-red-400" /> Activity (Last 30 Days)</h3>
        <div className="flex gap-1 flex-wrap">
          {streakData.map((day, i) => {
            const intensity = day.xp === 0 ? 0 : day.xp < 100 ? 1 : day.xp < 300 ? 2 : day.xp < 600 ? 3 : 4;
            const colors = ['#1e293b', '#134e4a', '#065f46', '#047857', '#10b981'];
            return (
              <div
                key={i}
                className="streak-day w-6 h-6 rounded-sm cursor-default"
                style={{ background: colors[intensity] }}
                title={`${day.dayLabel}: ${day.xp} XP`}
              />
            );
          })}
        </div>
        <div className="flex items-center gap-3 mt-2">
          <span className="text-xs text-white/30">Less</span>
          {['#1e293b', '#134e4a', '#065f46', '#047857', '#10b981'].map((c, i) => (
            <div key={i} className="w-4 h-4 rounded-sm" style={{ background: c }} />
          ))}
          <span className="text-xs text-white/30">More</span>
        </div>
      </div>

      {/* Recent badges */}
      {earnedBadges.length > 0 && (
        <div>
          <h3 className="font-semibold text-white mb-4 flex items-center gap-2"><Star size={14} className="text-purple-400" /> Earned Badges ({earnedBadges.length})</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
            {earnedBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earned size="sm" />
            ))}
          </div>
        </div>
      )}

      {/* Locked badges teaser */}
      {unearnedBadges.length > 0 && (
        <div>
          <h3 className="font-semibold text-white/40 mb-4 text-sm">Still to unlock ({unearnedBadges.length})</h3>
          <div className="flex gap-2 flex-wrap">
            {unearnedBadges.slice(0, 6).map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earned={false} size="sm" />
            ))}
            {unearnedBadges.length > 6 && (
              <div className="w-12 h-12 rounded-xl border border-white/5 bg-white/2 flex items-center justify-center text-white/20 text-xs">
                +{unearnedBadges.length - 6}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
