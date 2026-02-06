
import React from 'react';
import { User as UserIcon, Mail, Shield, BookOpen, Clock, Award, ChevronRight, Settings, ExternalLink } from 'lucide-react';
import { User, Course, Progress } from '../types';

interface ProfileProps {
  user: User;
  courses: Course[];
  allProgress: Progress[];
  onNavigate: (page: string) => void;
}

const Profile: React.FC<ProfileProps> = ({ user, courses, allProgress, onNavigate }) => {
  const userProgress = allProgress.filter(p => p.userId === user.id);
  const enrolledCourses = courses.filter(c => userProgress.some(p => p.courseId === c.id));
  
  const stats = {
    enrolledCount: enrolledCourses.length,
    completedCount: userProgress.filter(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (!course) return false;
      const total = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
      return p.completedLessonIds.length >= total && total > 0;
    }).length,
    totalLessons: userProgress.reduce((acc, p) => acc + p.completedLessonIds.length, 0)
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* Left Column: User Card & Navigation */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="h-24 bg-gradient-to-r from-emerald-600 to-teal-700"></div>
            <div className="px-6 pb-8 text-center -mt-12">
              <div className="relative inline-block">
                <div className="h-24 w-24 rounded-2xl bg-white p-1 shadow-lg mx-auto">
                  <div className="h-full w-full rounded-xl bg-emerald-100 flex items-center justify-center border border-emerald-200">
                    <UserIcon className="h-12 w-12 text-emerald-700" />
                  </div>
                </div>
                <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-emerald-500 rounded-lg border-2 border-white flex items-center justify-center">
                  <div className="h-2 w-2 bg-white rounded-full animate-pulse"></div>
                </div>
              </div>
              
              <h2 className="mt-4 text-xl font-bold text-slate-900">{user.name}</h2>
              <div className="flex items-center justify-center text-slate-500 text-sm mt-1">
                <Mail className="w-3.5 h-3.5 mr-1.5" />
                {user.email}
              </div>
              
              <div className="mt-6 pt-6 border-t border-gray-100">
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                  <Shield className="w-3 h-3 mr-1.5" />
                  {user.role} Account
                </span>
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="p-2">
              <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-emerald-600 bg-emerald-50 rounded-xl">
                <UserIcon className="w-4 h-4 mr-3" />
                Account Overview
              </button>
              <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                <Settings className="w-4 h-4 mr-3" />
                Account Settings
              </button>
              <button className="w-full flex items-center px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-50 rounded-xl transition-colors">
                <Award className="w-4 h-4 mr-3" />
                Certificates
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Stats & Progress */}
        <div className="lg:col-span-2 space-y-8">
          {/* Quick Stats Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="bg-blue-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <BookOpen className="w-5 h-5 text-blue-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stats.enrolledCount}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Courses Enrolled</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="bg-emerald-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Award className="w-5 h-5 text-emerald-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stats.completedCount}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Courses Completed</p>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-sm">
              <div className="bg-amber-50 w-10 h-10 rounded-xl flex items-center justify-center mb-4">
                <Clock className="w-5 h-5 text-amber-600" />
              </div>
              <p className="text-2xl font-bold text-slate-900">{stats.totalLessons}</p>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Lessons Done</p>
            </div>
          </div>

          {/* Detailed Progress Section */}
          <div className="bg-white border border-gray-200 rounded-2xl shadow-sm overflow-hidden">
            <div className="px-8 py-6 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-slate-900">Active Learning</h3>
              <button 
                onClick={() => onNavigate('dashboard')}
                className="text-emerald-600 text-xs font-bold flex items-center hover:underline"
              >
                Go to Dashboard <ChevronRight className="w-3 h-3 ml-1" />
              </button>
            </div>
            
            <div className="p-8">
              {enrolledCourses.length > 0 ? (
                <div className="space-y-6">
                  {enrolledCourses.map(course => {
                    const progress = userProgress.find(p => p.courseId === course.id);
                    const total = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
                    const completed = progress?.completedLessonIds.length || 0;
                    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;
                    
                    return (
                      <div key={course.id} className="group border border-slate-100 rounded-xl p-4 hover:border-emerald-200 hover:bg-emerald-50/20 transition-all">
                        <div className="flex flex-col sm:flex-row items-center gap-6">
                          <img src={course.thumbnail} className="w-24 h-16 rounded-lg object-cover shadow-sm" alt={course.title} />
                          <div className="flex-1 text-center sm:text-left">
                            <h4 className="font-bold text-slate-800 line-clamp-1">{course.title}</h4>
                            <p className="text-xs text-slate-400 mt-1">Last activity: {progress ? new Date(progress.updatedAt).toLocaleDateString() : 'Never'}</p>
                          </div>
                          <div className="w-full sm:w-48">
                            <div className="flex justify-between items-center mb-1.5">
                              <span className="text-[10px] font-bold text-slate-500 uppercase">{percent}% Done</span>
                              <span className="text-[10px] font-bold text-slate-500 uppercase">{completed}/{total}</span>
                            </div>
                            <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                              <div 
                                className="h-full bg-emerald-500 rounded-full transition-all duration-1000 ease-out"
                                style={{ width: `${percent}%` }}
                              ></div>
                            </div>
                          </div>
                          <button 
                            onClick={() => onNavigate('dashboard')}
                            className="p-2 text-slate-300 group-hover:text-emerald-600 transition-colors"
                          >
                            <ExternalLink className="w-5 h-5" />
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="text-center py-12">
                  <BookOpen className="w-12 h-12 text-slate-200 mx-auto mb-4" />
                  <p className="text-slate-500 font-medium">No courses enrolled yet.</p>
                  <button 
                    onClick={() => onNavigate('catalog')}
                    className="mt-4 bg-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-md"
                  >
                    Start Learning
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
