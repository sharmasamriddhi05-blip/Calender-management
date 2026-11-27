import React from 'react';
import { GreetingHeader } from './GreetingHeader';
import { StatCards } from './StatCards';
import { TodayTimetableWidget } from './TodayTimetableWidget';
import { TodayTasksWidget } from './TodayTasksWidget';
import { HabitMiniWidget } from './HabitMiniWidget';
import { UpcomingDeadlinesWidget } from './UpcomingDeadlinesWidget';
import { QuickScratchpadWidget } from './QuickScratchpadWidget';
import { YearProgressCard } from './YearProgressCard';

export const DashboardView: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-6 space-y-6">
      {/* 1. Greeting & Quick Action Header */}
      <GreetingHeader />

      {/* 2. Key Daily Metrics */}
      <StatCards />

      {/* 3. Main Dashboard Widgets Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left column: Timetable & Tasks (7 columns on large screens) */}
        <div className="lg:col-span-7 space-y-6">
          <TodayTimetableWidget />
          <TodayTasksWidget />
        </div>

        {/* Right column: Deadlines, Habits, Scratchpad, Year Progress (5 columns) */}
        <div className="lg:col-span-5 space-y-6">
          <UpcomingDeadlinesWidget />
          <HabitMiniWidget />
          <QuickScratchpadWidget />
          <YearProgressCard />
        </div>
      </div>
    </div>
  );
};
