import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { progressAPI } from '../services/progressService';
import { streakAPI } from '../services/streakService';
import ProgressChart from '../components/ProgressChart';

// Helper to generate mock XP data (replace with real API when available)
const generateXPData = (xpHistory) => {
  if (!xpHistory || xpHistory.length === 0) {
    return [];
  }
  return xpHistory.map(d => ({
    date: d.date,
    xp: d.xp,
    problems: d.count || 1
  }));
};

export default function AnalyticsPage() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [xpHistory, setXPHistory] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [progressRes, streakRes] = await Promise.all([
        progressAPI.getAll(),
        streakAPI.getCalendar().catch(() => ({ data: { data: [] } }))
      ]);

      setStats(progressRes.data.data.stats);

      // Build XP history from streak data
      const streakData = streakRes.data.data || [];
      const xpData = streakData
        .map(entry => {
          const date = new Date(entry.date);
          return {
            date: date.toISOString().split('T')[0],
            xp: entry.problemsSolved * 50, // approximate XP per problem
            count: entry.problemsSolved
          };
        })
        .sort((a, b) => new Date(a.date) - new Date(b.date));
      setXPHistory(xpData.slice(-30)); // Last 30 days
    } catch (error) {
      console.error('Failed to load analytics:', error);
    } finally {
      setLoading(false);
    }
  };

  // Build streak data for chart
  const streakData = xpHistory.map((d, i) => ({
    ...d,
    name: d.date.split('-')[1] + '/' + d.date.split('-')[2]
  }));

  // Calculate recommendations
  const recommendations = [];
  if (stats?.topicMastery) {
    const weakTopics = stats.topicMastery
      .filter(t => t.percentage < 30)
      .sort((a, b) => a.percentage - b.percentage)
      .slice(0, 3);

    if (weakTopics.length > 0) {
      recommendations.push({
        type: 'weak-topics',
        message: `Focus on these topics: ${weakTopics.map(t => t.topic.replace('-', ' ')).join(', ')}`,
        priority: 'high'
      });
    }
  }

  const totalSolved = stats?.solved || 0;
  if (totalSolved > 0 && totalSolved < 30) {
    recommendations.push({
      type: 'habit',
      message: 'Keep practicing daily! Consistent small efforts beat occasional marathon sessions.',
      priority: 'medium'
    });
  }

  if (user?.maxStreak >= 7) {
    recommendations.push({
      type: 'streak',
      message: 'Amazing streak! Maintain it to unlock consistency rewards.',
      priority: 'high'
    });
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Analytics Dashboard</h1>

      {loading ? (
        <div className="grid grid-cols-1 LG:grid-cols-2 gap-6">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 h-64 animate-pulse" />
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 h-64 animate-pulse" />
        </div>
      ) : (
        <div className="space-y-6">
          {/* XP Trends & Problems Solved */}
          <div className="grid grid-cols-1 LG:grid-cols-3 gap-6">
            <div className="LG:col-span-2">
              <ProgressChart
                title="XP Earned (Last 30 Days)"
                data={streakData}
                dataKey="xp"
                strokeColor="#6366f1"
              />
            </div>
            <div className="space-y-4">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">Key Stats</h3>
                <div className="grid grid-cols-2 gap-3">
                  <div className="text-center">
                    <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{totalSolved}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Problems Solved</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{user?.maxStreak || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Max Streak</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-green-600">{stats?.byDifficulty?.easy || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Easy Solved</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-yellow-600">{stats?.byDifficulty?.medium || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Medium Solved</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-red-600">{stats?.byDifficulty?.hard || 0}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Hard Solved</p>
                  </div>
                  <div className="text-center">
                    <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{user?.level || 1}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Current Level</p>
                  </div>
                </div>
              </div>

              {/* Recommendations */}
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
                <h3 className="font-bold text-lg mb-3 text-gray-900 dark:text-white">💡 Your Recommendations</h3>
                <div className="space-y-2">
                  {recommendations.length > 0 ? (
                    recommendations.map((rec, idx) => (
                      <div key={idx} className="p-3 rounded-lg bg-gray-50 dark:bg-gray-700 border-l-4 border-indigo-500">
                        <p className="text-sm text-gray-700 dark:text-gray-200">{rec.message}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 dark:text-gray-400">Keep up the great work! No specific recommendations at the moment.</p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Topic Mastery Details */}
          {stats?.topicMastery && (
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
              <h3 className="font-bold text-lg mb-4 text-gray-900 dark:text-white">Topic Mastery Breakdown</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {stats.topicMastery.map(topic => (
                  <div key={topic.topic} className="p-4 rounded-lg bg-gray-50 dark:bg-gray-700">
                    <div className="flex justify-between items-center mb-2">
                      <span className="font-medium capitalize text-sm text-gray-900 dark:text-white">
                        {topic.topic.replace('-', ' ')}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400">
                        {topic.solved}/{topic.total}
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
                      <div
                        className={`h-2 rounded-full transition-all ${
                          topic.percentage >= 70 ? 'bg-green-500' :
                          topic.percentage >= 40 ? 'bg-yellow-500' : 'bg-red-500'
                        }`}
                        style={{ width: `${topic.percentage}%` }}
                      />
                    </div>
                    <div className="text-xs text-gray-400 dark:text-gray-400">
                      {topic.percentage}% complete
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}