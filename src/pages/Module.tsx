import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft, Clock, Zap, CheckCircle, Circle, ExternalLink,
  BookOpen, Code2, GraduationCap, FileText,
  ChevronDown, ChevronUp, Eye, EyeOff, Lock, Star, Terminal,
  FlaskConical, MessageSquare, Trophy, GitBranch, Video
} from 'lucide-react';
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { vscDarkPlus } from 'react-syntax-highlighter/dist/esm/styles/prism';
import { getModuleById } from '@/data/modules';
import { getBadgeById } from '@/data/badges';
import { Button } from '@/components/ui/button';
import { BadgeUI } from '@/components/ui/badge-ui';
import { Progress } from '@/components/ui/progress';
import NotesEditor from '@/components/NotesEditor';
import QuizComponent from '@/components/QuizComponent';
import { BadgeReveal } from '@/components/BadgeDisplay';
import type { ModuleProgress } from '@/hooks/useProgress';
import type { ModuleStatus, ConfidenceLevel } from '@/data/types';
import { useGamification } from '@/hooks/useGamification';
import { XP_VALUES } from '@/lib/xp';

type TabId = 'overview' | 'resources' | 'labs' | 'quiz' | 'interview' | 'notes' | 'project';

const TABS: Array<{ id: TabId; label: string; icon: React.ReactNode }> = [
  { id: 'overview', label: 'Overview', icon: <BookOpen size={13} /> },
  { id: 'resources', label: 'Resources', icon: <ExternalLink size={13} /> },
  { id: 'labs', label: 'Labs', icon: <FlaskConical size={13} /> },
  { id: 'quiz', label: 'Quiz', icon: <Star size={13} /> },
  { id: 'interview', label: 'Interview', icon: <MessageSquare size={13} /> },
  { id: 'notes', label: 'Notes', icon: <FileText size={13} /> },
  { id: 'project', label: 'Project', icon: <GitBranch size={13} /> },
];

const RESOURCE_ICONS: Record<string, React.ReactNode> = {
  youtube: <Video size={14} className="text-red-400" />,
  mslearn: <BookOpen size={14} className="text-blue-400" />,
  blog: <FileText size={14} className="text-amber-400" />,
  book: <BookOpen size={14} className="text-purple-400" />,
  course: <GraduationCap size={14} className="text-emerald-400" />,
};

interface ModulePageProps {
  getModuleProgress: (id: string) => ModuleProgress;
  updateModuleProgress: (id: string, update: Partial<ModuleProgress>) => void;
  setLabCompleted: (moduleId: string, labId: string, done: boolean) => void;
  setQuizResult: (moduleId: string, score: number, passed: boolean) => void;
  setInterviewConfidence: (moduleId: string, qId: string, c: ConfidenceLevel) => void;
  completeModule: (moduleId: string, badgeId: string, xpReward: number) => void;
  addXp: (amount: number, reason: string) => void;
  getModuleStatus: (id: string) => ModuleStatus;
}

