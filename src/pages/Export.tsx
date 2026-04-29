import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, MessageSquare, FileText, CheckCircle, AlertCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { generateResumeBullets } from '@/lib/exporters';
import type { ProgressState } from '@/hooks/useProgress';
import { ALL_MODULES } from '@/data/modules';

interface ExportProps {
  progress: ProgressState;
}

type TabId = 'resume' | 'interview';

export default function Export({ progress }: ExportProps) {
  const [activeTab, setActiveTab] = useState<TabId>('resume');
  const [copied, setCopied] = useState(false);

  const bullets = generateResumeBullets(progress.completedModules);

  const revisitQuestions = ALL_MODULES.flatMap((mod) =>
    mod.interviewQuestions
      .filter((q) => progress.moduleProgress[mod.id]?.interviewConfidence?.[q.id] === 'revisit')
      .map((q) => ({ ...q, moduleName: mod.shortTitle }))
  );

  const shakyQuestions = ALL_MODULES.flatMap((mod) =>
    mod.interviewQuestions
      .filter((q) => progress.moduleProgress[mod.id]?.interviewConfidence?.[q.id] === 'shaky')
      .map((q) => ({ ...q, moduleName: mod.shortTitle }))
  );

  function copyBullets() {
    navigator.clipboard.writeText(bullets.join('\n\n• ').replace(/^/, '• '));
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  function downloadBullets() {
    const text = `WINDOWS ADMINISTRATOR — RESUME BULLETS\nGenerated from WinAdmin Mastery Roadmap\n${'='.repeat(50)}\n\n${bullets.map((b) => `• ${b}`).join('\n\n')}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'WinAdmin_Resume_Bullets.txt';
    a.click();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white mb-1">Resume & Interview Helper</h1>
        <p className="text-white/40 text-sm">Generate resume bullets and review interview questions from your progress</p>
      </div>

      <div className="flex gap-2">
        {([['resume', 'Resume Bullets', FileText], ['interview', 'Interview Bank', MessageSquare]] as const).map(([id, label, Icon]) => (
          <button
            key={id}
            onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              activeTab === id ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30' : 'text-white/50 hover:text-white bg-white/5'
            }`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {activeTab === 'resume' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          <div className="flex items-center justify-between flex-wrap gap-3">
            <div>
              <p className="text-white font-medium">{bullets.length} resume bullets generated</p>
              <p className="text-white/40 text-sm">Based on {progress.completedModules.length} completed modules</p>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" size="sm" onClick={copyBullets}>
                {copied ? <><CheckCircle size={13} /> Copied!</> : <><Copy size={13} /> Copy All</>}
              </Button>
              <Button variant="default" size="sm" onClick={downloadBullets}>
                <Download size={13} /> Download .txt
              </Button>
            </div>
          </div>

          {bullets.length === 0 ? (
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center">
              <AlertCircle size={40} className="mx-auto text-white/20 mb-3" />
              <p className="text-white/50">Complete modules to generate resume bullets.</p>
              <p className="text-white/30 text-sm mt-1">Each completed module auto-generates a professional resume bullet point.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {bullets.map((bullet, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="flex gap-3 p-4 rounded-xl border border-white/10 bg-white/5 group hover:bg-white/10 transition-colors"
                >
                  <div className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-2 flex-shrink-0" />
                  <p className="text-sm text-white/80 leading-relaxed flex-1">{bullet}</p>
                  <button
                    onClick={() => { navigator.clipboard.writeText(bullet); }}
                    className="opacity-0 group-hover:opacity-100 flex-shrink-0 transition-opacity"
                    aria-label="Copy bullet"
                  >
                    <Copy size={12} className="text-white/40 hover:text-white" />
                  </button>
                </motion.div>
              ))}
            </div>
          )}

          {/* What's coming */}
          {progress.completedModules.length < 18 && (
            <div className="rounded-xl border border-white/5 bg-white/2 p-4">
              <p className="text-xs font-semibold text-white/30 uppercase tracking-wider mb-2">Upcoming bullets (complete these modules)</p>
              <div className="space-y-1">
                {ALL_MODULES.filter((m) => !progress.completedModules.includes(m.id)).slice(0, 3).map((m) => (
                  <p key={m.id} className="text-xs text-white/20 flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-white/10" />{m.shortTitle} → auto-generates a resume bullet
                  </p>
                ))}
              </div>
            </div>
          )}
        </motion.div>
      )}

      {activeTab === 'interview' && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
          {revisitQuestions.length > 0 && (
            <div>
              <h3 className="font-semibold text-red-400 mb-3 flex items-center gap-2">
                <AlertCircle size={14} /> Need to Revisit ({revisitQuestions.length})
              </h3>
              <div className="space-y-3">
                {revisitQuestions.map((q) => (
                  <div key={q.id} className="p-4 rounded-xl border border-red-500/20 bg-red-500/5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-white">{q.question}</p>
                      <span className="text-xs text-red-400/70 flex-shrink-0 border border-red-500/20 rounded px-1.5 py-0.5">{q.moduleName}</span>
                    </div>
                    <details className="mt-2">
                      <summary className="text-xs text-red-400 cursor-pointer hover:text-red-300">Show model answer</summary>
                      <p className="text-sm text-white/60 mt-2 leading-relaxed">{q.modelAnswer}</p>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          )}

          {shakyQuestions.length > 0 && (
            <div>
              <h3 className="font-semibold text-amber-400 mb-3 flex items-center gap-2">
                <MessageSquare size={14} /> Shaky — Practice More ({shakyQuestions.length})
              </h3>
              <div className="space-y-3">
                {shakyQuestions.map((q) => (
                  <div key={q.id} className="p-4 rounded-xl border border-amber-500/20 bg-amber-500/5">
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-medium text-white">{q.question}</p>
                      <span className="text-xs text-amber-400/70 flex-shrink-0 border border-amber-500/20 rounded px-1.5 py-0.5">{q.moduleName}</span>
                    </div>
                    <details className="mt-2">
                      <summary className="text-xs text-amber-400 cursor-pointer hover:text-amber-300">Show model answer</summary>
                      <p className="text-sm text-white/60 mt-2 leading-relaxed">{q.modelAnswer}</p>
                    </details>
                  </div>
                ))}
              </div>
            </div>
          )}

          {revisitQuestions.length === 0 && shakyQuestions.length === 0 && (
            <div className="rounded-xl border border-white/10 bg-white/5 p-8 text-center">
              <CheckCircle size={40} className="mx-auto text-emerald-400 mb-3" />
              <p className="text-white/60">No questions marked for revisit yet.</p>
              <p className="text-white/30 text-sm mt-1">Visit module Interview tabs and rate your confidence on each question. Questions marked "Shaky" or "Need to Revisit" will appear here for focused practice.</p>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
