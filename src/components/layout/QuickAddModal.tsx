import React, { useState } from 'react';
import {
  X,
  CheckSquare,
  FileText,
  Calendar,
  Clock,
  Flame,
  Target
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  Priority,
  TaskCategory,
  EventCategory,
  GoalCategory,
  DayOfWeek
} from '../../types';
import { getTodayDateString } from '../../utils/dateUtils';

export const QuickAddModal: React.FC = () => {
  const {
    quickAddModalState,
    closeQuickAddModal,
    addTask,
    addNote,
    addEvent,
    addClass,
    addHabit,
    addGoal
  } = useApp();

  const { isOpen, type: initialType } = quickAddModalState;
  const [activeTab, setActiveTab] = useState<'task' | 'note' | 'event' | 'class' | 'habit' | 'goal'>(initialType || 'task');

  // Keep activeTab in sync with initialType when opened
  React.useEffect(() => {
    if (initialType) {
      setActiveTab(initialType);
    }
  }, [initialType]);

  // Form states
  // 1. Task form
  const [taskTitle, setTaskTitle] = useState('');
  const [taskDesc, setTaskDesc] = useState('');
  const [taskPriority, setTaskPriority] = useState<Priority>('medium');
  const [taskCategory, setTaskCategory] = useState<TaskCategory>('college');
  const [taskDueDate, setTaskDueDate] = useState(getTodayDateString());
  const [taskDueTime, setTaskDueTime] = useState('');

  // 2. Note form
  const [noteTitle, setNoteTitle] = useState('');
  const [noteCategory, setNoteCategory] = useState('Academics');
  const [noteContent, setNoteContent] = useState('');

  // 3. Event form
  const [eventTitle, setEventTitle] = useState('');
  const [eventCategory, setEventCategory] = useState<EventCategory>('exam');
  const [eventDate, setEventDate] = useState(getTodayDateString());
  const [eventStartTime, setEventStartTime] = useState('10:00');
  const [eventEndTime, setEventEndTime] = useState('11:30');
  const [eventLocation, setEventLocation] = useState('');

  // 4. Class form
  const [classSubject, setClassSubject] = useState('');
  const [classCode, setClassCode] = useState('');
  const [classTeacher, setClassTeacher] = useState('');
  const [classRoom, setClassRoom] = useState('');
  const [classDay, setClassDay] = useState<DayOfWeek>('mon');
  const [classStartTime, setClassStartTime] = useState('09:00');
  const [classEndTime, setClassEndTime] = useState('10:30');
  const [classColor, setClassColor] = useState('#10B981');

  // 5. Habit form
  const [habitName, setHabitName] = useState('');
  const [habitIcon, setHabitIcon] = useState('⚡');
  const [habitCategory, setHabitCategory] = useState('Personal');

  // 6. Goal form
  const [goalTitle, setGoalTitle] = useState('');
  const [goalDesc, setGoalDesc] = useState('');
  const [goalCategory, setGoalCategory] = useState<GoalCategory>('academics');
  const [goalTargetDate, setGoalTargetDate] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (activeTab === 'task' && taskTitle.trim()) {
      addTask({
        title: taskTitle.trim(),
        description: taskDesc.trim(),
        priority: taskPriority,
        category: taskCategory,
        status: 'todo',
        dueDate: taskDueDate,
        dueTime: taskDueTime || undefined,
        subtasks: []
      });
      setTaskTitle('');
      setTaskDesc('');
    } else if (activeTab === 'note' && noteTitle.trim()) {
      addNote({
        title: noteTitle.trim(),
        content: noteContent.trim() || `# ${noteTitle}\n\nStart typing notes here...`,
        category: noteCategory,
        tags: [noteCategory.toLowerCase()],
        isPinned: false
      });
      setNoteTitle('');
      setNoteContent('');
    } else if (activeTab === 'event' && eventTitle.trim()) {
      addEvent({
        title: eventTitle.trim(),
        date: eventDate,
        startTime: eventStartTime,
        endTime: eventEndTime,
        category: eventCategory,
        location: eventLocation.trim()
      });
      setEventTitle('');
    } else if (activeTab === 'class' && classSubject.trim()) {
      addClass({
        subject: classSubject.trim(),
        code: classCode.trim() || 'CS-101',
        teacher: classTeacher.trim() || 'Faculty',
        room: classRoom.trim() || 'Room 101',
        day: classDay,
        startTime: classStartTime,
        endTime: classEndTime,
        color: classColor
      });
      setClassSubject('');
    } else if (activeTab === 'habit' && habitName.trim()) {
      addHabit({
        name: habitName.trim(),
        icon: habitIcon || '⚡',
        category: habitCategory,
        targetDaysPerWeek: 7
      });
      setHabitName('');
    } else if (activeTab === 'goal' && goalTitle.trim()) {
      addGoal({
        title: goalTitle.trim(),
        description: goalDesc.trim(),
        category: goalCategory,
        targetDate: goalTargetDate || getTodayDateString(),
        progress: 0,
        milestones: [
          { id: 'm-1', title: 'Phase 1 Research & Planning', completed: false },
          { id: 'm-2', title: 'Phase 2 Execution', completed: false }
        ],
        coverColor: 'from-blue-500/20 to-purple-500/20'
      });
      setGoalTitle('');
      setGoalDesc('');
    }

    closeQuickAddModal();
  };

  const tabs: { id: typeof activeTab; label: string; icon: React.ReactNode }[] = [
    { id: 'task', label: 'Task', icon: <CheckSquare size={13} /> },
    { id: 'note', label: 'Note', icon: <FileText size={13} /> },
    { id: 'event', label: 'Event', icon: <Calendar size={13} /> },
    { id: 'class', label: 'Class', icon: <Clock size={13} /> },
    { id: 'habit', label: 'Habit', icon: <Flame size={13} /> },
    { id: 'goal', label: 'Goal', icon: <Target size={13} /> }
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs animate-fade-in"
      onClick={closeQuickAddModal}
    >
      <div
        className="w-full max-w-lg bg-white dark:bg-[#202022] rounded-xl shadow-modal border border-zinc-200 dark:border-zinc-700/80 overflow-hidden"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header */}
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-zinc-100 dark:border-zinc-800">
          <div className="flex items-center gap-1.5 p-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800/80">
            {tabs.map(tab => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-all ${
                  activeTab === tab.id
                    ? 'bg-white dark:bg-zinc-700 text-zinc-900 dark:text-zinc-100 shadow-xs'
                    : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
                }`}
              >
                {tab.icon}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          <button
            onClick={closeQuickAddModal}
            className="p-1 rounded-md text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 transition-colors"
          >
            <X size={16} />
          </button>
        </div>

        {/* Modal Form */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4 text-xs">
          {/* TASK FORM */}
          {activeTab === 'task' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Task Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Complete Operating Systems Lab 4"
                  value={taskTitle}
                  onChange={e => setTaskTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Description (Optional)</label>
                <textarea
                  rows={2}
                  placeholder="Additional context, links or guidelines..."
                  value={taskDesc}
                  onChange={e => setTaskDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
                  <select
                    value={taskCategory}
                    onChange={e => setTaskCategory(e.target.value as TaskCategory)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="college">College</option>
                    <option value="coding">Coding</option>
                    <option value="personal">Personal</option>
                    <option value="fitness">Fitness</option>
                    <option value="business">Business</option>
                  </select>
                </div>

                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Priority</label>
                  <select
                    value={taskPriority}
                    onChange={e => setTaskPriority(e.target.value as Priority)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="high">High Priority</option>
                    <option value="medium">Medium Priority</option>
                    <option value="low">Low Priority</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Due Date</label>
                  <input
                    type="date"
                    value={taskDueDate}
                    onChange={e => setTaskDueDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Due Time (Optional)</label>
                  <input
                    type="time"
                    value={taskDueTime}
                    onChange={e => setTaskDueTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </>
          )}

          {/* NOTE FORM */}
          {activeTab === 'note' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Note Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Distributed Systems Master Notes"
                  value={noteTitle}
                  onChange={e => setNoteTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category / Folder</label>
                <input
                  type="text"
                  placeholder="Academics, Coding, Ideas, Personal..."
                  value={noteCategory}
                  onChange={e => setNoteCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
                />
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Quick Note Draft</label>
                <textarea
                  rows={3}
                  placeholder="Capture initial thoughts..."
                  value={noteContent}
                  onChange={e => setNoteContent(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100 resize-none font-mono text-[11px]"
                />
              </div>
            </>
          )}

          {/* EVENT FORM */}
          {activeTab === 'event' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Event / Exam Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. DBMS Mid-Term Exam"
                  value={eventTitle}
                  onChange={e => setEventTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
                  <select
                    value={eventCategory}
                    onChange={e => setEventCategory(e.target.value as EventCategory)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="exam">Exam</option>
                    <option value="assignment">Assignment</option>
                    <option value="deadline">Deadline</option>
                    <option value="event">Event</option>
                    <option value="birthday">Birthday</option>
                    <option value="personal">Personal</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Date</label>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={e => setEventDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Start Time</label>
                  <input
                    type="time"
                    value={eventStartTime}
                    onChange={e => setEventStartTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">End Time</label>
                  <input
                    type="time"
                    value={eventEndTime}
                    onChange={e => setEventEndTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Location / Link</label>
                <input
                  type="text"
                  placeholder="e.g. Hall 3, Zoom link, or Library"
                  value={eventLocation}
                  onChange={e => setEventLocation(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none focus:border-zinc-400 dark:focus:border-zinc-500 text-zinc-900 dark:text-zinc-100"
                />
              </div>
            </>
          )}

          {/* CLASS FORM */}
          {activeTab === 'class' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Subject Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Compiler Design"
                  value={classSubject}
                  onChange={e => setClassSubject(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Subject Code</label>
                  <input
                    type="text"
                    placeholder="CS-401"
                    value={classCode}
                    onChange={e => setClassCode(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Teacher</label>
                  <input
                    type="text"
                    placeholder="Prof. Sharma"
                    value={classTeacher}
                    onChange={e => setClassTeacher(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Room / Lab</label>
                  <input
                    type="text"
                    placeholder="CS Block LH-3"
                    value={classRoom}
                    onChange={e => setClassRoom(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Day of Week</label>
                  <select
                    value={classDay}
                    onChange={e => setClassDay(e.target.value as DayOfWeek)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="mon">Monday</option>
                    <option value="tue">Tuesday</option>
                    <option value="wed">Wednesday</option>
                    <option value="thu">Thursday</option>
                    <option value="fri">Friday</option>
                    <option value="sat">Saturday</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Start Time</label>
                  <input
                    type="time"
                    value={classStartTime}
                    onChange={e => setClassStartTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">End Time</label>
                  <input
                    type="time"
                    value={classEndTime}
                    onChange={e => setClassEndTime(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Color Tag</label>
                <div className="flex items-center gap-2">
                  {['#10B981', '#0EA5E9', '#8B5CF6', '#F59E0B', '#EC4899', '#6366F1', '#14B8A6'].map(c => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setClassColor(c)}
                      className={`w-6 h-6 rounded-full border-2 transition-all ${
                        classColor === c ? 'border-zinc-900 dark:border-white scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: c }}
                    />
                  ))}
                </div>
              </div>
            </>
          )}

          {/* HABIT FORM */}
          {activeTab === 'habit' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Habit Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Read 15 mins before bed"
                  value={habitName}
                  onChange={e => setHabitName(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Icon / Emoji</label>
                  <input
                    type="text"
                    value={habitIcon}
                    onChange={e => setHabitIcon(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 text-center text-lg"
                  />
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
                  <input
                    type="text"
                    placeholder="Fitness, Coding, Mindset"
                    value={habitCategory}
                    onChange={e => setHabitCategory(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </>
          )}

          {/* GOAL FORM */}
          {activeTab === 'goal' && (
            <>
              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Yearly Goal *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Master High-Level System Design"
                  value={goalTitle}
                  onChange={e => setGoalTitle(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  autoFocus
                />
              </div>

              <div>
                <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Why & Context</label>
                <textarea
                  rows={2}
                  placeholder="What makes this goal critical this year?"
                  value={goalDesc}
                  onChange={e => setGoalDesc(e.target.value)}
                  className="w-full px-3 py-2 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100 resize-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Category</label>
                  <select
                    value={goalCategory}
                    onChange={e => setGoalCategory(e.target.value as GoalCategory)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  >
                    <option value="career">Career</option>
                    <option value="academics">Academics</option>
                    <option value="health">Health</option>
                    <option value="finance">Finance</option>
                    <option value="personal">Personal</option>
                    <option value="travel">Travel</option>
                  </select>
                </div>
                <div>
                  <label className="block text-zinc-500 dark:text-zinc-400 font-medium mb-1">Target Date</label>
                  <input
                    type="date"
                    value={goalTargetDate}
                    onChange={e => setGoalTargetDate(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700 rounded-lg outline-none text-zinc-900 dark:text-zinc-100"
                  />
                </div>
              </div>
            </>
          )}

          {/* Action Footer */}
          <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={closeQuickAddModal}
              className="px-3.5 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-50 dark:hover:bg-zinc-800 font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-1.5 rounded-lg bg-zinc-900 dark:bg-zinc-100 hover:bg-zinc-800 dark:hover:bg-white text-white dark:text-zinc-900 font-medium shadow-sm transition-all"
            >
              Add {activeTab.charAt(0).toUpperCase() + activeTab.slice(1)}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
