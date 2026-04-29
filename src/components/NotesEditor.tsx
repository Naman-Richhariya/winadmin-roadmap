import { useState, useEffect, useRef } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Eye, Edit2, Save, FileText } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

interface NotesEditorProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

export default function NotesEditor({ value, onChange, placeholder }: NotesEditorProps) {
  const [mode, setMode] = useState<'edit' | 'preview' | 'split'>('edit');
  const [localValue, setLocalValue] = useState(value);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    setLocalValue(value);
  }, [value]);

  function handleChange(text: string) {
    setLocalValue(text);
    if (saveTimer.current) clearTimeout(saveTimer.current);
    saveTimer.current = setTimeout(() => onChange(text), 600);
  }

  function handleSave() {
    if (saveTimer.current) clearTimeout(saveTimer.current);
    onChange(localValue);
  }

  return (
    <div className="flex flex-col h-full min-h-[400px] rounded-xl border border-white/10 overflow-hidden">
      {/* Toolbar */}
      <div className="flex items-center justify-between px-4 py-2 bg-white/5 border-b border-white/10">
        <div className="flex items-center gap-1">
          <FileText size={14} className="text-blue-400" />
          <span className="text-xs text-white/50 font-mono">notes.md</span>
        </div>
        <div className="flex items-center gap-1">
          {(['edit', 'split', 'preview'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setMode(m)}
              className={`px-2 py-1 rounded text-xs capitalize transition-colors ${
                mode === m ? 'bg-blue-600 text-white' : 'text-white/50 hover:text-white hover:bg-white/10'
              }`}
            >
              {m === 'edit' ? <Edit2 size={12} /> : m === 'preview' ? <Eye size={12} /> : '⇔'}
            </button>
          ))}
          <Button size="sm" variant="ghost" onClick={handleSave} className="h-6 px-2 text-xs ml-1">
            <Save size={12} /> Save
          </Button>
        </div>
      </div>

      {/* Editor area */}
      <div className={`flex flex-1 overflow-hidden ${mode === 'split' ? 'flex-row' : 'flex-col'}`}>
        {(mode === 'edit' || mode === 'split') && (
          <textarea
            value={localValue}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder ?? '# My notes\n\nStart typing in Markdown...'}
            className={`flex-1 resize-none bg-transparent p-4 text-sm text-white/80 font-mono leading-relaxed outline-none placeholder:text-white/20 ${
              mode === 'split' ? 'border-r border-white/10' : ''
            }`}
            style={{ fontFamily: 'JetBrains Mono, monospace', minHeight: 360 }}
            spellCheck={false}
          />
        )}
        {(mode === 'preview' || mode === 'split') && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex-1 overflow-y-auto p-4 prose-dark"
          >
            {localValue ? (
              <ReactMarkdown
                remarkPlugins={[remarkGfm]}
                components={{
                  h1: ({ children }) => <h1 className="text-xl font-bold text-white mb-3">{children}</h1>,
                  h2: ({ children }) => <h2 className="text-lg font-semibold text-white mt-4 mb-2">{children}</h2>,
                  h3: ({ children }) => <h3 className="text-base font-semibold text-blue-300 mt-3 mb-1">{children}</h3>,
                  p: ({ children }) => <p className="text-white/70 mb-3 text-sm leading-relaxed">{children}</p>,
                  li: ({ children }) => <li className="text-white/70 text-sm mb-1">{children}</li>,
                  strong: ({ children }) => <strong className="text-white font-semibold">{children}</strong>,
                  code: ({ children, className }) => {
                    const isBlock = className?.includes('language-');
                    return isBlock ? (
                      <pre className="bg-slate-800 rounded-lg p-3 overflow-x-auto my-3">
                        <code className="text-blue-300 text-xs font-mono">{children}</code>
                      </pre>
                    ) : (
                      <code className="bg-blue-500/10 text-blue-300 px-1.5 py-0.5 rounded text-xs font-mono">
                        {children}
                      </code>
                    );
                  },
                  blockquote: ({ children }) => (
                    <blockquote className="border-l-4 border-blue-500 pl-4 italic text-white/50 my-3">
                      {children}
                    </blockquote>
                  ),
                  a: ({ href, children }) => (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-blue-400 underline hover:text-blue-300">
                      {children}
                    </a>
                  ),
                }}
              >
                {localValue}
              </ReactMarkdown>
            ) : (
              <p className="text-white/20 text-sm italic">Preview will appear here as you type…</p>
            )}
          </motion.div>
        )}
      </div>
    </div>
  );
}
