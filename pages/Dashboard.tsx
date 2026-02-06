
import React from 'react';
import { Book, PlayCircle, Trophy, Clock, ChevronRight } from 'lucide-react';
import { Course, Progress, User } from '../types';

interface DashboardProps {
  user: User;
  courses: Course[];
  allProgress: Progress[];
  onCourseClick: (id: string) => void;
  onResumeLesson: (courseId: string) => void;
  // Added translation function prop
  t: (path: string) => string;
}

// Added t to the destructured props
const Dashboard: React.FC<DashboardProps> = ({ user, courses, allProgress, onCourseClick, onResumeLesson, t }) => {
  const enrolledProgress = allProgress.filter(p => p.userId === user.id);
  const enrolledCourses = courses.filter(c => enrolledProgress.some(p => p.courseId === c.id));
  
  const stats = {
    inProgress: enrolledProgress.length,
    completed: enrolledProgress.filter(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (!course) return false;
      const total = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
      return p.completedLessonIds.length === total;
    }).length,
    avgProgress: enrolledProgress.length > 0 
      ? Math.round(enrolledProgress.reduce((acc, p) => {
          const course = courses.find(c => c.id === p.courseId);
          if (!course) return acc;
          const total = course.sections.reduce((sAcc, s) => sAcc + s.lessons.length, 0);
          return acc + (p.completedLessonIds.length / total);
        }, 0) / enrolledProgress.length * 100)
      : 0
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Welcome back, {user.name}!</h1>
        <p className="text-slate-500">Pick up exactly where you left off.</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <div className="bg-emerald-100 p-4 rounded-xl mr-6">
            <Book className="w-8 h-8 text-emerald-600" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Courses Enrolled</p>
            <p className="text-2xl font-bold text-slate-900">{stats.inProgress}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <div className="bg-amber-100 p-4 rounded-xl mr-6">
            <Trophy className="w-8 h-8 text-amber-600" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Certificates Earned</p>
            <p className="text-2xl font-bold text-slate-900">{stats.completed}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm flex items-center">
          <div className="bg-blue-100 p-4 rounded-xl mr-6">
            <Clock className="w-8 h-8 text-blue-600" />
          </div>
          <div>
            <p className="text-slate-500 text-sm">Average Progress</p>
            <p className="text-2xl font-bold text-slate-900">{stats.avgProgress}%</p>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-12">
        {/* Course List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">{t('nav.dashboard')}</h2>
          {enrolledCourses.length > 0 ? (
            enrolledCourses.map(course => {
              const progress = enrolledProgress.find(p => p.courseId === course.id);
              const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
              const completedCount = progress?.completedLessonIds.length || 0;
              const percent = Math.round((completedCount / totalLessons) * 100);

              return (
                <div key={course.id} className="bg-white border border-slate-200 rounded-2xl p-6 flex flex-col sm:flex-row gap-6 hover:shadow-lg transition-shadow">
                  <img 
                    src={course.thumbnail} 
                    className="w-full sm:w-48 h-32 object-cover rounded-xl shadow-sm"
                    alt={course.title}
                  />
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-slate-900 mb-2">{course.title}</h3>
                    <p className="text-sm text-slate-500 italic mb-4">By {course.instructor}</p>
                    
                    <div className="mb-4">
                      <div className="flex justify-between text-xs font-bold mb-1">
                        <span className="text-slate-600">{percent}% {t('common.completed')}</span>
                        <span className="text-slate-400">{completedCount}/{totalLessons} Lessons</span>
                      </div>
                      <div className="w-full bg-slate-100 h-2 rounded-full">
                        <div 
                          className="bg-emerald-600 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${percent}%` }}
                        ></div>
                      </div>
                    </div>

                    <button 
                      onClick={() => onResumeLesson(course.id)}
                      className="bg-emerald-600 text-white px-6 py-2 rounded-lg text-sm font-bold hover:bg-emerald-700 transition-all flex items-center"
                    >
                      <PlayCircle className="w-4 h-4 mr-2" /> Resume Learning
                    </button>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl p-20 text-center">
              <Book className="w-16 h-16 text-slate-300 mx-auto mb-4" />
              <h3 className="text-xl font-bold text-slate-800">No courses yet</h3>
              <p className="text-slate-500 mb-6">Explore our catalog to find the best course for you.</p>
              <button 
                onClick={() => onCourseClick('catalog')} // This is hacky logic fix
                className="bg-emerald-600 text-white px-8 py-3 rounded-xl font-bold hover:shadow-lg transition-all"
              >
                Explore Courses
              </button>
            </div>
          )}
        </div>

        {/* Sidebar / Recommended */}
        <div className="space-y-8">
          <div className="bg-slate-900 text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-xl font-bold mb-4">Learning Tips</h3>
            <ul className="space-y-4">
              <li className="flex items-start">
                <div className="bg-white/10 p-1 rounded mt-1 mr-3">
                  <ChevronRight className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-sm text-slate-300">Set a daily learning goal of 30 minutes to stay consistent.</p>
              </li>
              <li className="flex items-start">
                <div className="bg-white/10 p-1 rounded mt-1 mr-3">
                  <ChevronRight className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-sm text-slate-300">Take notes in French as you'll likely need them for OFPPT exams.</p>
              </li>
              <li className="flex items-start">
                <div className="bg-white/10 p-1 rounded mt-1 mr-3">
                  <ChevronRight className="w-3 h-3 text-emerald-400" />
                </div>
                <p className="text-sm text-slate-300">Use the Q&A section to clear your doubts about TVA calculations.</p>
              </li>
            </ul>
          </div>
          
          <div className="border border-slate-200 rounded-2xl p-6 bg-white">
            <h3 className="font-bold text-slate-800 mb-4">Certification Path</h3>
            <div className="space-y-4">
              <div className="flex items-center">
                <div className="w-2 h-2 rounded-full bg-emerald-500 mr-4"></div>
                <span className="text-sm font-medium text-slate-700">Accounting Fundamentals</span>
              </div>
              <div className="flex items-center opacity-40">
                <div className="w-2 h-2 rounded-full bg-slate-400 mr-4"></div>
                <span className="text-sm font-medium text-slate-700">Advanced Finance</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
