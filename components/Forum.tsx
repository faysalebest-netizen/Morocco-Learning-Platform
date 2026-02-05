
import React, { useState, useEffect } from 'react';
import { MessageSquare, Send, ChevronLeft, User as UserIcon, Clock, AlertCircle } from 'lucide-react';
import { db } from '../services/db';
import { ForumThread, ForumComment, User, UserRole } from '../types';

interface ForumProps {
  courseId: string;
  user: User | null;
  onNavigateLogin: () => void;
}

const Forum: React.FC<ForumProps> = ({ courseId, user, onNavigateLogin }) => {
  const [threads, setThreads] = useState<ForumThread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [comments, setComments] = useState<ForumComment[]>([]);
  const [isCreatingThread, setIsCreatingThread] = useState(false);
  
  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newContent, setNewContent] = useState('');
  const [newComment, setNewComment] = useState('');

  useEffect(() => {
    setThreads(db.getThreadsByCourse(courseId));
  }, [courseId]);

  useEffect(() => {
    if (activeThreadId) {
      setComments(db.getCommentsByThread(activeThreadId));
    }
  }, [activeThreadId]);

  const handleCreateThread = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return onNavigateLogin();
    if (!newTitle || !newContent) return;

    const thread: ForumThread = {
      id: `t-${Date.now()}`,
      courseId,
      userId: user.id,
      userName: user.name,
      title: newTitle,
      content: newContent,
      createdAt: Date.now()
    };

    db.createThread(thread);
    setThreads(db.getThreadsByCourse(courseId));
    setNewTitle('');
    setNewContent('');
    setIsCreatingThread(false);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) return onNavigateLogin();
    if (!newComment || !activeThreadId) return;

    const comment: ForumComment = {
      id: `c-${Date.now()}`,
      threadId: activeThreadId,
      userId: user.id,
      userName: user.name,
      userRole: user.role,
      content: newComment,
      createdAt: Date.now()
    };

    db.createComment(comment);
    setComments(db.getCommentsByThread(activeThreadId));
    setNewComment('');
  };

  const activeThread = threads.find(t => t.id === activeThreadId);

  const formatTime = (ts: number) => {
    const diff = Date.now() - ts;
    const mins = Math.floor(diff / 60000);
    const hours = Math.floor(mins / 60);
    const days = Math.floor(hours / 24);

    if (mins < 60) return `Just now`;
    if (hours < 24) return `${hours}h ago`;
    return `${days}d ago`;
  };

  if (activeThreadId && activeThread) {
    return (
      <div className="animate-in slide-in-from-right duration-300">
        <button 
          onClick={() => setActiveThreadId(null)}
          className="flex items-center text-emerald-600 font-bold mb-6 hover:translate-x-[-4px] transition-transform"
        >
          <ChevronLeft className="w-5 h-5 mr-1" /> Back to all questions
        </button>

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm mb-8">
          <div className="p-6 border-b border-slate-50">
            <div className="flex items-center space-x-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-slate-100 flex items-center justify-center">
                <UserIcon className="w-5 h-5 text-slate-400" />
              </div>
              <div>
                <p className="font-bold text-slate-900">{activeThread.userName}</p>
                <div className="flex items-center text-[10px] text-slate-400 uppercase tracking-widest">
                  <Clock className="w-3 h-3 mr-1" /> {formatTime(activeThread.createdAt)}
                </div>
              </div>
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-3">{activeThread.title}</h3>
            <p className="text-slate-600 leading-relaxed">{activeThread.content}</p>
          </div>

          <div className="bg-slate-50 p-6 space-y-6">
            <h4 className="font-bold text-sm text-slate-500 uppercase tracking-widest">Responses ({comments.length})</h4>
            {comments.map(comment => (
              <div key={comment.id} className="flex space-x-4">
                <div className="w-8 h-8 rounded-full bg-emerald-100 flex-shrink-0 flex items-center justify-center">
                  <UserIcon className="w-4 h-4 text-emerald-600" />
                </div>
                <div className="flex-1 bg-white p-4 rounded-xl shadow-sm border border-slate-100">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      <span className="font-bold text-sm text-slate-900">{comment.userName}</span>
                      {comment.userRole === UserRole.ADMIN && (
                        <span className="bg-emerald-600 text-white text-[8px] font-bold px-1.5 py-0.5 rounded uppercase">Instructor</span>
                      )}
                    </div>
                    <span className="text-[10px] text-slate-400">{formatTime(comment.createdAt)}</span>
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">{comment.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {user ? (
          <form onSubmit={handlePostComment} className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <label className="block text-sm font-bold text-slate-800 mb-4">Post a reply</label>
            <textarea 
              className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all text-sm"
              rows={3}
              placeholder="What are your thoughts?"
              value={newComment}
              onChange={(e) => setNewComment(e.target.value)}
            />
            <div className="mt-4 flex justify-end">
              <button 
                type="submit"
                className="bg-emerald-600 text-white font-bold px-6 py-2 rounded-lg text-sm flex items-center hover:bg-emerald-700 transition-colors"
              >
                <Send className="w-4 h-4 mr-2" /> Reply
              </button>
            </div>
          </form>
        ) : (
          <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-8 text-center">
            <AlertCircle className="w-10 h-10 text-emerald-600 mx-auto mb-4" />
            <p className="text-emerald-800 font-bold mb-4">Sign in to join the discussion</p>
            <button 
              onClick={onNavigateLogin}
              className="bg-emerald-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-emerald-700 transition-colors"
            >
              Log In
            </button>
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 mb-1">Course Forum</h2>
          <p className="text-slate-500 text-sm">Ask questions and learn from the community.</p>
        </div>
        {!isCreatingThread && (
          <button 
            onClick={() => user ? setIsCreatingThread(true) : onNavigateLogin()}
            className="bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl flex items-center hover:bg-emerald-700 transition-all shadow-md"
          >
            <MessageSquare className="w-4 h-4 mr-2" /> Ask a Question
          </button>
        )}
      </div>

      {isCreatingThread && (
        <div className="bg-white border border-slate-200 rounded-2xl p-8 shadow-lg mb-8 animate-in slide-in-from-top duration-300">
          <h3 className="text-lg font-bold text-slate-900 mb-6">Create New Topic</h3>
          <form onSubmit={handleCreateThread} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Subject</label>
              <input 
                type="text" 
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                placeholder="e.g. Help with Chapter 2 exercises"
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-500 uppercase tracking-widest mb-2">Details</label>
              <textarea 
                className="w-full p-4 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                rows={4}
                placeholder="Explain what you need help with..."
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
              />
            </div>
            <div className="flex justify-end space-x-3 pt-4">
              <button 
                type="button"
                onClick={() => setIsCreatingThread(false)}
                className="px-6 py-2 text-slate-500 font-bold hover:text-slate-800"
              >
                Cancel
              </button>
              <button 
                type="submit"
                className="bg-emerald-600 text-white font-bold px-8 py-2 rounded-xl hover:bg-emerald-700 transition-all"
              >
                Post Topic
              </button>
            </div>
          </form>
        </div>
      )}

      <div className="space-y-4">
        {threads.length > 0 ? (
          threads.map(thread => (
            <div 
              key={thread.id}
              onClick={() => setActiveThreadId(thread.id)}
              className="bg-white border border-slate-200 p-6 rounded-2xl hover:border-emerald-500 hover:shadow-md transition-all cursor-pointer group"
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-slate-800 group-hover:text-emerald-700 transition-colors mb-2">{thread.title}</h3>
                  <p className="text-slate-500 text-sm line-clamp-1 mb-4">{thread.content}</p>
                  <div className="flex items-center space-x-4">
                    <div className="flex items-center text-xs text-slate-400">
                      <div className="w-5 h-5 rounded-full bg-slate-100 flex items-center justify-center mr-2">
                        <UserIcon className="w-3 h-3" />
                      </div>
                      <span>{thread.userName}</span>
                    </div>
                    <div className="flex items-center text-xs text-slate-400">
                      <Clock className="w-3.5 h-3.5 mr-1" />
                      <span>{formatTime(thread.createdAt)}</span>
                    </div>
                  </div>
                </div>
                <div className="bg-slate-50 px-4 py-2 rounded-xl text-center flex flex-col items-center justify-center min-w-[70px]">
                  <MessageSquare className="w-4 h-4 text-emerald-600 mb-1" />
                  <span className="text-xs font-bold text-slate-700">{db.getCommentsByThread(thread.id).length}</span>
                </div>
              </div>
            </div>
          ))
        ) : (
          <div className="text-center py-20 bg-slate-50 rounded-3xl border-2 border-dashed border-slate-200">
            <MessageSquare className="w-12 h-12 text-slate-300 mx-auto mb-4" />
            <h3 className="text-xl font-bold text-slate-800">No discussions yet</h3>
            <p className="text-slate-500">Be the first to ask a question!</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Forum;
