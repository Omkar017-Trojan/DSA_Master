import { useState, useEffect } from 'react';
import { notesAPI } from '../services/noteService';
import toast from 'react-hot-toast';

export default function NotesSection({ problemId }) {
  const [note, setNote] = useState(null);
  const [content, setContent] = useState('');
  const [editing, setEditing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNote();
  }, [problemId]);

  const loadNote = async () => {
    try {
      const res = await notesAPI.getByProblem(problemId);
      setNote(res.data.data);
      if (res.data.data) setContent(res.data.data.content);
    } catch (error) {
      console.error('Failed to load note');
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!content.trim()) {
      toast.error('Note cannot be empty');
      return;
    }
    try {
      setSaving(true);
      const res = await notesAPI.save(problemId, content.trim());
      setNote(res.data.data);
      setEditing(false);
      toast.success('Note saved!');
    } catch (error) {
      toast.error('Failed to save note');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async () => {
    if (!note) return;
    try {
      await notesAPI.delete(note._id);
      setNote(null);
      setContent('');
      setEditing(false);
      toast.success('Note deleted');
    } catch (error) {
      toast.error('Failed to delete note');
    }
  };

  if (loading) {
    return (
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
        <div className="h-20 bg-gray-100 dark:bg-gray-700 rounded animate-pulse" />
      </div>
    );
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-100 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-white">📝 My Notes</h2>
        <div className="flex gap-2">
          {!editing && (
            <button
              onClick={() => setEditing(true)}
              className="px-3 py-1 text-sm bg-indigo-50 dark:bg-indigo-900/30 text-indigo-600 dark:text-indigo-400 rounded-lg hover:bg-indigo-100 dark:hover:bg-indigo-900/50"
            >
              {note ? 'Edit' : '+ Add Note'}
            </button>
          )}
          {note && !editing && (
            <button
              onClick={handleDelete}
              className="px-3 py-1 text-sm bg-red-50 dark:bg-red-900/30 text-red-600 dark:text-red-400 rounded-lg hover:bg-red-100 dark:hover:bg-red-900/50"
            >
              Delete
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <div>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your notes, insights, or approach here..."
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg h-32 resize-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            autoFocus
          />
          <div className="flex gap-2 mt-2">
            <button
              onClick={handleSave}
              disabled={saving}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 disabled:opacity-50"
            >
              {saving ? 'Saving...' : 'Save Note'}
            </button>
            <button
              onClick={() => {
                setEditing(false);
                setContent(note?.content || '');
              }}
              className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg text-sm hover:bg-gray-50 dark:hover:bg-gray-700"
            >
              Cancel
            </button>
          </div>
        </div>
      ) : note ? (
        <div>
          <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap text-sm">{note.content}</p>
          <p className="text-xs text-gray-400 dark:text-gray-500 mt-3">
            Last updated: {new Date(note.updatedAt).toLocaleDateString()}
          </p>
        </div>
      ) : (
        <p className="text-gray-400 dark:text-gray-500 text-sm">No notes yet. Click "Add Note" to get started.</p>
      )}
    </div>
  );
}
