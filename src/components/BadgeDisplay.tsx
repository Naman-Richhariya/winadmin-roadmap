import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, Star } from 'lucide-react';
import type { Badge } from '@/data/types';
import { formatDate } from '@/lib/utils';

interface BadgeCardProps {
  badge: Badge;
  earned: boolean;
  earnedAt?: string;
  size?: 'sm' | 'md' | 'lg';
  onClick?: () => void;
}

export function BadgeCard({ badge, earned, earnedAt, size = 'md', onClick }: BadgeCardProps) {
  const dims = { sm: 48, md: 72, lg: 100 };
  const dim = dims[size];

  return (
    <motion.div
      whileHover={earned ? { scale: 1.05, y: -3 } : { scale: 1.02 }}
      whileTap={earned ? { scale: 0.97 } : {}}
      className={`relative flex flex-col items-center gap-2 rounded-xl border p-3 cursor-pointer transition-all ${
        earned
          ? 'border-white/20 bg-white/5 hover:bg-white/10'
          : 'border-white/5 bg-white/2 opacity-40 grayscale'
      }`}
      onClick={onClick}
      aria-label={`${badge.name} badge — ${earned ? 'earned' : 'not yet earned'}`}
    >
      {earned && (
        <motion.div
          className="absolute inset-0 rounded-xl opacity-20 pointer-events-none badge-shine"
          style={{ background: `radial-gradient(circle at 50% 0%, ${badge.color}, transparent 70%)` }}
        />
      )}

      <div
        style={{ width: dim, height: dim }}
        className="relative"
        dangerouslySetInnerHTML={{ __html: badge.svg }}
      />

      {size !== 'sm' && (
        <>
          <div className="text-center">
            <p className={`font-semibold text-sm ${earned ? 'text-white' : 'text-white/40'}`}>
              {badge.name}
            </p>
            {size === 'lg' && (
              <p className="text-xs text-white/50 mt-1 italic">{badge.flavorText}</p>
            )}
          </div>
          {earned && earnedAt && (
            <div className="flex items-center gap-1 text-xs text-white/40">
              <Calendar size={10} />
              <span>{formatDate(earnedAt)}</span>
            </div>
          )}
          {!earned && (
            <div className="flex items-center gap-1 text-xs text-white/25">
              <Star size={10} />
              <span>Complete module to unlock</span>
            </div>
          )}
        </>
      )}
    </motion.div>
  );
}

interface BadgeRevealProps {
  badge: Badge;
  onClose: () => void;
}

export function BadgeReveal({ badge, onClose }: BadgeRevealProps) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
        onClick={onClose}
      >
        <motion.div
          initial={{ scale: 0.5, opacity: 0, y: 60 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.8, opacity: 0 }}
          transition={{ type: 'spring', stiffness: 300, damping: 25 }}
          className="flex flex-col items-center gap-6 rounded-2xl border border-white/20 bg-slate-900 p-10 max-w-sm w-full mx-4 shadow-2xl"
          onClick={(e) => e.stopPropagation()}
        >
          <motion.div
            animate={{ rotate: [0, -5, 5, -3, 3, 0], scale: [1, 1.1, 1] }}
            transition={{ duration: 1.2, delay: 0.3 }}
            style={{ width: 140, height: 140 }}
            dangerouslySetInnerHTML={{ __html: badge.svg }}
          />

          <div className="text-center space-y-2">
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-xs uppercase tracking-widest text-amber-400 font-mono"
            >
              Badge Unlocked!
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="text-2xl font-bold text-white"
            >
              {badge.name}
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-white/60 italic text-sm"
            >
              "{badge.flavorText}"
            </motion.p>
          </div>

          <motion.button
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            onClick={onClose}
            className="px-6 py-2 rounded-lg bg-white/10 hover:bg-white/20 text-white text-sm transition-colors"
          >
            Continue
          </motion.button>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
