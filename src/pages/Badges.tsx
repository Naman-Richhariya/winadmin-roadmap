import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Lock, Download, Trophy, Share2 } from 'lucide-react';
import { BADGES, MASTER_BADGE } from '@/data/badges';
import { BadgeCard } from '@/components/BadgeDisplay';
import { Button } from '@/components/ui/button';
import type { ProgressState } from '@/hooks/useProgress';
import { downloadSvgAsPng } from '@/lib/exporters';
import { formatDate } from '@/lib/utils';

interface BadgesProps {
  progress: ProgressState;
}

export default function Badges({ progress }: BadgesProps) {
  const [selectedBadge, setSelectedBadge] = useState<string | null>(null);
  const [showMasterModal, setShowMasterModal] = useState(false);

  const earnedIds = new Set(progress.earnedBadges);
  const earnedBadges = BADGES.filter((b) => earnedIds.has(b.id));
  const unearnedBadges = BADGES.filter((b) => !earnedIds.has(b.id));

  function handleDownloadMasterBadge() {
    const container = document.getElementById('master-badge-svg-container');
    const svg = container?.querySelector('svg');
    if (svg) {
      downloadSvgAsPng(svg as SVGElement, `WinAdmin-Master-Badge-${progress.userName}.png`, 600);
    }
  }

  function buildLinkedInPost() {
    const text = encodeURIComponent(
      `🎉 I just completed the WinAdmin Mastery Roadmap — all 18 modules covering Windows Server, Active Directory, PowerShell automation, Hyper-V clustering, PKI, and Microsoft Entra hybrid identity!\n\n18 modules ✓\n${progress.earnedBadges.length} badges ✓\n${progress.totalXp.toLocaleString()} XP ✓\n\nFrom AD foundations to hybrid identity — ready for ₹8-12 LPA Wintel / Windows Admin roles.\n\n#WindowsAdmin #ActiveDirectory #PowerShell #MicrosoftEntra #Intune #WintelEngineer`
    );
    window.open(`https://www.linkedin.com/sharing/share-offsite/?url=https://github.com&summary=${text}`, '_blank');
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-8">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Badge Collection</h1>
        <p className="text-white/40 text-sm">{earnedBadges.length} of 18 badges earned</p>
      </div>

      {/* Master Badge */}
      <motion.div
        className={`rounded-2xl border-2 p-6 ${
          progress.masterBadgeEarned
            ? 'border-amber-500/50 bg-gradient-to-br from-amber-500/10 to-slate-900'
            : 'border-white/10 bg-white/2 opacity-60'
        }`}
      >
        <div className="flex items-start gap-6 flex-wrap">
          <div
            id="master-badge-svg-container"
            className={`w-32 h-32 flex-shrink-0 ${!progress.masterBadgeEarned ? 'grayscale' : ''}`}
            dangerouslySetInnerHTML={{ __html: MASTER_BADGE.svg }}
          />
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              {progress.masterBadgeEarned ? (
                <motion.div
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="flex items-center gap-2 bg-amber-500/20 border border-amber-500/40 rounded-full px-3 py-1"
                >
                  <Trophy size={12} className="text-amber-400" />
                  <span className="text-amber-300 text-xs font-bold uppercase tracking-wide">Unlocked!</span>
                </motion.div>
              ) : (
                <div className="flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-3 py-1">
                  <Lock size={12} className="text-white/30" />
                  <span className="text-white/30 text-xs">Complete all 18 modules to unlock</span>
                </div>
              )}
            </div>
            <h2 className={`text-xl font-bold mb-2 ${progress.masterBadgeEarned ? 'text-amber-300' : 'text-white/30'}`}>
              {MASTER_BADGE.name}
            </h2>
            <p className={`text-sm italic mb-4 ${progress.masterBadgeEarned ? 'text-white/60' : 'text-white/20'}`}>
              "{MASTER_BADGE.flavorText}"
            </p>
            {progress.masterBadgeEarned && (
              <div className="flex gap-3 flex-wrap">
                <Button variant="gold" size="sm" onClick={handleDownloadMasterBadge}>
                  <Download size={13} /> Download as PNG
                </Button>
                <Button variant="outline" size="sm" onClick={buildLinkedInPost}>
                  <Share2 size={13} /> Share on LinkedIn
                </Button>
                <Button variant="ghost" size="sm" onClick={() => setShowMasterModal(true)}>
                  View Full Badge
                </Button>
              </div>
            )}
            {!progress.masterBadgeEarned && (
              <div className="mt-2">
                <div className="flex justify-between text-xs text-white/30 mb-1">
                  <span>Progress</span>
                  <span>{earnedBadges.length} / 18 badges</span>
                </div>
                <div className="h-1.5 rounded-full bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-amber-500/50 rounded-full transition-all"
                    style={{ width: `${(earnedBadges.length / 18) * 100}%` }}
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </motion.div>

      {/* Earned badges */}
      {earnedBadges.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white mb-4 flex items-center gap-2">
            <Star size={16} className="text-amber-400" /> Earned ({earnedBadges.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {earnedBadges.map((badge) => (
              <BadgeCard
                key={badge.id}
                badge={badge}
                earned
                size="md"
                onClick={() => setSelectedBadge(badge.id === selectedBadge ? null : badge.id)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Unearned badges */}
      {unearnedBadges.length > 0 && (
        <div>
          <h2 className="text-lg font-semibold text-white/30 mb-4 flex items-center gap-2">
            <Lock size={16} /> Locked ({unearnedBadges.length})
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {unearnedBadges.map((badge) => (
              <BadgeCard key={badge.id} badge={badge} earned={false} size="md" />
            ))}
          </div>
        </div>
      )}

      {/* Master badge full-screen modal */}
      <AnimatePresence>
        {showMasterModal && progress.masterBadgeEarned && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm"
            onClick={() => setShowMasterModal(false)}
          >
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="flex flex-col items-center gap-8 p-8"
              onClick={(e) => e.stopPropagation()}
            >
              <div
                className="w-64 h-64"
                dangerouslySetInnerHTML={{ __html: MASTER_BADGE.svg }}
              />
              <div className="text-center">
                <h2 className="text-3xl font-bold text-amber-300 mb-2">{MASTER_BADGE.name}</h2>
                <p className="text-white/60 italic">"{MASTER_BADGE.flavorText}"</p>
                <p className="text-white/40 text-sm mt-2">Earned by {progress.userName}</p>
              </div>
              <div className="flex gap-3">
                <Button variant="gold" onClick={handleDownloadMasterBadge}>
                  <Download size={14} /> Download PNG
                </Button>
                <Button variant="outline" onClick={buildLinkedInPost}>
                  <Share2 size={14} /> LinkedIn
                </Button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
