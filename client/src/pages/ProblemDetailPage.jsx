import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { problemAPI } from '../services/problemService';
import { progressAPI } from '../services/progressService';
import NotesSection from '../components/NotesSection';
import CodeEditor from '../components/CodeEditor';
import toast from 'react-hot-toast';

export default function ProblemDetailPage() {
  const { slug } = useParams();
  const [problem, setProblem] = useState(null);
  const [progress, setProgress] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const [showEditor, setShowEditor] = useState(false);

  useEffect(() => {
    loadProblem();
  }, [slug]);

  const loadProblem = async () => {
    try {
      const problemRes = await problemAPI.getBySlug(slug);
      setProblem(problemRes.data.data);

      const progressRes = await progressAPI.getAll();
      const problemProgress = progressRes.data.data.progress.find(
        (p) => p.problem?._id === problemRes.data.data._id
      );
      setProgress(problemProgress);
    } catch (error) {
      toast.error('Failed to load problem');
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (status) => {
    try {
      setUpdating(true);
      const response = await progressAPI.update(problem._id, { status });
      setProgress(response.data.data);

      if (response.data.xpEarned) {
        toast.success(`+${response.data.xpEarned} XP!`);
      } else {
        toast.success(`Marked as ${status}`);
      }

      // Show badge notifications
      if (response.data.newBadges?.length > 0) {
        response.data.newBadges.forEach(badge => {
          toast(
            (t) => (
              <div className="flex items-center gap-2">
                <span className="text-2xl">{badge.icon}</span>
                <div>
                  <p className="font-bold text-sm">Badge Earned: {badge.name}</p>
                  <p className="text-xs text-gray-500">+{badge.xpBonus} XP</p>
                </div>
              </div>
            ),
            { duration: 5000, icon: '🏅' }
          );
        });
      }
    } catch (error) {
      toast.error('Failed to update');
    } finally {
      setUpdating(false);
    }
  };

  // Mock code execution - in production, connect to a backend judge
  const runCode = async (code, language) => {
    // Simulate code execution
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    return {
      success: true,
      output: 'Test executed successfully!\n// All test cases passed',
      time: '0.5ms',
      memory: '12.4MB'
    };
  };

  const handleSubmitCode = async (code) => {
    const response = await runCode(code, 'python');
    if (response.success) {
      toast.success('Code submitted! Marking as solved...');
      await updateStatus('solved');
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 dark:border-gray-700 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!problem) {
    return <div className="p-8 text-center text-gray-700 dark:text-gray-300">Problem not found</div>;
  }

  const difficultyColors = {
    easy: 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400',
    medium: 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-400',
    hard: 'bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400'
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link to="/problems" className="text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-200">
          ← Back to Problems
        </Link>
        {progress?.status && (
          <span className="px-3 py-1 rounded-full text-sm font-medium bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400">
            {progress.status === 'solved' ? '✅ Solved' : progress.status}
          </span>
        )}
      </div>

      {/* Title & Meta */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{problem.title}</h1>
        <div className="flex gap-2">
          <span className={`px-2 py-1 rounded text-xs font-medium capitalize ${difficultyColors[problem.difficulty]}`}>
            {problem.difficulty}
          </span>
          <span className="px-2 py-1 rounded text-xs font-medium bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 capitalize">
            {problem.topic.replace(/-/g, ' ')}
          </span>
        </div>
      </div>

      {/* Description */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Description</h2>
        <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{problem.description}</p>
      </div>

      {/* Test Cases */}
      {problem.testCases?.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
          <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Examples</h2>
          <div className="space-y-4">
            {problem.testCases.map((tc, i) => (
              <div key={i} className="bg-gray-50 dark:bg-gray-700/50 text-gray-800 dark:text-gray-200 rounded-lg p-4 font-mono text-sm">
                <p><span className="text-gray-500 dark:text-gray-400">Input: </span>{tc.input}</p>
                <p><span className="text-gray-500 dark:text-gray-400">Output: </span>{tc.output}</p>
                {tc.explanation && (
                  <p className="text-gray-500 dark:text-gray-400 mt-1 text-xs">Explanation: {tc.explanation}</p>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Toggle Code Editor */}
      <div className="mb-4">
        <button
          onClick={() => setShowEditor(!showEditor)}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700 text-sm"
        >
          {showEditor ? 'Hide Code Editor' : '💻 Try Coding Solution'}
        </button>
      </div>

      {/* Code Editor (Conditional) */}
      {showEditor && (
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
          <CodeEditor
            problemTitle={problem.title}
            language="python"
            readOnly={false}
            testCases={problem.testCases}
            onRunCode={runCode}
            onSubmit={handleSubmitCode}
          />
        </div>
      )}

      {/* Actions */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6 mb-6">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Actions</h2>
        <div className="flex flex-wrap gap-4">
          <button
            onClick={() => updateStatus('attempted')}
            disabled={updating}
            className="px-6 py-2 bg-yellow-500 text-white rounded-lg font-medium hover:bg-yellow-600 disabled:opacity-50"
          >
            Mark as Attempted
          </button>
          <button
            onClick={() => updateStatus('solved')}
            disabled={updating}
            className="px-6 py-2 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 disabled:opacity-50"
          >
            Mark as Solved
          </button>
          {problem.leetcodeUrl && (
            <a
              href={problem.leetcodeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-2 bg-indigo-500 text-white rounded-lg font-medium hover:bg-indigo-600"
            >
              Open on LeetCode →
            </a>
          )}
        </div>
      </div>

      {/* Notes */}
      <NotesSection problemId={problem._id} />
    </div>
  );
}