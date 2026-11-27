# LifeOS – Personal Productivity & Time Management Web App

LifeOS is an all-in-one personal productivity operating system inspired by Notion, Google Calendar, and minimal productivity dashboards. Built with React, TypeScript, and Tailwind CSS, it is specifically crafted for students and high-performing individuals to manage academics, tasks, calendar deadlines, habits, and long-term goals in one cohesive workspace.

---

## 🌟 Key Features

### 1. Notion-Inspired Dashboard
- Dynamic time-based greetings ("Good morning, Yash") and inspiring daily quotes.
- Live productivity scorecard (0–100%) tracking tasks, habit consistency, and deep focus hours.
- Real-time digital clock and date indicator.
- Today's timetable with an automated pulsing **● NOW** indicator for active classes and free-period detection.
- Quick priority task checklist with subtask progress and inline quick-add.
- Daily habit tracker mini-matrix with flame 🔥 streaks.
- Upcoming deadlines and exam countdowns with urgency flags.
- Distraction-free scratchpad with instant autosave.
- Current year progress bar tracking days passed and remaining.

### 2. Timetable Manager
- Weekly schedule from Monday to Saturday with configurable time slots.
- Color-coded subject tags, classrooms/labs, and instructor information.
- Automatic free-period detection highlighting gaps between lectures.
- Toggle between **Weekly Grid view** and **Daily Timeline view**.
- Add, edit, and delete class slots with schedule clash prevention.

### 3. Interactive Calendar & Deadlines
- Seamless toggle between **Monthly** and **Weekly** views.
- Color-coded categories: Exams, Assignments, Deadlines, Events, Birthdays, and Personal.
- Click any date cell to quickly add an event.
- Optional **Sync Timetable** toggle to overlay recurring college classes onto the calendar.
- Upcoming schedule drawer with countdown tickers.

### 4. Task Manager & Kanban Board
- Dual view: Categorized list view and 3-column Kanban board (**Not Started**, **In Progress**, **Completed**).
- Priority levels: High, Medium, Low.
- Subtask checklists with progress counters.
- Overdue indicators for past-due tasks.
- Search and filtering across categories (College, Coding, Personal, Fitness, Business).
- Celebratory confetti on task completion.

### 5. Notes Workspace
- Notion-inspired distraction-free document editor.
- Markdown formatting: Headings, bulleted lists, checklists, blockquotes, code blocks, and tags.
- Pinned notes and category folders.
- Live word count and reading time calculator.
- Debounced autosave to LocalStorage.
- Copy as Markdown and download `.md` file.

### 6. Yearly Goals & Vision Board
- Vision board cards across 6 categories (Career, Academics, Health, Finance, Personal, Travel).
- Sub-milestone checklist with dynamic progress bar recalculations.
- Year progress tracker measuring annual completion.

### 7. Habit Tracker & Heatmap
- Weekly habit tracking matrix with check-off matrix.
- Streak counter tracking current and best streaks.
- 365-day visual GitHub-style contribution heatmap.

### 8. Focus Mode & Pomodoro Timer
- 25m Focus, 5m Short Break, and 15m Long Break modes with custom duration sliders.
- Circular SVG progress ring with start, pause, reset, and skip controls.
- Active task attachment to track what you're working on.
- Web Audio API synthesized completion bell chime (zero external audio files).
- Client-side synthesized ambient noise generator: Rain, White Noise, and Cafe background murmur.

### 9. Productivity Analytics
- Interactive charts powered by Recharts.
- Weekly task completion and focus minutes trend bar chart.
- Task category distribution donut chart.
- Productivity score assessment.

### 10. Global Command Palette (`Cmd+K`) & Quick Add
- Universal quick search across pages, tasks, notes, and actions.
- Universal `+ New` modal to quickly create any entity in seconds.

### 11. Customization & Persistence
- Light and Dark mode with soft neutral tones.
- Student profile settings (Name, Major, University, Semester, GPA goal).
- LocalStorage persistence with full JSON export and import backup.
- Reset to realistic demo data anytime.

---

## 🛠️ Technology Stack

- **Frontend**: React 18, TypeScript, Vite
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Charts**: Recharts
- **Celebration Effects**: Canvas Confetti
- **Audio Synthesizer**: Web Audio API
- **Persistence**: Browser LocalStorage with JSON backup/restore

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
```bash
# Clone the repository
git clone https://github.com/sharmasamriddhi05-blip/Calender-management.git
cd Calender-management

# Install dependencies
npm install

# Start development server
npm run dev
```

Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
npm run preview
```

---

## 📄 License
MIT License
