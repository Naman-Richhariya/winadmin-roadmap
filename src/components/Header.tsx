import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  Map, LayoutDashboard, Award, FileText, Settings,
  Flame, Zap, Star, Sun, Moon, Trophy
} from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import { getLevelForXp, getXpProgressInLevel, formatXp } from '@/lib/xp';
import { ALL_MODULES } from '@/data/modules';

interface HeaderProps {
  totalXp: number;
  completedCount: number;
  badgesCount: number;
  streak: number;
  theme: 'dark' | 'light';
  onToggleTheme: () => void;
  masterBadgeEarned: boolean;
}

const NAV_ITEMS = [
  { to: '/', label: 'Roadmap', icon: Map },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/badges', label: 'Badges', icon: Award },
  { to: '/export', label: 'Resume', icon: FileText },
  { to: '/settings', label: 'Settings', icon: Settings },
];

export default function Header({
  totalXp,
  completedCount,
  badgesCount,
  streak,
  theme,
  onToggleTheme,
  masterBadgeEarned,
}: HeaderProps) {
  const location = useLocation();
  const level = getLevelForXp(totalXp);
  const xpProgress = getXpProgressInLevel(totalXp);
  const totalModules = ALL_MODULES.length;
  const overallPercent = Math.round((completedCount / totalModules) * 100);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/90 backdrop-blur-md">
      <div className="max-w-screen-2xl mx-auto px-4">
        <div className="flex items-center justify-between h-14 gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center">
              <Map size={14} className="text-white" />
            </div>
            <span className="font-bold text-white text-sm hidden sm:block">WinAdmin Mastery</span>
          </Link>

          {/* Nav */}
          <nav className="hidden md:flex items-center gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
              const active = to === '/' ? location.pathname === '/' : location.pathname.startsWith(to);
              return (
                <Link
                  key={to}
                  to={to}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                    active
                      ? 'bg-blue-600/20 text-blue-400'
                      : 'text-white/50 hover:text-white hover:bg-white/10'
                  }`}
                >
                  <Icon size={13} />
                  {label}
                </Link>
              );
            })}
          </nav>

          {/* Stats bar */}
          <div className="flex items-center gap-3 flex-shrink-0">
            {/* Streak */}
            <div className="hidden sm:flex items-center gap-1.5 bg-amber-500/10 border border-amber-500/20 rounded-lg px-2.5 py-1">
              <Flame size={13} className="text-amber-400" />
              <span className="text-amber-300 text-xs font-mono font-bold">{streak}d</span>
            </div>

            {/* XP + Level */}
            <div className="hidden sm:flex flex-col items-end gap-0.5 min-w-[120px]">
              <div className="flex items-center gap-1.5 w-full justify-between">
                <span className="text-xs font-semibold" style={{ color: level.color }}>
                  {level.icon} {level.name}
                </span>
                <span className="text-xs text-white/50 font-mono">{formatXp(totalXp)} XP</span>
              </div>
              <Progress
                value={xpProgress.percent}
                className="h-1 w-full"
                indicatorClassName=""
                style={{ '--tw-bg-opacity': 1 } as React.CSSProperties}
              />
            </div>

            {/* Badges */}
            <div className="flex items-center gap-1.5 bg-purple-500/10 border border-purple-500/20 rounded-lg px-2.5 py-1">
              <Star size={13} className="text-purple-400" />
              <span className="text-purple-300 text-xs font-mono font-bold">{badgesCount}/18</span>
            </div>

            {/* Progress */}
            <div className="hidden sm:flex items-center gap-1.5 bg-emerald-500/10 border border-emerald-500/20 rounded-lg px-2.5 py-1">
              <Zap size={13} className="text-emerald-400" />
              <span className="text-emerald-300 text-xs font-mono font-bold">{overallPercent}%</span>
            </div>

            {/* Master badge indicator */}
            {masterBadgeEarned && (
              <motion.div
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="flex items-center gap-1.5 bg-amber-500/20 border border-amber-500/40 rounded-lg px-2.5 py-1"
              >
                <Trophy size={13} className="text-amber-400" />
                <span className="text-amber-300 text-xs font-bold">MASTER</span>
              </motion.div>
            )}

            {/* Theme toggle */}
            <button
              onClick={onToggleTheme}
              className="w-7 h-7 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 flex items-center justify-center transition-colors"
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? <Sun size={13} className="text-yellow-400" /> : <Moon size={13} className="text-blue-400" />}
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
