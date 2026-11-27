import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Sidebar } from './components/layout/Sidebar';
import { Header } from './components/layout/Header';
import { CommandPalette } from './components/layout/CommandPalette';
import { QuickAddModal } from './components/layout/QuickAddModal';

import { DashboardView } from './components/dashboard/DashboardView';
import { TaskManager } from './components/tasks/TaskManager';
import { TimetableManager } from './components/timetable/TimetableManager';
import { CalendarManager } from './components/calendar/CalendarManager';
import { NotesManager } from './components/notes/NotesManager';
import { GoalsManager } from './components/goals/GoalsManager';
import { HabitsManager } from './components/habits/HabitsManager';
import { FocusManager } from './components/focus/FocusManager';
import { AnalyticsManager } from './components/analytics/AnalyticsManager';
import { SettingsManager } from './components/settings/SettingsManager';

const AppContent: React.FC = () => {
  const { activeTab } = useApp();

  const renderActiveModule = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView />;
      case 'tasks':
        return <TaskManager />;
      case 'timetable':
        return <TimetableManager />;
      case 'calendar':
        return <CalendarManager />;
      case 'notes':
        return <NotesManager />;
      case 'goals':
        return <GoalsManager />;
      case 'habits':
        return <HabitsManager />;
      case 'focus':
        return <FocusManager />;
      case 'analytics':
        return <AnalyticsManager />;
      case 'settings':
        return <SettingsManager />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden bg-[#FBFBFA] dark:bg-[#18181A] text-zinc-900 dark:text-zinc-100 font-sans">
      {/* Notion Collapsible Sidebar */}
      <Sidebar />

      {/* Main App Content Viewport */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden">
        {/* Top Header */}
        <Header />

        {/* Dynamic Page Module */}
        <main className="flex-1 overflow-y-auto">
          {renderActiveModule()}
        </main>
      </div>

      {/* Global Modals */}
      <CommandPalette />
      <QuickAddModal />
    </div>
  );
};

export function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
