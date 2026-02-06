
import React from 'react';
import { User as UserIcon, Mail, Shield, BookOpen, Clock, Award, ChevronRight, Settings, ExternalLink, Heart } from 'lucide-react';
import { User, Course, Progress } from '../types';

interface ProfileProps {
  user: User;
  courses: Course[];
  allProgress: Progress[];
  onNavigate: (page: string) => void;
  t: (path: string) => string;
}

const Profile: React.FC<ProfileProps> = ({ user, courses, allProgress, onNavigate, t }) => {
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
    <div className="max-w-7xl mx-auto px-4 py-20 animate-in fade-in duration-700">
      <div className="grid lg:grid-cols-3 gap-12">
        {/* Left: Identity Card */}
        <div className="lg:col-span-1 space-y-8">
          <div className="bg-white border border-gray-100 rounded-[32px] shadow-sm overflow-hidden text-center p-8">
            <div className="relative inline-block mb-6">
              <div className="w-32 h-32 rounded-[32px] bg-emerald-50 flex items-center justify-center border-4 border-white shadow-xl mx-auto">
                <UserIcon className="w-12 h-12 text-emerald-600" />
              </div>
              <div className="absolute -bottom-2 -right-2 w-10 h-10 bg-white rounded-2xl shadow-lg flex items-center justify-center">
                 <Shield className="w-5 h-5 text-emerald-600" />
              </div>
            </div>
            
            <h2 className="text-2xl font-black text-slate-900 mb-1">{user.name}</h2>
            <p className="text-slate-400 text-sm font-medium mb-6">{user.email}</p>
            
            <div className={`inline-flex items-center px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${user.role === 'ADMIN' ? 'bg-indigo-50 text-indigo-700' : 'bg-emerald-50 text-emerald-700'}`}>
               {user.role} Status
            </div>

            <div className="mt-10 space-y-2">
               <button className="w-full py-4 text-sm font-bold text-slate-700 bg-slate-50 hover:bg-slate-100 rounded-2xl transition-all">
                  Account Settings
               </button>
               <button className="w-full py-4 text-sm font-bold text-red-600 hover:bg-red-50 rounded-2xl transition-all">
                  Logout
               </button>
            </div>
          </div>

          {/* Adomány / Support Card */}
          <div className="bg-gradient-to-br from-emerald-600 to-teal-700 rounded-[32px] p-8 text-white shadow-xl shadow-emerald-600/20">
             <Heart className="w-10 h-10 mb-6 text-emerald-200 fill-emerald-200/20" />
             <h3 className="text-xl font-bold mb-3">{t('common.support')}</h3>
             <p className="text-emerald-100 text-sm leading-relaxed mb-6">
                Help us keep MoroccoEdu free for everyone. Your support goes directly to creating more Moroccan accounting content.
             </p>
             <button className="w-full py-4 bg-white text-emerald-700 font-bold rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95">
                {t('common.donate')}
             </button>
          </div>
        </div>

        {/* Right: Progress & Stats */}
        <div className="lg:col-span-2 space-y-10">
           <div className="grid grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-[24px] border border-gray-100 text-center">
                 <p className="text-2xl font-black text-slate-900">{stats.enrolledCount}</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Courses</p>
              </div>
              <div className="bg-white p-6 rounded-[24px] border border-gray-100 text-center">
                 <p className="text-2xl font-black text-slate-900">{stats.totalLessons}</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Lessons</p>
              </div>
              <div className="bg-white p-6 rounded-[24px] border border-gray-100 text-center">
                 <p className="text-2xl font-black text-slate-900">{stats.completedCount}</p>
                 <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-1">Awards</p>
              </div>
           </div>

           <div className="bg-white border border-gray-100 rounded-[32px] p-8">
              <h3 className="text-xl font-extrabold text-slate-900 mb-8">Ongoing Learning</h3>
              <div className="space-y-6">
                 {enrolledCourses.map(course => {
                    const progress = userProgress.find(p => p.courseId === course.id);
                    const total = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
                    const completed = progress?.completedLessonIds.length || 0;
                    const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

                    return (
                      <div key={course.id} className="group p-5 rounded-2xl border border-slate-50 hover:border-emerald-100 hover:bg-emerald-50/20 transition-all flex items-center gap-6">
                         <img src={course.thumbnail} className="w-24 h-16 rounded-xl object-cover shadow-sm" />
                         <div className="flex-1">
                            <h4 className="font-bold text-slate-800 mb-2 line-clamp-1">{course.title}</h4>
                            <div className="flex items-center gap-4">
                               <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                                  <div 
                                     className="h-full bg-emerald-600 rounded-full transition-all duration-1000"
                                     style={{ width: `${percent}%` }}
                                  ></div>
                               </div>
                               <span className="text-[10px] font-bold text-slate-400">{percent}%</span>
                            </div>
                         </div>
                         <button 
                            onClick={() => onNavigate('dashboard')}
                            className="p-3 bg-white text-slate-300 hover:text-emerald-600 rounded-xl border border-gray-100 shadow-sm"
                         >
                            <ExternalLink className="w-4 h-4" />
                         </button>
                      </div>
                    );
                 })}
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