export default function ModulePage({
  getModuleProgress, updateModuleProgress, setLabCompleted,
  setQuizResult, setInterviewConfidence, completeModule, addXp, getModuleStatus,
}: ModulePageProps) {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<TabId>('overview');
  const [expandedLab, setExpandedLab] = useState<string | null>(null);
  const [revealedAnswers, setRevealedAnswers] = useState<Set<string>>(new Set());
  const [showBadgeReveal, setShowBadgeReveal] = useState(false);
  const { fireModuleConfetti } = useGamification();

  const module = id ? getModuleById(id) : null;
  const progress = id ? getModuleProgress(id) : null;
  const status = id ? getModuleStatus(id) : 'locked';
  const badge = module ? getBadgeById(module.badgeId) : null;

  useEffect(() => {
    if (module && progress && !progress.startedAt) {
      updateModuleProgress(module.id, { startedAt: new Date().toISOString() });
    }
  }, [module?.id]);

  if (!module) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="text-center">
          <p className="text-white/50">Module not found.</p>
          <Link to="/" className="text-blue-400 text-sm mt-2 block">← Back to roadmap</Link>
        </div>
      </div>
    );
  }

  if (status === 'locked') {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <Lock size={48} className="mx-auto text-white/20 mb-4" />
        <h2 className="text-white text-xl font-semibold mb-2">{module.title}</h2>
        <p className="text-white/50 mb-4">Complete the prerequisite modules to unlock this one.</p>
        <p className="text-white/30 text-sm mb-6">
          Prerequisites: {module.prerequisites.map((p) => getModuleById(p)?.shortTitle).join(', ') || 'None'}
        </p>
        <Button variant="outline" onClick={() => navigate('/')}>← Back to Roadmap</Button>
      </div>
    );
  }

  const labsCompleted = Object.values(progress?.labsCompleted ?? {}).filter((l) => l.completed).length;
  const totalLabs = module.labs.length;
  const allLabsDone = labsCompleted === totalLabs && totalLabs > 0;
  const quizPassed = progress?.quizPassed ?? false;
  const miniProjectDone = progress?.miniProjectDone ?? false;
  const canComplete = allLabsDone && quizPassed;

  function handleCompleteModule() {
    if (!canComplete || status === 'completed') return;
    completeModule(module!.id, module!.badgeId, module!.xpReward);
    setShowBadgeReveal(true);
    fireModuleConfetti();
  }

  function handleQuizComplete(score: number, passed: boolean) {
    setQuizResult(module!.id, score, passed);
    if (passed) addXp(XP_VALUES.quiz, `Quiz passed: ${module!.shortTitle}`);
  }

  const completionPercent = Math.round(
    ((labsCompleted / Math.max(totalLabs, 1)) * 0.5 + (quizPassed ? 0.5 : 0)) * 100
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-6">
      {showBadgeReveal && badge && (
        <BadgeReveal badge={badge} onClose={() => setShowBadgeReveal(false)} />
      )}

      {/* Breadcrumb */}
      <div className="flex items-center gap-2 mb-6">
        <button onClick={() => navigate('/')} className="flex items-center gap-1.5 text-white/50 hover:text-white text-sm transition-colors">
          <ArrowLeft size={14} /> Roadmap
        </button>
        <span className="text-white/20">/</span>
        <span className="text-white/70 text-sm">Track {module.trackNumber}: {module.track}</span>
        <span className="text-white/20">/</span>
        <span className="text-blue-400 text-sm font-medium">{module.shortTitle}</span>
      </div>

      {/* Module header */}
      <div className="rounded-xl border border-white/10 bg-gradient-to-br from-slate-900 to-slate-800 p-6 mb-6">
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-2 flex-wrap">
              <BadgeUI variant={status === 'completed' ? 'success' : 'default'}>
                Module {module.moduleNumber}
              </BadgeUI>
              <BadgeUI variant="outline">{module.track}</BadgeUI>
              <BadgeUI variant={status === 'completed' ? 'success' : status === 'in-progress' ? 'warning' : 'default'}>
                {status === 'completed' ? '✓ Completed' : status === 'in-progress' ? '⚡ In Progress' : '● Available'}
              </BadgeUI>
            </div>
            <h1 className="text-xl font-bold text-white mb-2 leading-tight">{module.title}</h1>
            <p className="text-white/60 text-sm leading-relaxed">{module.description}</p>
            <div className="flex items-center gap-4 mt-3 flex-wrap">
              <div className="flex items-center gap-1.5 text-white/50 text-xs">
                <Clock size={12} /><span>~{module.estimatedHours} hours</span>
              </div>
              <div className="flex items-center gap-1.5 text-amber-400 text-xs">
                <Zap size={12} /><span>+{module.xpReward} XP on completion</span>
              </div>
              {module.prerequisites.length > 0 && (
                <div className="flex items-center gap-1.5 text-white/40 text-xs">
                  <Lock size={12} />
                  <span>Requires: {module.prerequisites.map((p) => getModuleById(p)?.shortTitle).join(', ')}</span>
                </div>
              )}
            </div>
          </div>
          {/* Badge preview */}
          {badge && (
            <div className="flex-shrink-0">
              <div
                className={`w-16 h-16 ${status !== 'completed' ? 'opacity-30 grayscale' : ''} transition-all`}
                dangerouslySetInnerHTML={{ __html: badge.svg }}
              />
            </div>
          )}
        </div>

        {/* Progress bar */}
        <div className="mt-4 space-y-1">
          <div className="flex justify-between text-xs text-white/40">
            <span>Module progress</span>
            <span>{completionPercent}%</span>
          </div>
          <Progress value={completionPercent} indicatorClassName="bg-blue-500" />
          <div className="flex items-center gap-4 text-xs text-white/40 mt-1">
            <span>{labsCompleted}/{totalLabs} labs</span>
            <span>{quizPassed ? '✓ Quiz passed' : '○ Quiz pending'}</span>
            <span>{miniProjectDone ? '✓ Project done' : '○ Project pending'}</span>
          </div>
        </div>

        {/* Complete button */}
        {status !== 'completed' && (
          <Button
            className="mt-4"
            variant={canComplete ? 'success' : 'outline'}
            disabled={!canComplete}
            onClick={handleCompleteModule}
          >
            {canComplete ? (
              <><CheckCircle size={14} /> Mark Complete & Claim Badge</>
            ) : (
              <><Circle size={14} /> Complete all labs + quiz to unlock badge</>
            )}
          </Button>
        )}
        {status === 'completed' && (
          <div className="mt-4 flex items-center gap-2 text-emerald-400 text-sm font-medium">
            <CheckCircle size={16} /> Module completed!
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex gap-1 overflow-x-auto pb-1 mb-6 scrollbar-hide">
        {TABS.map(({ id: tabId, label, icon }) => (
          <button
            key={tabId}
            onClick={() => setActiveTab(tabId)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium whitespace-nowrap transition-colors flex-shrink-0 ${
              activeTab === tabId
                ? 'bg-blue-600/20 text-blue-400 border border-blue-500/30'
                : 'text-white/50 hover:text-white hover:bg-white/10'
            }`}
          >
            {icon}{label}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.15 }}
        >
          {/* OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="rounded-xl border border-blue-500/20 bg-blue-500/5 p-5">
                <h3 className="font-semibold text-blue-300 mb-2 flex items-center gap-2">
                  <Star size={14} /> Why this matters for Wintel interviews
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">{module.whyItMatters}</p>
              </div>
              <div>
                <h3 className="font-semibold text-white mb-3">Learning Objectives</h3>
                <div className="space-y-2">
                  {module.objectives.map((obj, i) => {
                    const checked = progress?.objectivesChecked?.[`obj-${i}`] ?? false;
                    return (
                      <label key={i} className="flex items-start gap-3 cursor-pointer group">
                        <input
                          type="checkbox"
                          checked={checked}
                          onChange={(e) => updateModuleProgress(module.id, {
                            objectivesChecked: { ...(progress?.objectivesChecked ?? {}), [`obj-${i}`]: e.target.checked },
                          })}
                          className="mt-0.5 w-4 h-4 rounded border-white/20 accent-blue-500 flex-shrink-0"
                        />
                        <span className={`text-sm leading-relaxed transition-colors ${checked ? 'line-through text-white/30' : 'text-white/70 group-hover:text-white'}`}>
                          {obj}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
                <h3 className="font-semibold text-amber-300 mb-1 flex items-center gap-2">
                  <Zap size={14} /> What this unlocks
                </h3>
                <p className="text-white/60 text-sm">{module.unlocks}</p>
              </div>
            </div>
          )}

          {/* RESOURCES */}
          {activeTab === 'resources' && (
            <div className="space-y-6">
              {(['youtube', 'mslearn', 'course', 'blog', 'book'] as const).map((type) => {
                const items = module.resources.filter((r) => r.type === type);
                if (!items.length) return null;
                const labels: Record<string, string> = {
                  youtube: '📺 Videos', mslearn: '📖 Microsoft Learn', blog: '📝 Blogs & Guides',
                  book: '📚 Books & Docs', course: '🎓 Free Courses',
                };

                if (type === 'youtube') {
                  return (
                    <div key={type}>
                      <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-3">{labels[type]}</h3>
                      <div className="grid gap-3 sm:grid-cols-2">
                        {items.map((res, i) => {
                          const match = res.url.match(/(?:[?&]v=|youtu\.be\/)([a-zA-Z0-9_-]{11})/);
                          const ytId = match?.[1] ?? null;
                          return (
                            <a
                              key={i}
                              href={res.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="group rounded-xl overflow-hidden border border-white/10 bg-white/5 hover:border-red-500/40 hover:bg-white/8 transition-all"
                            >
                              <div className="relative aspect-video bg-black/40">
                                {ytId ? (
                                  <img
                                    src={`https://img.youtube.com/vi/${ytId}/mqdefault.jpg`}
                                    alt={res.title}
                                    className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity"
                                    onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                                  />
                                ) : (
                                  <div className="w-full h-full flex items-center justify-center">
                                    <Video size={32} className="text-white/20" />
                                  </div>
                                )}
                                {/* Play button overlay */}
                                <div className="absolute inset-0 flex items-center justify-center">
                                  <div className="w-12 h-12 rounded-full bg-red-600/90 group-hover:bg-red-500 flex items-center justify-center transition-colors shadow-lg">
                                    <svg viewBox="0 0 24 24" fill="white" className="w-5 h-5 ml-0.5">
                                      <path d="M8 5v14l11-7z" />
                                    </svg>
                                  </div>
                                </div>
                                <div className="absolute top-2 right-2">
                                  <span className="text-[10px] bg-black/70 text-white/80 px-1.5 py-0.5 rounded font-medium flex items-center gap-1">
                                    <ExternalLink size={9} /> YouTube
                                  </span>
                                </div>
                              </div>
                              <div className="p-3">
                                <p className="text-sm font-medium text-white/90 group-hover:text-red-300 transition-colors leading-snug line-clamp-2">{res.title}</p>
                                {res.description && <p className="text-xs text-white/40 mt-1 leading-relaxed line-clamp-2">{res.description}</p>}
                              </div>
                            </a>
                          );
                        })}
                      </div>
                    </div>
                  );
                }

                return (
                  <div key={type}>
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-white/40 mb-2">{labels[type]}</h3>
                    <div className="space-y-2">
                      {items.map((res, i) => (
                        <motion.a
                          key={i}
                          href={res.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          whileHover={{ x: 4 }}
                          className="flex items-start gap-3 p-3 rounded-lg border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all group"
                        >
                          <div className="mt-0.5 flex-shrink-0">{RESOURCE_ICONS[type]}</div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2">
                              <p className="text-sm font-medium text-white/90 group-hover:text-blue-300 transition-colors leading-tight">{res.title}</p>
                              <ExternalLink size={11} className="text-white/20 group-hover:text-white/50 flex-shrink-0 mt-0.5" />
                            </div>
                            {res.description && <p className="text-xs text-white/40 mt-0.5 leading-relaxed">{res.description}</p>}
                          </div>
                        </motion.a>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* LABS */}
          {activeTab === 'labs' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-white">Hands-On Labs</h3>
                <BadgeUI variant={allLabsDone ? 'success' : 'default'}>
                  {labsCompleted}/{totalLabs} complete
                </BadgeUI>
              </div>
              {module.labs.map((lab) => {
                const labDone = progress?.labsCompleted?.[lab.id]?.completed ?? false;
                const isExpanded = expandedLab === lab.id;
                return (
                  <div key={lab.id} className={`rounded-xl border ${labDone ? 'border-emerald-500/30 bg-emerald-500/5' : 'border-white/10 bg-white/2'}`}>
                    <button
                      className="w-full flex items-center justify-between p-4 text-left"
                      onClick={() => setExpandedLab(isExpanded ? null : lab.id)}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="checkbox"
                          checked={labDone}
                          onChange={(e) => {
                            e.stopPropagation();
                            setLabCompleted(module.id, lab.id, e.target.checked);
                            if (e.target.checked) addXp(XP_VALUES.lab, `Lab completed: ${lab.title}`);
                          }}
                          onClick={(e) => e.stopPropagation()}
                          className="w-4 h-4 rounded accent-emerald-500"
                        />
                        <div>
                          <p className={`font-medium text-sm ${labDone ? 'text-emerald-300' : 'text-white'}`}>{lab.title}</p>
                          <p className="text-xs text-white/40 mt-0.5">~{lab.estimatedMinutes} min</p>
                        </div>
                      </div>
                      {isExpanded ? <ChevronUp size={16} className="text-white/40" /> : <ChevronDown size={16} className="text-white/40" />}
                    </button>

                    <AnimatePresence>
                      {isExpanded && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          className="overflow-hidden"
                        >
                          <div className="px-4 pb-4 space-y-4 border-t border-white/10">
                            {/* Prerequisites */}
                            <div className="pt-3">
                              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-2">Prerequisites</p>
                              <ul className="space-y-1">
                                {lab.prerequisites.map((p, i) => (
                                  <li key={i} className="flex items-center gap-2 text-xs text-white/60">
                                    <Circle size={8} className="text-white/30" /> {p}
                                  </li>
                                ))}
                              </ul>
                            </div>

                            {/* Steps */}
                            <div>
                              <p className="text-xs font-semibold text-white/40 uppercase tracking-wider mb-3">Steps</p>
                              <div className="space-y-4">
                                {lab.steps.map((step) => (
                                  <div key={step.step} className="flex gap-3">
                                    <div className="flex-shrink-0 w-6 h-6 rounded-full bg-blue-600/30 border border-blue-500/30 flex items-center justify-center text-xs font-bold text-blue-400">
                                      {step.step}
                                    </div>
                                    <div className="flex-1">
                                      <p className="text-sm font-medium text-white mb-1">{step.title}</p>
                                      <p className="text-xs text-white/60 mb-2">{step.description}</p>
                                      {step.commands && step.commands.length > 0 && (
                                        <div className="space-y-1">
                                          {step.commands.map((cmd, ci) => (
                                            <SyntaxHighlighter
                                              key={ci}
                                              language="powershell"
                                              style={vscDarkPlus}
                                              customStyle={{ margin: 0, borderRadius: '8px', fontSize: '11px', padding: '8px 12px' }}
                                            >
                                              {cmd}
                                            </SyntaxHighlighter>
                                          ))}
                                        </div>
                                      )}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>

                            {/* Verification */}
                            <div>
                              <p className="text-xs font-semibold text-emerald-400/70 uppercase tracking-wider mb-2 flex items-center gap-1">
                                <CheckCircle size={11} /> Verification Commands
                              </p>
                              <SyntaxHighlighter
                                language="powershell"
                                style={vscDarkPlus}
                                customStyle={{ borderRadius: '8px', fontSize: '11px' }}
                              >
                                {lab.verificationCommands.join('\n')}
                              </SyntaxHighlighter>
                            </div>

                            {/* Break it drill */}
                            <div className="rounded-lg border border-red-500/20 bg-red-500/5 p-3">
                              <p className="text-xs font-semibold text-red-400 mb-1 flex items-center gap-1">
                                <Code2 size={11} /> 🔴 Break It Drill
                              </p>
                              <p className="text-xs text-white/60">{lab.breakItDrill}</p>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          )}

          {/* QUIZ */}
          {activeTab === 'quiz' && (
            <div className="max-w-2xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-white">Knowledge Check</h3>
                {quizPassed && <BadgeUI variant="success">✓ Passed — {progress?.quizScore}%</BadgeUI>}
              </div>
              {quizPassed ? (
                <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-6 text-center">
                  <Trophy size={40} className="mx-auto text-emerald-400 mb-3" />
                  <p className="text-emerald-300 font-semibold">Quiz passed with {progress?.quizScore}%!</p>
                  <p className="text-white/50 text-sm mt-1">You can retake it to improve your understanding.</p>
                  <Button variant="outline" className="mt-4" onClick={() => setQuizResult(module.id, 0, false)}>
                    Retake Quiz
                  </Button>
                </div>
              ) : (
                <QuizComponent
                  questions={module.quizQuestions}
                  onComplete={handleQuizComplete}
                />
              )}
            </div>
          )}

          {/* INTERVIEW */}
          {activeTab === 'interview' && (
            <div className="space-y-4 max-w-3xl">
              <p className="text-white/50 text-sm">Practice speaking these answers aloud. Mark your confidence level after each.</p>
              {module.interviewQuestions.map((q, i) => {
                const revealed = revealedAnswers.has(q.id);
                const confidence = progress?.interviewConfidence?.[q.id] ?? null;
                return (
                  <div key={q.id} className="rounded-xl border border-white/10 bg-white/2 overflow-hidden">
                    <div className="p-4">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="text-xs font-mono text-white/30 mt-1">Q{i + 1}</span>
                          <p className="font-medium text-white text-sm leading-relaxed">{q.question}</p>
                        </div>
                        <button
                          onClick={() => setRevealedAnswers((prev) => {
                            const next = new Set(prev);
                            revealed ? next.delete(q.id) : next.add(q.id);
                            return next;
                          })}
                          className="flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 flex-shrink-0 mt-0.5 whitespace-nowrap"
                        >
                          {revealed ? <EyeOff size={12} /> : <Eye size={12} />}
                          {revealed ? 'Hide' : 'Reveal'}
                        </button>
                      </div>

                      <AnimatePresence>
                        {revealed && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                          >
                            <div className="mt-3 pl-6 pr-1 py-3 border-t border-white/10 border-l-2 border-l-blue-500">
                              <p className="text-sm text-white/70 leading-relaxed">{q.modelAnswer}</p>
                              {q.followUp && (
                                <p className="text-xs text-amber-400/70 mt-2 italic">Follow-up: {q.followUp}</p>
                              )}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>

                      {/* Confidence rating */}
                      <div className="flex items-center gap-2 mt-3">
                        <span className="text-xs text-white/30">Confidence:</span>
                        {(['confident', 'shaky', 'revisit'] as const).map((c) => (
                          <button
                            key={c}
                            onClick={() => {
                              setInterviewConfidence(module.id, q.id, confidence === c ? null : c);
                              if (confidence !== c) addXp(XP_VALUES.interviewQuestion, `Interview answer rated: ${q.id}`);
                            }}
                            className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors ${
                              confidence === c
                                ? c === 'confident' ? 'bg-emerald-500/30 text-emerald-300 border border-emerald-500/50'
                                : c === 'shaky' ? 'bg-amber-500/30 text-amber-300 border border-amber-500/50'
                                : 'bg-red-500/30 text-red-300 border border-red-500/50'
                                : 'bg-white/5 text-white/30 border border-white/10 hover:bg-white/10'
                            }`}
                          >
                            {c === 'confident' ? '✓ Confident' : c === 'shaky' ? '~ Shaky' : '✗ Revisit'}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* NOTES */}
          {activeTab === 'notes' && (
            <div className="h-[500px]">
              <NotesEditor
                value={progress?.notes ?? ''}
                onChange={(val) => updateModuleProgress(module.id, { notes: val })}
                placeholder={`# ${module.shortTitle} Notes\n\nCapture your key learnings, commands to remember, and "aha moments" here...\n\n## Key Commands\n\n\`\`\`powershell\n# Add your important commands here\n\`\`\`\n\n## Lab Notes\n\n## Interview Prep Points\n`}
              />
            </div>
          )}

          {/* PROJECT */}
          {activeTab === 'project' && (
            <div className="max-w-2xl space-y-4">
              <div className="rounded-xl border border-amber-500/20 bg-amber-500/5 p-5">
                <div className="flex items-start gap-3">
                  <GitBranch size={20} className="text-amber-400 mt-0.5 flex-shrink-0" />
                  <div>
                    <h3 className="font-semibold text-amber-300 mb-1">{module.miniProject.title}</h3>
                    <p className="text-white/70 text-sm leading-relaxed mb-3">{module.miniProject.description}</p>
                    <div className="bg-amber-500/10 rounded-lg p-3">
                      <p className="text-xs font-semibold text-amber-400 mb-1 flex items-center gap-1">
                        <Terminal size={11} /> Deliverable
                      </p>
                      <p className="text-xs text-white/60">{module.miniProject.deliverable}</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="block">
                  <span className="text-sm text-white/70 mb-1.5 block">GitHub / deliverable URL</span>
                  <input
                    type="url"
                    placeholder="https://github.com/..."
                    value={progress?.miniProjectUrl ?? ''}
                    onChange={(e) => updateModuleProgress(module.id, { miniProjectUrl: e.target.value })}
                    className="w-full bg-white/5 border border-white/10 rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-white/20 outline-none focus:border-blue-500/50 focus:ring-1 focus:ring-blue-500/20"
                  />
                </label>
                <label className="flex items-center gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={progress?.miniProjectDone ?? false}
                    onChange={(e) => {
                      updateModuleProgress(module.id, { miniProjectDone: e.target.checked });
                      if (e.target.checked) addXp(XP_VALUES.miniProject, `Mini-project completed: ${module.shortTitle}`);
                    }}
                    className="w-4 h-4 rounded accent-amber-500"
                  />
                  <span className="text-sm text-white/70">I have completed this mini-project</span>
                </label>
                {progress?.miniProjectDone && (
                  <p className="text-emerald-400 text-xs flex items-center gap-1">
                    <CheckCircle size={12} /> +{XP_VALUES.miniProject} XP earned
                  </p>
                )}
              </div>
            </div>
          )}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
