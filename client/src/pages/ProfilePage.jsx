import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { progressAPI } from '../services/progressService';
import { badgeAPI } from '../services/badgeService';
import BadgeGrid from '../components/BadgeGrid';
import ShareCard from '../components/ShareCard';

export default function ProfilePage() {
  const { user, logout } = useAuth();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    progressAPI.getAll()
      .then(res => setStats(res.data.data.stats))
      .catch(err => console.error('Failed to load analytics:', err))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Profile & Analytics</h1>

      {/* Profile Card */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-indigo-100 dark:bg-indigo-900/40 rounded-full flex items-center justify-center text-2xl font-bold text-indigo-600 dark:text-indigo-400">
            {user.name?.charAt(0) || '?'}
          </div>
          <div>
            <h2 className="text-xl font-bold text-gray-900 dark:text-white">{user.name}</h2>
            <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4 mb-6">
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Level</p>
            <p className="text-2xl font-bold text-indigo-600 dark:text-indigo-400">{user.level}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">XP</p>
            <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">{user.xp}</p>
          </div>
          <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
            <p className="text-sm text-gray-500 dark:text-gray-400">Max Streak</p>
            <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">{user.maxStreak || 0}</p>
          </div>
        </div>

        {/* XP Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-500 dark:text-gray-400 mb-1">
            <span>Level {user.level}</span>
            <span>Level {user.level + 1}</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div
              className="bg-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${((user.xp % 500) / 500) * 100}%` }}
            />
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
            {500 - (user.xp % 500)} XP to next level
          </p>
        </div>

        <button
          onClick={logout}
          className="px-6 py-2 bg-red-500 text-white rounded-lg font-medium hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      {/* Analytics: Difficulty & Topic Mastery */}
      {!loading && stats && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
          {/* Difficulty Breakdown */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Difficulty Breakdown</h3>
            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-green-700 dark:text-green-400">Easy</span>
                  <span className="text-gray-500 dark:text-gray-400">{stats.byDifficulty?.easy || 0} solved</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                  <div
                    className="bg-green-500 h-2.5 rounded-full"
                    style={{ width: `${Math.min(100, ((stats.byDifficulty?.easy || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-yellow-700 dark:text-yellow-400">Medium</span>
                  <span className="text-gray-500 dark:text-gray-400">{stats.byDifficulty?.medium || 0} solved</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                  <div
                    className="bg-yellow-500 h-2.5 rounded-full"
                    style={{ width: `${Math.min(100, ((stats.byDifficulty?.medium || 0) / 30) * 100)}%` }}
                  />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="font-medium text-red-700 dark:text-red-400">Hard</span>
                  <span className="text-gray-500 dark:text-gray-400">{stats.byDifficulty?.hard || 0} solved</span>
                </div>
                <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2.5">
                  <div
                    className="bg-red-500 h-2.5 rounded-full"
                    style={{ width: `${Math.min(100, ((stats.byDifficulty?.hard || 0) / 29) * 100)}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Topic Mastery */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
            <h3 className="font-bold text-lg text-gray-900 dark:text-white mb-4">Topic Mastery</h3>
            <div className="space-y-3 max-h-60 overflow-y-auto pr-2">
              {stats.topicMastery?.sort((a, b) => b.percentage - a.percentage).map(item => (
                <div key={item.topic}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium capitalize text-gray-700 dark:text-gray-300">{item.topic.replace('-', ' ')}</span>
                    <span className="text-gray-500 dark:text-gray-400">{item.solved}/{item.total} ({item.percentage}%)</span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="bg-indigo-600 h-2 rounded-full transition-all"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Badges */}
      <BadgeGrid />

      {/* Share Progress Card */}
      <ShareCard />
    </div>
  );
}
