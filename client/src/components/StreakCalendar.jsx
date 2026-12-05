import { useState, useEffect } from 'react';
import { streakAPI } from '../services/streakService';

export default function StreakCalendar() {
  const [calendarData, setCalendarData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [tooltip, setTooltip] = useState(null);

  useEffect(() => {
    loadCalendar();
  }, []);

  const loadCalendar = async () => {
    try {
      const res = await streakAPI.getCalendar();
      setCalendarData(res.data.data || []);
    } catch (error) {
      console.error('Failed to load calendar');
    } finally {
      setLoading(false);
    }
  };

  // Build a map of date -> problemsSolved
  const dateMap = {};
  calendarData.forEach(entry => {
    const date = new Date(entry.date);
    const key = date.toISOString().split('T')[0];
    dateMap[key] = entry.problemsSolved || 0;
  });

  // Generate last 12 weeks (84 days)
  const weeks = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  // Start from the beginning of the week 11 weeks ago
  const startDate = new Date(today);
  startDate.setDate(startDate.getDate() - 83);
  // Adjust to start on Monday
  const dayOfWeek = startDate.getDay();
  const daysToMonday = dayOfWeek === 0 ? 6 : dayOfWeek - 1;
  startDate.setDate(startDate.getDate() - daysToMonday);

  const currentDate = new Date(startDate);
  while (currentDate <= today) {
    const week = [];
    for (let i = 0; i < 7; i++) {
      const dateStr = currentDate.toISOString().split('T')[0];
      const isFuture = currentDate > today;
      const count = dateMap[dateStr] || 0;
      week.push({
        date: dateStr,
        count,
        isFuture,
        isToday: dateStr === today.toISOString().split('T')[0]
      });
      currentDate.setDate(currentDate.getDate() + 1);
    }
    weeks.push(week);
  }

  const getIntensity = (count) => {
    if (count === 0) return 'bg-gray-100 dark:bg-gray-700';
    if (count <= 2) return 'bg-green-200 dark:bg-green-900/60';
    if (count <= 4) return 'bg-green-400 dark:bg-green-700';
    if (count <= 6) return 'bg-green-500 dark:bg-green-600';
    return 'bg-green-600 dark:bg-green-500';
  };

  const dayLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <div className="h-32 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">📅 Activity Heatmap</h2>
        <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
          <span>Less</span>
          <div className="w-3 h-3 bg-gray-100 dark:bg-gray-700 rounded-sm" />
          <div className="w-3 h-3 bg-green-200 dark:bg-green-900/60 rounded-sm" />
          <div className="w-3 h-3 bg-green-400 dark:bg-green-700 rounded-sm" />
          <div className="w-3 h-3 bg-green-500 dark:bg-green-600 rounded-sm" />
          <div className="w-3 h-3 bg-green-600 dark:bg-green-500 rounded-sm" />
          <span>More</span>
        </div>
      </div>

      <div className="relative overflow-x-auto">
        <div className="flex gap-1">
          {/* Day labels */}
          <div className="flex flex-col gap-1 mr-1">
            {dayLabels.map((label, i) => (
              <div key={label} className="h-4 flex items-center">
                {i % 2 === 0 && <span className="text-xs text-gray-400">{label}</span>}
              </div>
            ))}
          </div>

          {/* Weeks */}
          {weeks.map((week, weekIdx) => (
            <div key={weekIdx} className="flex flex-col gap-1">
              {week.map((day, dayIdx) => (
                <div
                  key={dayIdx}
                  className={`w-4 h-4 rounded-sm cursor-pointer transition-all hover:ring-1 hover:ring-gray-400 ${
                    day.isFuture ? 'bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700' : getIntensity(day.count)
                  } ${day.isToday ? 'ring-2 ring-indigo-500' : ''}`}
                  onMouseEnter={(e) => {
                    const rect = e.target.getBoundingClientRect();
                    setTooltip({
                      x: rect.left + rect.width / 2,
                      y: rect.top - 8,
                      date: day.date,
                      count: day.count
                    });
                  }}
                  onMouseLeave={() => setTooltip(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Tooltip */}
      {tooltip && (
        <div
          className="fixed z-50 px-2 py-1 bg-gray-900 text-white text-xs rounded shadow-lg pointer-events-none"
          style={{
            left: tooltip.x,
            top: tooltip.y,
            transform: 'translate(-50%, -100%)'
          }}
        >
          {tooltip.count} problem{tooltip.count !== 1 ? 's' : ''} on {tooltip.date}
        </div>
      )}
    </div>
  );
}
