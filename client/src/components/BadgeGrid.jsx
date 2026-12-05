import { useState, useEffect } from 'react';
import { badgeAPI } from '../services/badgeService';

export default function BadgeGrid() {
  const [badges, setBadges] = useState([]);
  const [earnedCount, setEarnedCount] = useState(0);
  const [totalCount, setTotalCount] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    loadBadges();
  }, []);

  const loadBadges = async () => {
    try {
      const res = await badgeAPI.getAll();
      setBadges(res.data.data.badges || []);
      setEarnedCount(res.data.data.earnedCount || 0);
      setTotalCount(res.data.data.totalCount || 0);
    } catch (error) {
      console.error('Failed to load badges');
    } finally {
      setLoading(false);
    }
  };

  const categories = ['all', 'streak', 'level', 'problems', 'difficulty', 'plans', 'groups', 'notes'];
  const categoryLabels = {
    all: 'All',
    streak: '🔥 Streaks',
    level: '⭐ Levels',
    problems: '📝 Problems',
    difficulty: '🎯 Difficulty',
    plans: '📋 Plans',
    groups: '👥 Groups',
    notes: '📝 Notes'
  };

  const filteredBadges = filter === 'all'
    ? badges
    : badges.filter(b => b.category === filter);

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <div className="h-48 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">🏅 Badges</h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {earnedCount} / {totalCount} earned
        </span>
      </div>

      {/* Category Filter */}
      <div className="flex flex-wrap gap-2 mb-4">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => setFilter(cat)}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              filter === cat
                ? 'bg-indigo-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
          >
            {categoryLabels[cat]}
          </button>
        ))}
      </div>

      {/* Badge Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {filteredBadges.map(badge => (
          <div
            key={badge._id}
            className={`relative p-4 rounded-xl text-center transition-all ${
              badge.earned
                ? 'bg-gradient-to-br from-yellow-50 to-amber-50 dark:from-yellow-900/20 dark:to-amber-900/20 border-2 border-yellow-200 dark:border-yellow-700/60 shadow-sm'
                : 'bg-gray-50 dark:bg-gray-700/50 border-2 border-gray-100 dark:border-gray-700 opacity-60'
            }`}
          >
            {badge.earned && (
              <div className="absolute top-1 right-1 text-xs">
                ✅
              </div>
            )}
            <div className="text-3xl mb-2">{badge.icon}</div>
            <p className={`text-sm font-semibold ${badge.earned ? 'text-amber-800 dark:text-amber-300' : 'text-gray-400 dark:text-gray-500'}`}>
              {badge.name}
            </p>
            <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{badge.description}</p>
            {badge.earned && (
              <p className="text-xs text-amber-600 dark:text-amber-400 mt-1 font-medium">
                +{badge.xpBonus} XP
              </p>
            )}
            {!badge.earned && (
              <p className="text-xs text-gray-400 dark:text-gray-500 mt-1">
                🔒 {badge.threshold}+
              </p>
            )}
          </div>
        ))}
      </div>

      {filteredBadges.length === 0 && (
        <p className="text-center text-gray-400 dark:text-gray-500 py-8">No badges in this category</p>
      )}
    </div>
  );
}
