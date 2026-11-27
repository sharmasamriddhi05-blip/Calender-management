import React, { useState, useEffect } from 'react';
import { FileEdit, CheckCircle2 } from 'lucide-react';
import { useApp } from '../../context/AppContext';

export const QuickScratchpadWidget: React.FC = () => {
  const { quickScratchpad, setQuickScratchpad, addNote, setActiveTab } = useApp();
  const [text, setText] = useState(quickScratchpad);
  const [isSaved, setIsSaved] = useState(true);

  useEffect(() => {
    setText(quickScratchpad);
  }, [quickScratchpad]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setIsSaved(false);
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      setQuickScratchpad(text);
      setIsSaved(true);
    }, 400);
    return () => clearTimeout(timer);
  }, [text, setQuickScratchpad]);

  const handlePromoteToNote = () => {
    if (!text.trim()) return;
    const lines = text.trim().split('\n');
    const title = lines[0].replace(/^#*\s*/, '') || 'Quick Scratch Note';
    addNote({
      title,
      content: text,
      category: 'Scratchpad',
      tags: ['quick-note'],
      isPinned: false
    });
    setActiveTab('notes');
  };

  return (
    <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col h-full">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-zinc-100 dark:border-zinc-800/80 mb-3">
        <div className="flex items-center gap-2">
          <FileEdit size={16} className="text-zinc-600 dark:text-zinc-400" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Quick Scratchpad
          </h3>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] text-zinc-400 flex items-center gap-1 font-mono">
            {isSaved ? (
              <>
                <CheckCircle2 size={11} className="text-emerald-500" /> Saved
              </>
            ) : (
              'Saving...'
            )}
          </span>
          <button
            onClick={handlePromoteToNote}
            className="text-[11px] text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 font-medium hover:underline"
            title="Convert this scratchpad into a permanent note"
          >
            Save as Note
          </button>
        </div>
      </div>

      {/* Editor */}
      <textarea
        rows={4}
        value={text}
        onChange={handleChange}
        placeholder="Type quick thoughts, phone numbers, or fleeting ideas here (autosaves instantly)..."
        className="w-full flex-1 p-2 bg-zinc-50/50 dark:bg-zinc-800/30 border border-zinc-100 dark:border-zinc-800/60 rounded-lg text-xs font-sans text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 outline-none resize-none leading-relaxed"
      />
    </div>
  );
};
