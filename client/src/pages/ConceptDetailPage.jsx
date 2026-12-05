import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { conceptAPI } from '../services/conceptService';
import MarkdownContent from '../components/MarkdownContent';
import toast from 'react-hot-toast';

export default function ConceptDetailPage() {
  const { topic, conceptId } = useParams();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [conceptId]);

  const load = async () => {
    try {
      const res = await conceptAPI.getById(conceptId);
      setData(res.data.data);
    } catch (error) {
      toast.error('Failed to load concept');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 dark:border-gray-700 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!data) {
    return <div className="p-8 text-center text-gray-700 dark:text-gray-300">Concept not found</div>;
  }

  const { concept, quiz, nextConcept } = data;
  const video = concept.videos?.[0];

  const difficultyBadge = {
    beginner: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    intermediate: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    advanced: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link to={`/learn/${topic}`} className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
          ← Back to {topic.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
        </Link>
        <span className="text-sm text-gray-400 dark:text-gray-500">⏱ {concept.estimatedMinutes} min read</span>
      </div>

      {/* Title */}
      <div className="mb-6">
        <div className="flex items-center gap-2 mb-2">
          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${difficultyBadge[concept.difficulty]}`}>
            {concept.difficulty}
          </span>
          <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">
            {concept.topic.replace(/-/g, ' ')}
          </span>
        </div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{concept.title}</h1>
      </div>

      {/* Video Card — opens in new tab */}
      {video && (
        <a
          href={video.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-5 mb-6 text-white hover:from-indigo-700 hover:to-purple-700 transition-all group"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center text-2xl flex-shrink-0">
              ▶
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-semibold truncate group-hover:text-indigo-100">{video.title}</p>
              <p className="text-sm text-indigo-200">
                {video.channel} {video.duration && `· ${video.duration}`}
              </p>
            </div>
            <span className="text-sm font-medium bg-white/20 px-3 py-1.5 rounded-lg flex-shrink-0">
              Watch →
            </span>
          </div>
        </a>
      )}

      {/* Lesson content */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <MarkdownContent content={concept.content} />
      </div>

      {/* Code examples */}
      {concept.examples?.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">💻 Code Examples</h2>
          <div className="space-y-6">
            {concept.examples.map((ex, i) => (
              <div key={i}>
                <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono leading-relaxed">
                  {ex.code}
                </pre>
                {ex.explanation && (
                  <p className="text-sm text-gray-500 dark:text-gray-400 mt-2">{ex.explanation}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="flex flex-wrap items-center gap-4">
        {quiz && (
          <Link
            to={`/learn/${topic}/${concept._id}/quiz`}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
          >
            📝 Take Quiz ({quiz.questions.length} questions)
          </Link>
        )}
        {nextConcept && (
          <Link
            to={`/learn/${topic}/${nextConcept._id}`}
            className="px-6 py-3 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-700 dark:text-gray-200 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700"
          >
            Next: {nextConcept.title} →
          </Link>
        )}
      </div>
    </div>
  );
}
