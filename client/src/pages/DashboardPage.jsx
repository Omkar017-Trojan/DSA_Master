import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { progressAPI } from '../services/progressService';
import { streakAPI } from '../services/streakService';
import { problemAPI } from '../services/problemService';
import { authAPI } from '../services/authService';
import StreakCalendar from '../components/StreakCalendar';
import { Link } from 'react-router-dom';

export default function DashboardPage() {
  const { user } = useAuth();
  const { darkMode } = useTheme();
  const [stats, setStats] = useState(null);
  const [streak, setStreak] = useState(null);
  const [revisionCount, setRevisionCount] = useState(0);
  const [dailyChallenge, setDailyChallenge] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [progressRes, streakRes, revisionRes, dailyRes, leaderboardRes] = await Promise.all([
        progressAPI.getAll(),
        streakAPI.getCurrent(),
        progressAPI.getRevisionDue().catch(() => ({ data: { count: 0 } })),
        problemAPI.getDaily().catch(() => ({ data: { data: null } })),
        authAPI.getLeaderboard().catch(() => ({ data: { data: [] } }))
      ]);
      setStats(progressRes.data.data.stats);
      setStreak(streakRes.data.data);
      setRevisionCount(revisionRes.data.count || 0);
      setDailyChallenge(dailyRes.data.data);
      setLeaderboard(leaderboardRes.data.data || []);
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 dark:border-gray-600 border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Welcome back, {user.name}!</h1>
          <p className="text-gray-500 dark:text-gray-400">Keep up the great work!</p>
        </div>
        <div className="text-right bg-indigo-50 dark:bg-indigo-900/20 px-4 py-2 rounded-xl border border-indigo-100 dark:border-indigo-800">
          <p className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold uppercase tracking-wider">Level {user.level}</p>
          <p className="text-xl font-extrabold text-indigo-600 dark:text-indigo-400">{user.xp} XP</p>
        </div>
      </div>

      {/* Daily Challenge Banner */}
      {dailyChallenge && (
        <div className={darkMode 
          ? "bg-gradient-to-r from-indigo-700 to-purple-700 text-white rounded-2xl p-6 mb-8 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
          : "bg-gradient-to-r from-indigo-600 to-violet-600 text-white rounded-2xl p-6 mb-8 shadow-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
        }>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="bg-white/20 text-white text-xs px-2.5 py-0.5 rounded-full font-medium">🔥 Daily Challenge</span>
              <span className={`text-xs px-2.5 py-0.5 rounded-full font-medium ${
                dailyChallenge.difficulty === 'easy' ? 'bg-green-500/30 text-green-100' :
                dailyChallenge.difficulty === 'medium' ? 'bg-yellow-500/30 text-yellow-100' : 'bg-red-500/30 text-red-100'
              }`}>
                {dailyChallenge.difficulty.toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-bold mb-1">{dailyChallenge.title}</h2>
            <p className="text-indigo-100 dark:text-gray-200 text-sm line-clamp-1">{dailyChallenge.description}</p>
          </div>
          <Link
            to={`/problems/${dailyChallenge.slug}`}
            className="px-5 py-2.5 bg-white text-indigo-600 font-semibold rounded-xl hover:bg-indigo-50 transition-colors shadow-sm whitespace-nowrap text-sm"
          >
            Solve Challenge →
          </Link>
        </div>
      )}

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Total Solved</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{stats?.solved || 0}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Current Streak</p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">{streak?.currentStreak || 0} days</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Easy Solved</p>
          <p className="text-3xl font-bold text-green-600">{stats?.byDifficulty?.easy || 0}</p>
        </div>
        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700">
          <p className="text-sm text-gray-500 dark:text-gray-400">Medium Solved</p>
          <p className="text-3xl font-bold text-yellow-600">{stats?.byDifficulty?.medium || 0}</p>
        </div>
      </div>

      {/* Revision Due Alert */}
      {revisionCount > 0 && (
        <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4 mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-2xl">🔄</span>
            <div>
              <p className="font-medium text-amber-800 dark:text-amber-200">
                {revisionCount} problem{revisionCount !== 1 ? 's' : ''} due for revision!
              </p>
              <p className="text-sm text-amber-600 dark:text-amber-400">Review them to keep your memory sharp.</p>
            </div>
          </div>
          <Link
            to="/revision"
            className="px-4 py-2 bg-amber-500 text-white rounded-lg font-medium hover:bg-amber-600 text-sm"
          >
            Review Now
          </Link>
        </div>
      )}

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <Link
          to="/problems"
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">📝</div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Practice Problems</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Browse and solve DSA problems</p>
        </Link>
        <Link
          to="/revision"
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">🔄</div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Revision Queue</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Review problems you've solved</p>
        </Link>
        <Link
          to="/plans"
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">📋</div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Study Plans</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Follow structured learning paths</p>
        </Link>
        <Link
          to="/groups"
          className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow"
        >
          <div className="text-3xl mb-2">👥</div>
          <h3 className="font-semibold text-gray-900 dark:text-white">Groups</h3>
          <p className="text-sm text-gray-500 dark:text-gray-400">Compete with friends</p>
        </Link>
      </div>

      {/* Main Grid: Heatmap & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Activity Heatmap</h3>
          <StreakCalendar />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
          <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4 flex items-center justify-between">
            <span>🏆 Leaderboard</span>
            <span className="text-xs text-gray-400 font-normal">Top Learners</span>
          </h3>
          <div className="space-y-3">
            {leaderboard.slice(0, 5).map((u, idx) => (
              <div key={u._id} className="flex items-center justify-between p-2.5 rounded-lg bg-gray-50 dark:bg-gray-700">
                <div className="flex items-center gap-3">
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                    idx === 0 ? 'bg-yellow-400 text-white' :
                    idx === 1 ? 'bg-gray-300 text-white' :
                    idx === 2 ? 'bg-amber-600 text-white' : 'bg-gray-200 text-gray-600'
                  }`}>
                    {idx + 1}
                  </span>
                  <div>
                    <p className="font-medium text-sm text-gray-900 dark:text-white">{u.name}</p>
                    <p className="text-xs text-gray-500 dark:text-gray-400">Level {u.level}</p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="font-bold text-sm text-indigo-600 dark:text-indigo-400">{u.xp} XP</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
