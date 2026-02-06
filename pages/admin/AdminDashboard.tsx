
import React, { useState, useMemo } from 'react';
import { 
  LayoutDashboard, 
  Book, 
  Users, 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  EyeOff, 
  BarChart3, 
  Banknote,
  TrendingUp, 
  Activity, 
  ArrowUpRight
} from 'lucide-react';
import { Course, Category, User, UserRole, Progress, LanguageCode } from '../../types';

interface AdminDashboardProps {
  courses: Course[];
  categories: Category[];
  users: User[];
  allProgress: Progress[];
  onCourseEdit: (course: Course) => void;
  onCourseDelete: (id: string) => void;
  onCourseTogglePublish: (id: string) => void;
  onCreateCourse: () => void;
  t: (path: string) => string;
  lang: LanguageCode;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  courses, categories, users, allProgress, onCourseEdit, onCourseDelete, onCourseTogglePublish, onCreateCourse, t, lang 
}) => {
  const [activeTab, setActiveTab] = useState<'courses' | 'users' | 'analytics'>('courses');

  const stats = useMemo(() => {
    const totalStudents = users.filter(u => u.role === UserRole.STUDENT).length;
    const totalRevenue = courses.reduce((acc, c) => acc + (c.price || 0) * (c.studentsCount || 0), 0);
    
    return {
      totalCourses: courses.length,
      totalStudents,
      revenue: `${totalRevenue.toLocaleString()} DH`,
      activeNow: Math.floor(totalStudents * 0.15) + 1,
    };
  }, [courses, users]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-12">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{t('admin.title')}</h1>
          <p className="text-slate-500">{t('common.support')}</p>
        </div>
        <button 
          onClick={onCreateCourse}
          className="bg-emerald-600 text-white font-bold px-8 py-4 rounded-2xl flex items-center hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20 active:scale-95"
        >
          <Plus className="w-5 h-5 mr-2" /> {t('admin.newCourse')}
        </button>
      </div>

      {/* Overview Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
           <div className="bg-emerald-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Users className="w-6 h-6 text-emerald-600" />
           </div>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Total Students</p>
           <div className="flex items-center justify-between">
              <h3 className="text-2xl font-black text-slate-900">{stats.totalStudents}</h3>
              <span className="text-[10px] bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-md font-bold">+12%</span>
           </div>
        </div>
        <div className="bg-white p-6 rounded-3xl border border-gray-100 shadow-sm">
           <div className="bg-blue-50 w-12 h-12 rounded-2xl flex items-center justify-center mb-4">
              <Banknote className="w-6 h-6 text-blue-600" />
           </div>
           <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Est. Revenue</p>
           <h3 className="text-2xl font-black text-slate-900">{stats.revenue}</h3>
        </div>
        {/* Other stats... */}
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-10 bg-white px-4 rounded-t-3xl overflow-hidden">
        <button 
          onClick={() => setActiveTab('courses')}
          className={`px-8 py-5 font-bold text-sm transition-colors border-b-2 flex items-center ${activeTab === 'courses' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Book className="w-4 h-4 mr-2" /> {t('nav.courses')}
        </button>
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`px-8 py-5 font-bold text-sm transition-colors border-b-2 flex items-center ${activeTab === 'analytics' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <BarChart3 className="w-4 h-4 mr-2" /> Analytics
        </button>
      </div>

      {activeTab === 'courses' && (
        <div className="bg-white border border-gray-100 rounded-[32px] overflow-hidden shadow-sm animate-in fade-in slide-in-from-bottom-2 duration-500">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-gray-100">
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">Course</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('admin.price')}</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider">{t('admin.status')}</th>
                  <th className="px-8 py-5 text-xs font-bold text-slate-400 uppercase tracking-wider text-right">{t('admin.actions')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {courses.map(course => (
                  <tr key={course.id} className="group hover:bg-slate-50/50 transition-colors">
                    <td className="px-8 py-6">
                      <div className="flex items-center">
                        <img src={course.thumbnail} className="w-14 h-10 rounded-xl object-cover mr-4 shadow-sm" />
                        <div>
                          <p className="font-bold text-slate-900 group-hover:text-emerald-700 transition-colors">{course.title}</p>
                          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{course.instructor}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-8 py-6">
                      <span className="font-black text-slate-700">
                        {course.price ? `${course.price} ${course.currency}` : t('common.free')}
                      </span>
                    </td>
                    <td className="px-8 py-6">
                      {course.published ? (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-700 uppercase tracking-widest">
                          Active
                        </span>
                      ) : (
                        <span className="inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold bg-slate-100 text-slate-500 uppercase tracking-widest">
                          Draft
                        </span>
                      )}
                    </td>
                    <td className="px-8 py-6 text-right">
                      <div className="flex items-center justify-end space-x-3">
                        <button onClick={() => onCourseTogglePublish(course.id)} className="p-2 text-slate-300 hover:text-emerald-600 transition-colors">
                          {course.published ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                        <button onClick={() => onCourseEdit(course)} className="p-2 text-slate-300 hover:text-blue-600 transition-colors">
                          <Edit className="w-5 h-5" />
                        </button>
                        <button onClick={() => onCourseDelete(course.id)} className="p-2 text-slate-300 hover:text-red-600 transition-colors">
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
