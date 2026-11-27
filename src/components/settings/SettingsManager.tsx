import React, { useState } from 'react';
import {
  Settings,
  User,
  Sun,
  Moon,
  Download,
  Upload,
  RotateCcw,
  Trash2,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { exportAllData, importAllData } from '../../utils/storage';

export const SettingsManager: React.FC = () => {
  const {
    userProfile,
    updateUserProfile,
    isDarkMode,
    toggleDarkMode,
    handleResetDemoData,
    handleClearAllData,
    triggerConfetti
  } = useApp();

  const [name, setName] = useState(userProfile.name);
  const [avatar, setAvatar] = useState(userProfile.avatar);
  const [college, setCollege] = useState(userProfile.college);
  const [major, setMajor] = useState(userProfile.major);
  const [semester, setSemester] = useState(userProfile.semester);
  const [targetGpa, setTargetGpa] = useState(userProfile.targetGpa);
  const [quote, setQuote] = useState(userProfile.quote);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({
      name: name.trim(),
      avatar: avatar.trim() || '👨‍💻',
      college: college.trim(),
      major: major.trim(),
      semester: semester.trim(),
      targetGpa: targetGpa.trim(),
      quote: quote.trim()
    });
    setSavedSuccess(true);
    triggerConfetti();
    setTimeout(() => setSavedSuccess(false), 3000);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = event => {
      const content = event.target?.result as string;
      const success = importAllData(content);
      if (success) {
        setImportStatus('Data successfully restored! Refreshing...');
        setTimeout(() => window.location.reload(), 1000);
      } else {
        setImportStatus('Invalid JSON backup file. Please try again.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
          <Settings size={20} />
          <span>Workspace Settings</span>
        </h2>
        <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
          Customize your student profile, switch themes, and manage local data backups.
        </p>
      </div>

      {/* Profile Card */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center gap-2 mb-4 pb-2 border-b border-zinc-100 dark:border-zinc-800">
          <User size={16} className="text-zinc-500" />
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200">
            Student Profile Details
          </h3>
        </div>

        <form onSubmit={handleSaveProfile} className="space-y-4 text-xs">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Avatar Emoji</label>
              <input
                type="text"
                value={avatar}
                onChange={e => setAvatar(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-center text-lg"
              />
            </div>
            <div className="sm:col-span-2">
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Full Name</label>
              <input
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 font-medium"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">University / College</label>
              <input
                type="text"
                value={college}
                onChange={e => setCollege(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Major / Degree</label>
              <input
                type="text"
                value={major}
                onChange={e => setMajor(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Current Semester</label>
              <input
                type="text"
                value={semester}
                onChange={e => setSemester(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
            <div>
              <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Target GPA / Goal</label>
              <input
                type="text"
                value={targetGpa}
                onChange={e => setTargetGpa(e.target.value)}
                className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
              />
            </div>
          </div>

          <div>
            <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Motivational Quote</label>
            <input
              type="text"
              value={quote}
              onChange={e => setQuote(e.target.value)}
              className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
            />
          </div>

          <div className="pt-2 flex items-center justify-between">
            {savedSuccess ? (
              <span className="text-emerald-500 flex items-center gap-1 font-medium">
                <CheckCircle2 size={13} /> Profile updated successfully!
              </span>
            ) : <div />}

            <button
              type="submit"
              className="px-4 py-2 bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 rounded-lg font-medium shadow-sm transition-all"
            >
              Save Profile
            </button>
          </div>
        </form>
      </div>

      {/* Theme Settings */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Appearance & Theme
            </h3>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Switch between clean Notion Light mode and high-contrast Dark mode.
            </p>
          </div>

          <button
            onClick={toggleDarkMode}
            className="flex items-center gap-2 px-3 py-2 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-700 dark:text-zinc-300 transition-colors"
          >
            {isDarkMode ? (
              <>
                <Sun size={15} className="text-amber-400" />
                <span>Light Mode</span>
              </>
            ) : (
              <>
                <Moon size={15} />
                <span>Dark Mode</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Data Backup & Restore */}
      <div className="p-6 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs space-y-4">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
            Data Persistence & Backup
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400">
            Export a full JSON snapshot of your tasks, notes, timetable, calendar, goals, and habits.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          {/* Export JSON */}
          <button
            onClick={exportAllData}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors"
          >
            <Download size={15} />
            <span>Export Data (JSON)</span>
          </button>

          {/* Import JSON */}
          <label className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800 text-xs font-medium text-zinc-800 dark:text-zinc-200 transition-colors cursor-pointer">
            <Upload size={15} />
            <span>Import Data (JSON)</span>
            <input type="file" accept=".json" onChange={handleFileUpload} className="hidden" />
          </label>
        </div>

        {importStatus && (
          <p className="text-xs text-blue-500 font-medium">{importStatus}</p>
        )}

        <div className="pt-4 border-t border-zinc-100 dark:border-zinc-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <button
            onClick={() => {
              if (window.confirm('Reset all data to realistic college demo data? Current edits will be replaced.')) {
                handleResetDemoData();
                window.location.reload();
              }
            }}
            className="flex items-center gap-1.5 text-xs text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100"
          >
            <RotateCcw size={13} />
            <span>Reset to Demo Data</span>
          </button>

          <button
            onClick={() => {
              if (window.confirm('Clear all workspace data completely? This cannot be undone.')) {
                handleClearAllData();
                window.location.reload();
              }
            }}
            className="flex items-center gap-1.5 text-xs text-rose-500 hover:text-rose-600 font-medium"
          >
            <Trash2 size={13} />
            <span>Clear All Data</span>
          </button>
        </div>
      </div>
    </div>
  );
};
