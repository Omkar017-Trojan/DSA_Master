import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { conceptAPI } from '../services/conceptService';
import toast from 'react-hot-toast';

const TOPIC_META = {
  arrays: { icon: '📦', color: 'bg-blue-50 text-blue-600 border-blue-100' },
  strings: { icon: '🔤', color: 'bg-purple-50 text-purple-600 border-purple-100' },
  hashmaps: { icon: '🔑', color: 'bg-yellow-50 text-yellow-600 border-yellow-100' },
  'two-pointers': { icon: '🤞', color: 'bg-green-50 text-green-600 border-green-100' },
  'linked-lists': { icon: '🔗', color: 'bg-indigo-50 text-indigo-600 border-indigo-100' },
  'stacks-queues': { icon: '📚', color: 'bg-orange-50 text-orange-600 border-orange-100' },
  trees: { icon: '🌳', color: 'bg-emerald-50 text-emerald-600 border-emerald-100' },
  graphs: { icon: '🕸️', color: 'bg-cyan-50 text-cyan-600 border-cyan-100' },
  'dynamic-programming': { icon: '🧩', color: 'bg-pink-50 text-pink-600 border-pink-100' },
  greedy: { icon: '🦊', color: 'bg-amber-50 text-amber-600 border-amber-100' },
  backtracking: { icon: '🔙', color: 'bg-red-50 text-red-600 border-red-100' },
  'binary-search': { icon: '🔍', color: 'bg-teal-50 text-teal-600 border-teal-100' },
  sorting: { icon: '🔢', color: 'bg-violet-50 text-violet-600 border-violet-100' },
  math: { icon: '➗', color: 'bg-rose-50 text-rose-600 border-rose-100' },
  'bit-manipulation': { icon: '💻', color: 'bg-slate-50 text-slate-600 border-slate-100' },
  'sliding-window': { icon: '🪟', color: 'bg-sky-50 text-sky-600 border-sky-100' },
  heap: { icon: '🏔️', color: 'bg-lime-50 text-lime-600 border-lime-100' },
  trie: { icon: '🧬', color: 'bg-fuchsia-50 text-fuchsia-600 border-fuchsia-100' },
  design: { icon: '🏗️', color: 'bg-stone-50 text-stone-600 border-stone-100' },
  other: { icon: '🧠', color: 'bg-gray-50 text-gray-600 border-gray-100' }
};

const formatTopic = (t) =>
  t.split('-').map((w) => w.charAt(0).toUpperCase() + w.slice(1)).join(' ');

const difficultyBadge = {
  beginner: 'bg-green-100 text-green-700',
  intermediate: 'bg-yellow-100 text-yellow-700',
  advanced: 'bg-red-100 text-red-700'
};

export default function LearnPage() {
  const { topic } = useParams();
  const [topics, setTopics] = useState([]);
  const [concepts, setConcepts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [topic]);

  const load = async () => {
    setLoading(true);
    try {
      if (topic) {
        const res = await conceptAPI.getByTopic(topic);
        setConcepts(res.data.data || []);
      } else {
        const res = await conceptAPI.getAll();
        setTopics(res.data.data || []);
      }
    } catch (error) {
      toast.error('Failed to load learning content');
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 dark:border-gray-700 border-t-indigo-600 dark:border-t-indigo-400 rounded-full animate-spin" />
      </div>
    );
  }

  // ==================== TOPIC PAGE ====================
  if (topic) {
    const meta = TOPIC_META[topic] || TOPIC_META.other;
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <Link to="/learn" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
          ← All Topics
        </Link>

        <div className="flex items-center gap-4 mt-4 mb-6">
          <div className={`w-14 h-14 rounded-xl border flex items-center justify-center text-3xl ${meta.color} dark:bg-gray-800 dark:border-gray-700`}>
            {meta.icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{formatTopic(topic)}</h1>
            <p className="text-gray-500 dark:text-gray-400 text-sm">
              {concepts.length} concept{concepts.length !== 1 ? 's' : ''} · watch the video, read the lesson, take the quiz
            </p>
          </div>
        </div>

        {concepts.length === 0 ? (
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-12 text-center">
            <p className="text-gray-500 dark:text-gray-400">No concepts available for this topic yet.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {concepts.map((c, idx) => (
              <Link
                key={c._id}
                to={`/learn/${topic}/${c._id}`}
                className="block bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 hover:border-indigo-300 dark:hover:border-indigo-600 hover:shadow transition-all"
              >
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-full bg-indigo-100 dark:bg-indigo-900 text-indigo-600 dark:text-indigo-400 font-bold flex items-center justify-center flex-shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold hover:text-indigo-600 dark:hover:text-indigo-400 text-gray-900 dark:text-white">{c.title}</h3>
                    <div className="flex gap-2 mt-1.5">
                      <span className={`px-2 py-0.5 rounded text-xs font-medium capitalize ${difficultyBadge[c.difficulty]}`}>
                        {c.difficulty}
                      </span>
                      <span className="px-2 py-0.5 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300">
                        ⏱ {c.estimatedMinutes} min
                      </span>
                    </div>
                  </div>
                  <span className="text-gray-400">→</span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  // ==================== ALL TOPICS PAGE ====================
  const totalConcepts = topics.reduce((sum, t) => sum + t.totalConcepts, 0);

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">📚 Learn DSA</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Short lessons with curated videos and quizzes. {totalConcepts} concepts across {topics.length} topics.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {topics.map((t) => {
          const meta = TOPIC_META[t.topic] || TOPIC_META.other;
          return (
            <Link
              key={t.topic}
              to={`/learn/${t.topic}`}
              className={`bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-5 hover:shadow-md hover:-translate-y-0.5 transition-all ${meta.color} dark:bg-opacity-100`}>
              <div className="flex items-start justify-between">
                <div className="w-12 h-12 rounded-lg bg-white/70 dark:bg-gray-700 border border-white dark:border-gray-600 flex items-center justify-center text-2xl">
                  {meta.icon}
                </div>
                <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/80 dark:bg-gray-700 border border-white dark:border-gray-600">
                  {t.totalConcepts} concept{t.totalConcepts !== 1 ? 's' : ''}
                </span>
              </div>
              <h3 className="font-semibold mt-3 text-gray-900 dark:text-white">{formatTopic(t.topic)}</h3>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                {t.concepts.map((c) => c.title.split(' - ')[0]).join(' · ')}
              </p>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
