import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { progressAPI } from '../services/progressService';
import toast from 'react-hot-toast';

export default function RevisionPage() {
  const [revisionDue, setRevisionDue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [rating, setRating] = useState({});

  useEffect(() => {
    loadRevision();
  }, []);

  const loadRevision = async () => {
    try {
      const res = await progressAPI.getRevisionDue();
      setRevisionDue(res.data.data || []);
    } catch (error) {
      console.error('Failed to load revision data');
    } finally {
      setLoading(false);
    }
  };

  const handleRate = async (progress, confidence) => {
    try {
      const response = await progressAPI.update(progress.problem._id, {
        status: 'solved',
        confidence
      });
      setRating(prev => ({ ...prev, [progress._id]: confidence }));

      if (response.data.xpEarned) {
        toast.success(`+${response.data.xpEarned} XP!`);
      } else {
        toast.success('Revision recorded!');
      }

      // Remove from list after rating
      setRevisionDue(prev => prev.filter(p => p._id !== progress._id));
    } catch (error) {
      toast.error('Failed to record revision');
    }
  };

  const difficultyColors = {
    easy: 'bg-green-100 text-green-700',
    medium: 'bg-yellow-100 text-yellow-700',
    hard: 'bg-red-100 text-red-700'
  };

  const confidenceLabels = [
    { value: 1, label: 'Forgot', color: 'bg-red-100 text-red-700 hover:bg-red-200' },
    { value: 2, label: 'Hard', color: 'bg-orange-100 text-orange-700 hover:bg-orange-200' },
    { value: 3, label: 'Okay', color: 'bg-yellow-100 text-yellow-700 hover:bg-yellow-200' },
    { value: 4, label: 'Good', color: 'bg-blue-100 text-blue-700 hover:bg-blue-200' },
    { value: 5, label: 'Easy', color: 'bg-green-100 text-green-700 hover:bg-green-200' }
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold">🔄 Revision Queue</h1>
        <p className="text-gray-500 mt-1">
          Review problems you've solved before to strengthen long-term memory.
        </p>
      </div>

      {/* Info Card */}
      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 mb-6">
        <p className="text-sm text-indigo-700">
          <strong>How it works:</strong> Rate how well you remembered each problem.
          Problems you found harder will come back sooner using spaced repetition.
        </p>
      </div>

      {revisionDue.length === 0 ? (
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-12 text-center">
          <div className="text-4xl mb-3">🎉</div>
          <h2 className="text-lg font-semibold mb-2">All caught up!</h2>
          <p className="text-gray-500 mb-4">No problems due for revision right now.</p>
          <Link
            to="/problems"
            className="inline-block px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
          >
            Practice More Problems
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <p className="text-sm text-gray-500">
              <strong>{revisionDue.length}</strong> problem{revisionDue.length !== 1 ? 's' : ''} due for review
            </p>
            <button
              onClick={loadRevision}
              className="text-sm text-indigo-600 hover:text-indigo-800"
            >
              ↻ Refresh
            </button>
          </div>

          {revisionDue.map((progress) => (
            <div
              key={progress._id}
              className="bg-white rounded-xl shadow-sm border border-gray-100 p-5"
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <Link
                    to={`/problems/${progress.problem?.slug}`}
                    className="font-semibold text-lg hover:text-indigo-600"
                  >
                    {progress.problem?.title}
                  </Link>
                  <div className="flex gap-2 mt-1">
                    <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${difficultyColors[progress.problem?.difficulty]}`}>
                      {progress.problem?.difficulty}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 text-gray-700 capitalize">
                      {progress.problem?.topic?.replace(/-/g, ' ')}
                    </span>
                    <span className="px-2 py-0.5 rounded text-xs font-medium bg-purple-100 text-purple-700">
                      Due: {new Date(progress.nextRevision).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500 mr-2">How well did you remember?</span>
                <div className="flex gap-1">
                  {confidenceLabels.map(({ value, label, color }) => (
                    <button
                      key={value}
                      onClick={() => handleRate(progress, value)}
                      className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${color}`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>

              {rating[progress._id] && (
                <div className="mt-3 text-sm text-green-600">
                  ✓ Recorded! Next review scheduled based on your rating.
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
