import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { progressAPI } from '../services/progressService';
import { badgeAPI } from '../services/badgeService';
import { Link } from 'react-router-dom';

export default function ShareCard() {
  const { user } = useAuth();
  const [stats, setStats] = useState(null);
  const [badges, setBadges] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      const [statsRes, badgesRes] = await Promise.all([
        progressAPI.getAll().catch(() => ({ data: { data: { stats: {} } } })),
        badgeAPI.getBadges().catch(() => ({ data: { data: [] } }))
      ]);
      setStats(statsRes.data.data.stats || {});
      const earnedBadges = badgesRes.data.data.filter(b => b.earned);
      setBadges(earnedBadges.slice(0, 5));
    } catch (error) {
      console.error('Failed to load data:', error);
    } finally {
      setLoading(false);
    }
  };

  const downloadCard = () => {
    // Create shareable image using open graph style
    const cardUrl = window.location.origin + `/badge/${user?._id}`;

    // Try to open in new tab for sharing (works better on mobile)
    const shareData = {
      title: `DSA Master - ${user?.name}'s Progress`,
      text: `I've solved ${stats?.solved || 0} problems on DSA Master! Level ${user?.level} • ${user?.xp} XP`,
      url: cardUrl,
      icon: 'https://cdn-icons-png.flaticon.com/512/1246/1246344.png'
    };

    if (navigator.share) {
      navigator.share(shareData).catch(console.error);
    } else {
      // Fallback: copy URL to clipboard
      navigator.clipboard.writeText(cardUrl).then(() => {
        alert('Link copied to clipboard! You can now share it anywhere.');
      });
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 p-6 animate-pulse">
        <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded mb-4" />
        <div className="aspect-[1.91/1] bg-gray-200 dark:bg-gray-700 rounded mb-4" />
      </div>
    );
  }

  const xpToNext = 500 - (user?.xp % 500);
  const xpPercent = ((user?.xp % 500) / 500) * 100;

  return (
    <div className="space-y-4">
      <h3 className="text-xl font-bold mb-4 flex items-center gap-2 text-gray-900 dark:text-white">
        <span className="text-2xl">📊</span> Share Your Progress
      </h3>

      {/* Card Preview */}
      <div
        className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl p-6 max-w-sm mx-auto shadow-xl overflow-hidden"
      >
        {/* Header */}
        <div className="flex justify-between items-start mb-4">
          <div className="bg-white/20 px-3 py-1.5 rounded-full text-xs font-medium">
            DSA Master Progress
          </div>
          <div className="text-xs text-white/80">
            Level {user?.level}
          </div>
        </div>

        {/* User Info */}
        <div className="bg-white/10 rounded-xl p-4 mb-4">
          <h4 className="text-2xl font-bold mb-2">{user?.name}</h4>
          <div className="grid grid-cols-3 gap-2 text-center text-sm">
            <div>
              <div className="font-bold text-xl">{user?.xp}</div>
              <div>XP</div>
            </div>
            <div>
              <div className="font-bold text-xl">{user?.maxStreak || 0}</div>
              <div>🔥 Streak</div>
            </div>
            <div>
              <div className="font-bold text-xl">{stats?.solved || 0}</div>
              <div>Solved</div>
            </div>
          </div>
        </div>

        {/* XP Progress */}
        <div className="mb-4">
          <div className="text-xs text-white/80 mb-1">Next level in {xpToNext} XP</div>
          <div className="w-full bg-white/20 rounded-full h-2">
            <div
              className="bg-white rounded-full h-2 transition-all"
              style={{ width: `${xpPercent}%` }}
            />
          </div>
        </div>

        {/* Badges */}
        {badges && badges.length > 0 && (
          <div className="mb-4">
            <div className="text-xs text-white/80 mb-2">Recent Badges</div>
            <div className="flex flex-wrap gap-2">
              {badges.map((badge, idx) => (
                <span
                  key={idx}
                  className="bg-white/20 px-2 py-1 rounded-full text-xs whitespace-nowrap"
                >
                  🏆 {badge.title}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Footer */}
        <div className="text-center text-xs text-white/80 pt-3 border-t border-white/20">
          Join Date: {new Date(user?.createdAt).toLocaleDateString('en-US', {
            month: 'short', year: 'numeric'
          })}
        </div>
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-1 gap-3">
        <button
          onClick={downloadCard}
          className="px-4 py-2.5 bg-indigo-600 text-white rounded-xl font-semibold hover:bg-indigo-700 transition-colors"
        >
          Share Progress
        </button>
        <Link
          to="/leaderboard"
          className="px-4 py-2.5 bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-200 rounded-xl font-semibold border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-center text-sm"
        >
          View Leaderboard
        </Link>
      </div>

      {/* Social Sharing Instructions */}
      <div className="text-xs text-gray-500 dark:text-gray-400 text-center">
        Use the share button to post your progress to Instagram, LinkedIn, or Twitter!
      </div>
    </div>
  );
}