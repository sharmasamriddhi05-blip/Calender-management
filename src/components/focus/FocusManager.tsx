import React, { useState, useEffect, useRef } from 'react';
import {
  Play,
  Pause,
  RotateCcw,
  SkipForward,
  Volume2,
  VolumeX,
  CloudRain,
  Radio,
  Coffee,
  CheckCircle2,
  Timer,
  CheckSquare
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { soundManager } from '../../utils/sound';

type Mode = 'focus' | 'short_break' | 'long_break';

export const FocusManager: React.FC = () => {
  const { tasks, addFocusSession, focusSessions, triggerConfetti } = useApp();

  // Mode durations in minutes
  const [focusDuration, setFocusDuration] = useState(25);
  const [shortBreakDuration, setShortBreakDuration] = useState(5);
  const [longBreakDuration, setLongBreakDuration] = useState(15);

  const [mode, setMode] = useState<Mode>('focus');
  const [timeLeft, setTimeLeft] = useState(focusDuration * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [selectedTaskId, setSelectedTaskId] = useState<string>('');

  // Ambient sound
  const [ambientType, setAmbientType] = useState<'none' | 'rain' | 'whitenoise' | 'cafe'>('none');
  const [ambientVolume, setAmbientVolume] = useState(0.2);

  const pendingTasks = tasks.filter(t => t.status !== 'completed');
  const activeTask = tasks.find(t => t.id === selectedTaskId);

  // Initialize or reset time when mode or duration changes
  useEffect(() => {
    if (!isRunning) {
      if (mode === 'focus') setTimeLeft(focusDuration * 60);
      else if (mode === 'short_break') setTimeLeft(shortBreakDuration * 60);
      else if (mode === 'long_break') setTimeLeft(longBreakDuration * 60);
    }
  }, [mode, focusDuration, shortBreakDuration, longBreakDuration, isRunning]);

  // Timer interval
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isRunning) {
      // Completed timer!
      soundManager.playTimerBell();
      triggerConfetti();

      if (mode === 'focus') {
        addFocusSession({
          durationMinutes: focusDuration,
          taskId: activeTask?.id,
          taskTitle: activeTask?.title || 'General Focus Session',
          type: 'focus'
        });
        // Switch to break
        setMode('short_break');
      } else {
        setMode('focus');
      }
      setIsRunning(false);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRunning, timeLeft, mode, focusDuration, activeTask]);

  // Ambient audio control
  useEffect(() => {
    if (ambientType === 'none') {
      soundManager.stopAmbient();
    } else {
      soundManager.startAmbient(ambientType, ambientVolume);
    }
    return () => {
      soundManager.stopAmbient();
    };
  }, [ambientType]);

  const handleVolumeChange = (vol: number) => {
    setAmbientVolume(vol);
    soundManager.setAmbientVolume(vol);
  };

  const handleTogglePlay = () => {
    setIsRunning(prev => !prev);
  };

  const handleReset = () => {
    setIsRunning(false);
    if (mode === 'focus') setTimeLeft(focusDuration * 60);
    else if (mode === 'short_break') setTimeLeft(shortBreakDuration * 60);
    else if (mode === 'long_break') setTimeLeft(longBreakDuration * 60);
  };

  const handleSkip = () => {
    setIsRunning(false);
    if (mode === 'focus') setMode('short_break');
    else setMode('focus');
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
  };

  // Circular progress calculation
  const totalSeconds = (mode === 'focus' ? focusDuration : mode === 'short_break' ? shortBreakDuration : longBreakDuration) * 60;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - timeLeft) / totalSeconds) * 100 : 0;
  const strokeDashoffset = 565 - (565 * progressPercent) / 100;

  // Today's focus sessions
  const todayStr = new Date().toISOString().split('T')[0];
  const todaySessions = focusSessions.filter(f => f.completedAt.startsWith(todayStr));
  const todayMinutes = todaySessions.reduce((acc, curr) => acc + curr.durationMinutes, 0);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-zinc-200/80 dark:border-zinc-800">
        <div>
          <h2 className="text-xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
            <Timer size={20} />
            <span>Focus & Pomodoro Timer</span>
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
            Eliminate distractions with interval sprints, ambient soundscapes, and session tracking.
          </p>
        </div>

        {/* Mode Selector */}
        <div className="flex items-center p-1 bg-zinc-100 dark:bg-zinc-800 rounded-lg">
          <button
            onClick={() => { setMode('focus'); setIsRunning(false); }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              mode === 'focus'
                ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
            }`}
          >
            Focus (25m)
          </button>
          <button
            onClick={() => { setMode('short_break'); setIsRunning(false); }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              mode === 'short_break'
                ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
            }`}
          >
            Short Break (5m)
          </button>
          <button
            onClick={() => { setMode('long_break'); setIsRunning(false); }}
            className={`px-3 py-1.5 rounded-md text-xs font-medium transition-all ${
              mode === 'long_break'
                ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                : 'text-zinc-500 hover:text-zinc-800 dark:text-zinc-400'
            }`}
          >
            Long Break (15m)
          </button>
        </div>
      </div>

      {/* Main Timer Display Card */}
      <div className="p-8 rounded-2xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs flex flex-col items-center justify-center relative overflow-hidden select-none">
        {/* Active Task Selector */}
        <div className="mb-6 w-full max-w-md text-center">
          <span className="text-[11px] text-zinc-400 uppercase tracking-wider font-semibold block mb-1.5">
            Focusing On
          </span>
          <select
            value={selectedTaskId}
            onChange={e => setSelectedTaskId(e.target.value)}
            className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 rounded-lg text-xs font-medium text-zinc-800 dark:text-zinc-200 outline-none text-center"
          >
            <option value="">🎯 General Study / Deep Work Session</option>
            {pendingTasks.map(t => (
              <option key={t.id} value={t.id}>
                📝 {t.title}
              </option>
            ))}
          </select>
        </div>

        {/* Circular Timer Ring */}
        <div className="relative w-64 h-64 flex items-center justify-center my-4">
          <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 200 200">
            {/* Background track */}
            <circle
              cx="100"
              cy="100"
              r="90"
              className="text-zinc-100 dark:text-zinc-800"
              strokeWidth="6"
              stroke="currentColor"
              fill="transparent"
            />
            {/* Progress circle */}
            <circle
              cx="100"
              cy="100"
              r="90"
              className={`transition-all duration-1000 ${
                mode === 'focus' ? 'text-zinc-900 dark:text-zinc-100' : 'text-emerald-500'
              }`}
              strokeWidth="6"
              strokeDasharray="565"
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              stroke="currentColor"
              fill="transparent"
            />
          </svg>

          {/* Time text */}
          <div className="absolute flex flex-col items-center">
            <span className="text-5xl font-mono font-bold tracking-tighter text-zinc-900 dark:text-zinc-50">
              {formatTime(timeLeft)}
            </span>
            <span className="text-xs uppercase tracking-wider text-zinc-400 font-semibold mt-1">
              {mode === 'focus' ? 'Focus Session' : 'Break Time'}
            </span>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-6">
          <button
            onClick={handleReset}
            className="p-3 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            title="Reset Timer"
          >
            <RotateCcw size={16} />
          </button>

          <button
            onClick={handleTogglePlay}
            className={`w-14 h-14 rounded-full flex items-center justify-center shadow-md transition-all ${
              isRunning
                ? 'bg-amber-500 text-white hover:bg-amber-600'
                : 'bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-900 hover:bg-zinc-800 dark:hover:bg-white'
            }`}
          >
            {isRunning ? <Pause size={22} /> : <Play size={22} className="ml-1" />}
          </button>

          <button
            onClick={handleSkip}
            className="p-3 rounded-full border border-zinc-200 dark:border-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-50 dark:hover:bg-zinc-800 transition-colors"
            title="Skip to next session"
          >
            <SkipForward size={16} />
          </button>
        </div>

        {/* Ambient Soundscapes bar */}
        <div className="mt-8 pt-6 border-t border-zinc-100 dark:border-zinc-800/80 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-2">
            <span className="text-zinc-400 font-medium">Ambient Noise:</span>
            <div className="flex items-center gap-1">
              <button
                onClick={() => setAmbientType('none')}
                className={`px-2.5 py-1 rounded-md transition-colors ${
                  ambientType === 'none'
                    ? 'bg-zinc-200 dark:bg-zinc-700 font-semibold text-zinc-900 dark:text-zinc-100'
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                Off
              </button>
              <button
                onClick={() => setAmbientType('rain')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                  ambientType === 'rain'
                    ? 'bg-blue-100 dark:bg-blue-950/60 font-semibold text-blue-700 dark:text-blue-300'
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <CloudRain size={13} />
                <span>Rain</span>
              </button>
              <button
                onClick={() => setAmbientType('whitenoise')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                  ambientType === 'whitenoise'
                    ? 'bg-purple-100 dark:bg-purple-950/60 font-semibold text-purple-700 dark:text-purple-300'
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Radio size={13} />
                <span>White Noise</span>
              </button>
              <button
                onClick={() => setAmbientType('cafe')}
                className={`flex items-center gap-1 px-2.5 py-1 rounded-md transition-colors ${
                  ambientType === 'cafe'
                    ? 'bg-amber-100 dark:bg-amber-950/60 font-semibold text-amber-700 dark:text-amber-300'
                    : 'text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800'
                }`}
              >
                <Coffee size={13} />
                <span>Cafe</span>
              </button>
            </div>
          </div>

          {/* Volume slider */}
          {ambientType !== 'none' && (
            <div className="flex items-center gap-2">
              <Volume2 size={14} className="text-zinc-400" />
              <input
                type="range"
                min="0"
                max="0.4"
                step="0.01"
                value={ambientVolume}
                onChange={e => handleVolumeChange(Number(e.target.value))}
                className="w-24 accent-zinc-900 dark:accent-zinc-100"
              />
            </div>
          )}
        </div>
      </div>

      {/* Focus History & Daily Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2">
            Today's Focus Summary
          </h3>
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-2xl font-bold text-zinc-900 dark:text-zinc-100">
              {(todayMinutes / 60).toFixed(1)} hrs
            </span>
            <span className="text-xs text-zinc-400">({todaySessions.length} sessions completed)</span>
          </div>
          {/* Visual dots */}
          <div className="flex items-center gap-1.5 flex-wrap">
            {todaySessions.map((_, idx) => (
              <span
                key={idx}
                className="w-3.5 h-3.5 rounded-full bg-emerald-500"
                title={`Session ${idx + 1}`}
              />
            ))}
            {todaySessions.length === 0 && (
              <span className="text-xs text-zinc-400">No sessions recorded yet today</span>
            )}
          </div>
        </div>

        <div className="p-4 rounded-xl bg-white dark:bg-[#202022] border border-zinc-200/80 dark:border-zinc-800 shadow-xs">
          <h3 className="text-xs font-semibold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-2">
            Customize Intervals (Minutes)
          </h3>
          <div className="grid grid-cols-3 gap-2 text-xs">
            <div>
              <label className="text-zinc-400 text-[10px] block mb-1">Focus</label>
              <input
                type="number"
                min="10"
                max="60"
                value={focusDuration}
                onChange={e => setFocusDuration(Number(e.target.value))}
                className="w-full px-2 py-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-zinc-800 dark:text-zinc-200 font-mono"
              />
            </div>
            <div>
              <label className="text-zinc-400 text-[10px] block mb-1">Short Break</label>
              <input
                type="number"
                min="2"
                max="20"
                value={shortBreakDuration}
                onChange={e => setShortBreakDuration(Number(e.target.value))}
                className="w-full px-2 py-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-zinc-800 dark:text-zinc-200 font-mono"
              />
            </div>
            <div>
              <label className="text-zinc-400 text-[10px] block mb-1">Long Break</label>
              <input
                type="number"
                min="5"
                max="45"
                value={longBreakDuration}
                onChange={e => setLongBreakDuration(Number(e.target.value))}
                className="w-full px-2 py-1 bg-zinc-50 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 rounded text-zinc-800 dark:text-zinc-200 font-mono"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
