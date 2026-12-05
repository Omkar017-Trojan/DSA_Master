import { useState, useEffect } from 'react';
import { dailyChallengeAPI } from '../services/problemService';
import { useAuth } from '../context/AuthContext';
import { Link } from 'react-router-dom';

export default function DailyChallengeHistoryPage() {
  const { user } = useAuth();
  const [challenges, setChallenges] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = async () => {
    try {
      const res = await dailyChallengeAPI.getHistory();
      setChallenges(res.data.data || []);
    } catch (error) {
      console.error('Failed to load history:', error);
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status) => {
    if (status === 'solved') return 'bg-green-500';
    if (status === 'skipped') return 'bg-gray-400';
    return 'bg-blue-500';
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('en-US', {
      weekday: 'short',
      month: 'short',
      day: 'numeric'
    });
  };

  const isToday = (date) => {
    const today = new Date();
    const d = new Date(date);
    return d.toDateString() === today.toDateString();
  };

  if (loading && challenges.length === 0) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Daily Challenge History</h1>
        <div className="space-y-4">
          {[...Array(7)].map((_, i) => (
            <div key={i} className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 animate-pulse">
              <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded mb-2" />
              <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Daily Challenge History</h1>

      {challenges.length === 0 ? (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-8 text-center">
          <p className="text-gray-500 dark:text-gray-400">No challenges recorded yet. Start solving today's challenge!</p>
        </div>
      ) : (
        <div className="space-y-3">
          {challenges.map((c) => (
            <div
              key={c._id}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-4 ${
                isToday(c.date) ? 'border-indigo-500 dark:border-indigo-400 bg-indigo-50 dark:bg-indigo-900/20' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-medium text-gray-900 dark:text-white">
                  {isToday(c.date) ? "Today's Challenge" : formatDate(c.date)}
                </h3>
                <span
                  className={`px-2.5 py-0.5 text-xs font-medium text-white rounded-full ${
                    c.status === 'solved' ? 'bg-green-500' :
                    c.status === 'skipped' ? 'bg-gray-400' : 'bg-blue-500'
                  }`}
                >
                  {c.status === 'solved' ? 'Solved' : c.status === 'skipped' ? 'Skipped' : 'Pending'}
                </span>
              </div>

              {c.problem && (
                <>
                  <Link
                    to={`/problems/${c.problem.slug}`}
                    className="text-indigo-600 dark:text-indigo-400 hover:underline text-sm"
                  >
                    {c.problem.title}
                  </Link>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 line-clamp-2">
                    {c.problem.description}
                  </p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded capitalize">
                      {c.problem.difficulty}
                    </span>
                    <span className="text-xs bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 px-2 py-0.5 rounded capitalize">
                      {c.problem.topic}
                    </span>
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}