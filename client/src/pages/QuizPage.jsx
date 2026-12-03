import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { conceptAPI } from '../services/conceptService';
import toast from 'react-hot-toast';

export default function QuizPage() {
  const { topic, conceptId } = useParams();
  const [concept, setConcept] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [answers, setAnswers] = useState([]);
  const [current, setCurrent] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    load();
  }, [conceptId]);

  const load = async () => {
    try {
      const res = await conceptAPI.getById(conceptId);
      const { concept: c, quiz } = res.data.data;
      setConcept(c);
      if (quiz?.questions?.length) {
        setQuestions(quiz.questions);
        setAnswers(new Array(quiz.questions.length).fill(''));
      }
    } catch (error) {
      toast.error('Failed to load quiz');
    } finally {
      setLoading(false);
    }
  };

  const setAnswer = (index, value) => {
    setAnswers((prev) => {
      const next = [...prev];
      next[index] = value;
      return next;
    });
  };

  const handleSubmit = async () => {
    // Require all answered
    const unanswered = answers.filter((a) => !a.trim()).length;
    if (unanswered > 0) {
      toast.error(`Answer all questions first (${unanswered} remaining)`);
      return;
    }

    try {
      setSubmitting(true);
      const res = await conceptAPI.submitQuiz(conceptId, answers);
      setResult(res.data.data);

      if (res.data.data.leveledUp) {
        toast(`🎉 Level Up! You're now Level ${res.data.data.newLevel}!`, {
          duration: 5000,
          icon: '🚀'
        });
      } else {
        toast.success(`+${res.data.data.xpEarned} XP!`);
      }
    } catch (error) {
      toast.error('Failed to submit quiz');
    } finally {
      setSubmitting(false);
    }
  };

  const handleRetake = () => {
    setAnswers(new Array(questions.length).fill(''));
    setCurrent(0);
    setResult(null);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <div className="w-8 h-8 border-4 border-gray-200 border-t-indigo-600 rounded-full animate-spin" />
      </div>
    );
  }

  if (!questions.length) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 text-center">
        <p className="text-gray-500 mb-4">No quiz available for this concept.</p>
        <Link to={`/learn/${topic}/${conceptId}`} className="text-indigo-600 hover:underline">
          ← Back to lesson
        </Link>
      </div>
    );
  }

  // ==================== RESULTS VIEW ====================
  if (result) {
    const percentage = result.score;
    const passed = percentage >= 70;

    return (
      <div className="max-w-3xl mx-auto px-4 py-8">
        {/* Score card */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-8 text-center mb-6">
          <div
            className={`w-24 h-24 rounded-full mx-auto flex items-center justify-center text-3xl font-bold mb-4 ${
              passed ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'
            }`}
          >
            {percentage}%
          </div>
          <h1 className="text-2xl font-bold mb-1">
            {percentage === 100 ? '🏆 Perfect Score!' : passed ? '✅ Great Job!' : '📚 Keep Practicing!'}
          </h1>
          <p className="text-gray-500">
            You got <strong>{result.correct}</strong> out of <strong>{result.total}</strong> correct
          </p>
          <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 bg-indigo-50 text-indigo-700 rounded-lg font-medium">
            ⭐ +{result.xpEarned} XP
          </div>
          {result.leveledUp && (
            <p className="mt-3 text-green-600 font-medium">🚀 Leveled up to Level {result.newLevel}!</p>
          )}
        </div>

        {/* Question review */}
        <div className="space-y-4 mb-6">
          <h2 className="text-lg font-semibold">Question Review</h2>
          {questions.map((q, i) => {
            const r = result.results[i];
            const userAnswer = answers[i];
            return (
              <div
                key={i}
                className={`bg-white rounded-xl shadow-sm border p-5 ${
                  r.correct ? 'border-green-200' : 'border-red-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <p className="font-medium flex-1">
                    <span className="text-gray-400 mr-2">Q{i + 1}.</span>
                    {q.question}
                  </p>
                  <span className={`text-lg flex-shrink-0 ${r.correct ? 'text-green-500' : 'text-red-500'}`}>
                    {r.correct ? '✓' : '✗'}
                  </span>
                </div>

                {q.codeSnippet && (
                  <pre className="bg-gray-900 text-gray-100 rounded-lg p-3 overflow-x-auto text-sm font-mono mb-3">
                    {q.codeSnippet}
                  </pre>
                )}

                <div className="text-sm space-y-1">
                  {!r.correct && (
                    <p className="text-red-600">
                      Your answer: <span className="font-mono">{userAnswer || '(blank)'}</span>
                    </p>
                  )}
                  <p className="text-green-600">
                    Correct answer: <span className="font-mono font-medium">{r.correctAnswer}</span>
                  </p>
                  <p className="text-gray-500 mt-2">💡 {r.explanation}</p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Actions */}
        <div className="flex flex-wrap gap-4">
          <button
            onClick={handleRetake}
            className="px-6 py-3 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
          >
            🔄 Retake Quiz
          </button>
          <Link
            to={`/learn/${topic}/${conceptId}`}
            className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
          >
            ← Back to Lesson
          </Link>
          <Link
            to="/learn"
            className="px-6 py-3 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50"
          >
            📚 All Topics
          </Link>
        </div>
      </div>
    );
  }

  // ==================== QUIZ VIEW ====================
  const q = questions[current];
  const isLast = current === questions.length - 1;
  const answeredCount = answers.filter((a) => a.trim()).length;

  return (
    <div className="max-w-3xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link to={`/learn/${topic}/${conceptId}`} className="text-gray-500 hover:text-gray-700">
          ← Back to lesson
        </Link>
        <span className="text-sm text-gray-500">
          {answeredCount}/{questions.length} answered
        </span>
      </div>

      <div className="mb-6">
        <h1 className="text-2xl font-bold">📝 {concept?.title} Quiz</h1>
        <div className="w-full bg-gray-200 rounded-full h-2 mt-4">
          <div
            className="bg-indigo-600 h-2 rounded-full transition-all"
            style={{ width: `${((current + 1) / questions.length) * 100}%` }}
          />
        </div>
      </div>

      {/* Question card */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 mb-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-xs font-medium px-2 py-1 rounded bg-indigo-50 text-indigo-600">
            Question {current + 1} of {questions.length}
          </span>
          <span
            className={`text-xs font-medium px-2 py-1 rounded ${
              q.type === 'mcq' ? 'bg-purple-50 text-purple-600' : 'bg-orange-50 text-orange-600'
            }`}
          >
            {q.type === 'mcq' ? 'Multiple Choice' : 'Write the Output'}
          </span>
        </div>

        <p className="font-medium text-gray-900 mb-4">{q.question}</p>

        {q.codeSnippet && (
          <pre className="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm font-mono leading-relaxed mb-4">
            {q.codeSnippet}
          </pre>
        )}

        {/* MCQ options */}
        {q.type === 'mcq' && (
          <div className="space-y-2">
            {q.options?.map((opt, i) => (
              <label
                key={i}
                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition-colors ${
                  answers[current] === opt
                    ? 'border-indigo-500 bg-indigo-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <input
                  type="radio"
                  name={`q${current}`}
                  checked={answers[current] === opt}
                  onChange={() => setAnswer(current, opt)}
                  className="accent-indigo-600"
                />
                <span className="text-sm text-gray-700">{opt}</span>
              </label>
            ))}
          </div>
        )}

        {/* Write output input */}
        {q.type === 'write_output' && (
          <div>
            <input
              type="text"
              value={answers[current]}
              onChange={(e) => setAnswer(current, e.target.value)}
              placeholder="Type your answer..."
              className="w-full px-4 py-3 border border-gray-200 rounded-lg font-mono text-sm focus:outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />
            <p className="text-xs text-gray-400 mt-2">
              Tip: match the expected format exactly (e.g. <code className="font-mono">[1, 2, 3]</code>, <code className="font-mono">O(n)</code>, <code className="font-mono">true</code>)
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrent((c) => Math.max(0, c - 1))}
          disabled={current === 0}
          className="px-5 py-2.5 bg-white border border-gray-200 text-gray-700 rounded-lg font-medium hover:bg-gray-50 disabled:opacity-40 disabled:cursor-not-allowed"
        >
          ← Previous
        </button>

        {isLast ? (
          <button
            onClick={handleSubmit}
            disabled={submitting}
            className="px-6 py-2.5 bg-green-600 text-white rounded-lg font-medium hover:bg-green-700 disabled:opacity-50"
          >
            {submitting ? 'Submitting...' : '✅ Submit Quiz'}
          </button>
        ) : (
          <button
            onClick={() => setCurrent((c) => Math.min(questions.length - 1, c + 1))}
            className="px-5 py-2.5 bg-indigo-600 text-white rounded-lg font-medium hover:bg-indigo-700"
          >
            Next →
          </button>
        )}
      </div>

      {/* Question dots */}
      <div className="flex gap-1.5 mt-6 justify-center">
        {questions.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-8 h-8 rounded-full text-xs font-medium transition-colors ${
              i === current
                ? 'bg-indigo-600 text-white'
                : answers[i].trim()
                ? 'bg-green-100 text-green-700'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {i + 1}
          </button>
        ))}
      </div>
    </div>
  );
}
