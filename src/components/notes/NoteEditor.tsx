import React, { useState, useEffect } from 'react';
import {
  Pin,
  Trash2,
  CheckCircle2,
  Copy,
  Download,
  Heading1,
  Heading2,
  List,
  CheckSquare,
  Quote,
  Code,
  Tag,
  Sparkles
} from 'lucide-react';
import { Note } from '../../types';

interface NoteEditorProps {
  note: Note;
  onUpdate: (updated: Note) => void;
  onDelete: (id: string) => void;
  onTogglePin: (id: string) => void;
}

export const NoteEditor: React.FC<NoteEditorProps> = ({
  note,
  onUpdate,
  onDelete,
  onTogglePin
}) => {
  const [title, setTitle] = useState(note.title);
  const [content, setContent] = useState(note.content);
  const [category, setCategory] = useState(note.category);
  const [tagInput, setTagInput] = useState('');
  const [tags, setTags] = useState<string[]>(note.tags || []);
  const [isSaved, setIsSaved] = useState(true);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setTags(note.tags || []);
  }, [note.id]);

  // Debounced auto-save
  useEffect(() => {
    const timer = setTimeout(() => {
      onUpdate({
        ...note,
        title,
        content,
        category,
        tags
      });
      setIsSaved(true);
    }, 500);

    return () => clearTimeout(timer);
  }, [title, content, category, tags]);

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setContent(e.target.value);
    setIsSaved(false);
  };

  const insertFormat = (prefix: string, suffix = '') => {
    setContent(prev => `${prev}\n${prefix} ${suffix}`);
    setIsSaved(false);
  };

  const handleAddTag = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && tagInput.trim()) {
      e.preventDefault();
      const newTag = tagInput.trim().toLowerCase().replace(/^#/, '');
      if (!tags.includes(newTag)) {
        setTags([...tags, newTag]);
      }
      setTagInput('');
      setIsSaved(false);
    }
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setTags(tags.filter(t => t !== tagToRemove));
    setIsSaved(false);
  };

  const handleCopyMarkdown = () => {
    navigator.clipboard.writeText(`${title}\n\n${content}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const element = document.createElement('a');
    const file = new Blob([`# ${title}\n\n${content}`], { type: 'text/markdown' });
    element.href = URL.createObjectURL(file);
    element.download = `${title.toLowerCase().replace(/[^a-z0-9]/g, '-') || 'note'}.md`;
    element.click();
  };

  // Stats
  const wordCount = content.trim() ? content.trim().split(/\s+/).length : 0;
  const readingTime = Math.ceil(wordCount / 200);

  return (
    <div className="flex-1 flex flex-col h-full bg-white dark:bg-[#1E1E20] rounded-xl border border-zinc-200/80 dark:border-zinc-800 shadow-xs overflow-hidden">
      {/* Editor Top Bar */}
      <div className="px-6 py-3 border-b border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-3">
          <input
            type="text"
            value={category}
            onChange={e => {
              setCategory(e.target.value);
              setIsSaved(false);
            }}
            placeholder="Category..."
            className="text-xs font-medium px-2 py-1 rounded bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border-none outline-none w-28"
          />

          <span className="text-[11px] text-zinc-400 flex items-center gap-1 font-mono">
            {isSaved ? (
              <>
                <CheckCircle2 size={12} className="text-emerald-500" /> Saved
              </>
            ) : (
              'Saving...'
            )}
          </span>
        </div>

        {/* Action icons */}
        <div className="flex items-center gap-1 text-zinc-400">
          <button
            onClick={() => onTogglePin(note.id)}
            className={`p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors ${
              note.isPinned ? 'text-amber-500 fill-amber-500' : ''
            }`}
            title={note.isPinned ? 'Unpin note' : 'Pin note'}
          >
            <Pin size={15} />
          </button>

          <button
            onClick={handleCopyMarkdown}
            className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            title="Copy as Markdown"
          >
            <Copy size={15} />
          </button>

          <button
            onClick={handleDownload}
            className="p-1.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100"
            title="Export as Markdown (.md)"
          >
            <Download size={15} />
          </button>

          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 rounded hover:bg-rose-50 dark:hover:bg-rose-950/40 text-zinc-400 hover:text-rose-500 transition-colors"
            title="Delete note"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* Formatting Toolbar */}
      <div className="px-6 py-1.5 border-b border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-800/30 flex items-center gap-1 text-zinc-500 text-xs overflow-x-auto">
        <button
          onClick={() => insertFormat('# ')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Heading 1"
        >
          <Heading1 size={14} />
        </button>
        <button
          onClick={() => insertFormat('## ')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Heading 2"
        >
          <Heading2 size={14} />
        </button>
        <button
          onClick={() => insertFormat('- ')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Bulleted list"
        >
          <List size={14} />
        </button>
        <button
          onClick={() => insertFormat('- [ ] ')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Checklist item"
        >
          <CheckSquare size={14} />
        </button>
        <button
          onClick={() => insertFormat('> ')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Blockquote"
        >
          <Quote size={14} />
        </button>
        <button
          onClick={() => insertFormat('```cpp\n// Code snippet\n```')}
          className="p-1 rounded hover:bg-zinc-200/60 dark:hover:bg-zinc-700"
          title="Code block"
        >
          <Code size={14} />
        </button>

        <span className="text-zinc-300 dark:text-zinc-700 mx-2">|</span>

        {/* Tags row */}
        <div className="flex items-center gap-1">
          <Tag size={12} className="text-zinc-400" />
          {tags.map(t => (
            <span
              key={t}
              onClick={() => handleRemoveTag(t)}
              className="px-1.5 py-0.2 rounded bg-zinc-200/60 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300 text-[10px] cursor-pointer hover:bg-rose-100 hover:text-rose-600 transition-colors"
              title="Click to remove tag"
            >
              #{t} ×
            </span>
          ))}
          <input
            type="text"
            placeholder="+tag..."
            value={tagInput}
            onChange={e => setTagInput(e.target.value)}
            onKeyDown={handleAddTag}
            className="w-16 bg-transparent text-[10px] outline-none text-zinc-600 dark:text-zinc-300"
          />
        </div>
      </div>

      {/* Editor Main Content Area */}
      <div className="flex-1 p-6 overflow-y-auto flex flex-col">
        {/* Title Input */}
        <input
          type="text"
          value={title}
          onChange={e => {
            setTitle(e.target.value);
            setIsSaved(false);
          }}
          placeholder="Untitled Note"
          className="text-2xl font-bold text-zinc-900 dark:text-zinc-100 border-none outline-none bg-transparent placeholder-zinc-300 mb-4"
        />

        {/* Markdown Content Textarea */}
        <textarea
          value={content}
          onChange={handleTextChange}
          placeholder="Start typing your note... Use Markdown headings, bullet points, checklists, or code snippets."
          className="flex-1 w-full bg-transparent border-none outline-none text-sm text-zinc-800 dark:text-zinc-200 placeholder-zinc-400 resize-none font-sans leading-relaxed min-h-[350px]"
        />
      </div>

      {/* Footer info */}
      <div className="px-6 py-2 border-t border-zinc-100 dark:border-zinc-800/80 bg-zinc-50/50 dark:bg-zinc-900/30 flex items-center justify-between text-[11px] text-zinc-400 font-mono">
        <span>{wordCount} words • ~{readingTime} min read</span>
        {copied && <span className="text-emerald-500 font-sans">Copied to clipboard!</span>}
        <span>Last edited {new Date(note.updatedAt).toLocaleTimeString()}</span>
      </div>
    </div>
  );
};
