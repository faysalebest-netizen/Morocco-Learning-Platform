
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
  ChevronRight, 
  TrendingUp, 
  PieChart, 
  Activity, 
  Target,
  ArrowUpRight,
  Filter
} from 'lucide-react';
import { Course, Category, User, UserRole, Progress } from '../../types';

interface AdminDashboardProps {
  courses: Course[];
  categories: Category[];
  users: User[];
  allProgress: Progress[];
  onCourseEdit: (course: Course) => void;
  onCourseDelete: (id: string) => void;
  onCourseTogglePublish: (id: string) => void;
  onCreateCourse: () => void;
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ 
  courses, categories, users, allProgress, onCourseEdit, onCourseDelete, onCourseTogglePublish, onCreateCourse 
}) => {
  const [activeTab, setActiveTab] = useState<'courses' | 'users' | 'analytics'>('courses');
  const [trendFilter, setTrendFilter] = useState<'daily' | 'weekly'>('daily');

  // --- Statistics Calculations ---
  
  const stats = useMemo(() => {
    const totalStudents = users.filter(u => u.role === UserRole.STUDENT).length;
    
    // Calculate global average progress
    let totalProgressSum = 0;
    allProgress.forEach(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (course) {
        const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
        if (totalLessons > 0) {
          totalProgressSum += (p.completedLessonIds.length / totalLessons);
        }
      }
    });
    
    const avgProgress = allProgress.length > 0 
      ? Math.round((totalProgressSum / allProgress.length) * 100) 
      : 0;

    return {
      totalCourses: courses.length,
      totalStudents,
      avgCompletion: `${avgProgress}%`,
      activeNow: Math.floor(totalStudents * 0.15) + 1,
      totalLessons: courses.reduce((acc, c) => acc + c.sections.reduce((sAcc, s) => sAcc + s.lessons.length, 0), 0)
    };
  }, [courses, users, allProgress]);

  // --- Analytics Data Processing ---

  const analyticsData = useMemo(() => {
    // 1. Progress Distribution
    const distribution: Record<string, number> = { 
      'Low (0-20%)': 0, 
      'Moderate (21-50%)': 0, 
      'Advanced (51-80%)': 0, 
      'Completed (81-100%)': 0 
    };
    
    allProgress.forEach(p => {
      const course = courses.find(c => c.id === p.courseId);
      if (course) {
        const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
        const percent = totalLessons > 0 ? (p.completedLessonIds.length / totalLessons) * 100 : 0;
        
        if (percent <= 20) distribution['Low (0-20%)']++;
        else if (percent <= 50) distribution['Moderate (21-50%)']++;
        else if (percent <= 80) distribution['Advanced (51-80%)']++;
        else distribution['Completed (81-100%)']++;
      }
    });

    // 2. Enrollment Trends (Enhanced Mock Data)
    const trends = [
      { day: 'Mon', count: 12, category: 'Accounting' },
      { day: 'Tue', count: 18, category: 'Business' },
      { day: 'Wed', count: 15, category: 'Accounting' },
      { day: 'Thu', count: 28, category: 'Languages' },
      { day: 'Fri', count: 22, category: 'Business' },
      { day: 'Sat', count: 35, category: 'Accounting' },
      { day: 'Sun', count: 42, category: 'Business' },
    ];

    // 3. Category Distribution
    const categoryStats = categories.map(cat => ({
      name: cat.name.split('(')[0].trim(),
      count: courses.filter(c => c.categoryId === cat.id).reduce((acc, c) => acc + c.studentsCount, 0),
      color: cat.id === 'cat1' ? 'bg-emerald-500' : cat.id === 'cat2' ? 'bg-blue-500' : 'bg-purple-500'
    }));

    return { distribution, trends, categoryStats };
  }, [courses, categories, allProgress]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Admin Control Center</h1>
          <p className="text-slate-500">Manage your students, courses, and platform content.</p>
        </div>
        <button 
          onClick={onCreateCourse}
          className="bg-emerald-600 text-white font-bold px-6 py-3 rounded-xl flex items-center hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-600/20"
        >
          <Plus className="w-5 h-5 mr-2" /> New Course
        </button>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-10 overflow-x-auto bg-white sticky top-16 z-40 px-4 rounded-t-2xl">
        <button 
          onClick={() => setActiveTab('courses')}
          className={`px-8 py-5 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'courses' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Book className="w-4 h-4 mr-2" /> Courses
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-8 py-5 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'users' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <Users className="w-4 h-4 mr-2" /> Students
        </button>
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`px-8 py-5 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'analytics' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-400 hover:text-slate-600'}`}
        >
          <BarChart3 className="w-4 h-4 mr-2" /> Analytics
        </button>
      </div>

      {activeTab === 'courses' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm animate-in fade-in duration-300">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Course Info</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Students</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {courses.map(course => (
                <tr key={course.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <img src={course.thumbnail} className="w-12 h-12 rounded-lg object-cover mr-4 shadow-sm" />
                      <div>
                        <p className="font-bold text-slate-900">{course.title}</p>
                        <p className="text-xs text-slate-500">Instructor: {course.instructor}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600 font-medium">
                      {categories.find(c => c.id === course.categoryId)?.name.split('(')[0] || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {course.published ? (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-emerald-100 text-emerald-800 uppercase tracking-wider">
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[10px] font-bold bg-amber-100 text-amber-800 uppercase tracking-wider">
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-bold text-slate-700">{course.studentsCount.toLocaleString()}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button onClick={() => onCourseTogglePublish(course.id)} className="p-2 text-slate-400 hover:text-emerald-600 transition-colors">
                        {course.published ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      <button onClick={() => onCourseEdit(course)} className="p-2 text-slate-400 hover:text-blue-600 transition-colors">
                        <Edit className="w-5 h-5" />
                      </button>
                      <button onClick={() => onCourseDelete(course.id)} className="p-2 text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'users' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm animate-in fade-in duration-300">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Enrollments</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(u => (
                <tr key={u.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-10 h-10 rounded-full bg-emerald-600 flex items-center justify-center mr-3 shadow-inner">
                        <span className="text-sm font-bold text-white">{u.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] font-bold px-2 py-1 rounded-full uppercase tracking-wider ${u.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm font-bold text-slate-700">
                    {allProgress.filter(p => p.userId === u.id).length} Courses
                  </td>
                  <td className="px-6 py-4">
                    <span className="flex items-center text-xs text-emerald-600 font-bold">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-2"></span> Active
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
          {/* Top Performance Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md border-l-4 border-l-emerald-500">
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Active Learners</p>
                <Users className="w-5 h-5 text-emerald-600" />
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-slate-900">{stats.totalStudents}</p>
                <span className="text-xs text-emerald-600 font-bold flex items-center mb-1">
                  <ArrowUpRight className="w-3 h-3 mr-0.5" /> 12%
                </span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md border-l-4 border-l-blue-500">
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Avg Completion</p>
                <Target className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-slate-900">{stats.avgCompletion}</p>
                <span className="text-xs text-blue-600 font-bold flex items-center mb-1">
                  Stable
                </span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md border-l-4 border-l-purple-500">
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Total Courses</p>
                <Book className="w-5 h-5 text-purple-600" />
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-slate-900">{stats.totalCourses}</p>
                <span className="text-xs text-purple-600 font-bold flex items-center mb-1">
                  +2 New
                </span>
              </div>
            </div>
            <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm transition-all hover:shadow-md border-l-4 border-l-amber-500">
              <div className="flex justify-between items-start mb-4">
                <p className="text-slate-500 text-xs font-bold uppercase tracking-widest">Live Sessions</p>
                <Activity className="w-5 h-5 text-amber-600" />
              </div>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-slate-900">{stats.activeNow}</p>
                <span className="text-xs text-emerald-500 font-bold flex items-center mb-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1 animate-pulse"></span> Online
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Enrollment Growth Chart */}
            <div className="lg:col-span-2 bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Enrollment Growth</h3>
                  <p className="text-xs text-slate-400">Total sign-ups across the platform</p>
                </div>
                <div className="flex bg-slate-50 p-1 rounded-lg border border-slate-200">
                  <button 
                    onClick={() => setTrendFilter('daily')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${trendFilter === 'daily' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    Daily
                  </button>
                  <button 
                    onClick={() => setTrendFilter('weekly')}
                    className={`px-3 py-1 text-[10px] font-bold rounded-md transition-all ${trendFilter === 'weekly' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                  >
                    Weekly
                  </button>
                </div>
              </div>
              
              <div className="flex-1 flex items-end justify-between space-x-3 h-72 px-2 relative">
                {/* Horizontal Guide Lines */}
                <div className="absolute inset-0 flex flex-col justify-between pointer-events-none opacity-[0.03]">
                  {[...Array(5)].map((_, i) => (
                    <div key={i} className="w-full border-t border-slate-900"></div>
                  ))}
                </div>

                {analyticsData.trends.map((t, i) => (
                  <div key={i} className="group relative flex flex-col items-center flex-1">
                    <div className="absolute -top-12 bg-slate-900 text-white text-[10px] px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all duration-300 whitespace-nowrap z-10 shadow-xl transform group-hover:-translate-y-1">
                      <p className="font-bold">{t.count} Enrolls</p>
                      <p className="text-[8px] text-slate-400">{t.category}</p>
                    </div>
                    <div 
                      className="bg-emerald-500/20 group-hover:bg-emerald-500 w-full max-w-[40px] rounded-t-xl transition-all duration-500 ease-out flex items-end justify-center overflow-hidden relative cursor-help" 
                      style={{ height: `${(t.count / 42) * 100}%` }}
                    >
                      <div className="w-full h-full bg-gradient-to-t from-emerald-600/40 to-transparent"></div>
                      <div className="absolute top-0 left-0 w-full h-1 bg-emerald-400 opacity-0 group-hover:opacity-100"></div>
                    </div>
                    <span className="text-[10px] text-slate-400 font-bold mt-4 uppercase tracking-widest">{t.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Market Share */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
              <h3 className="font-bold text-slate-800 text-lg mb-2">Category Popularity</h3>
              <p className="text-xs text-slate-400 mb-8">Share of students per major track</p>
              
              <div className="space-y-8 flex-1 flex flex-col justify-center">
                {analyticsData.categoryStats.map((cat, i) => {
                  const totalStudents = courses.reduce((acc, c) => acc + c.studentsCount, 0) || 1;
                  const share = Math.round((cat.count / totalStudents) * 100);
                  
                  return (
                    <div key={i} className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm font-bold text-slate-700">{cat.name}</span>
                        <span className="text-xs font-bold text-slate-400">{share}%</span>
                      </div>
                      <div className="relative h-2.5 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className={`h-full ${cat.color} rounded-full transition-all duration-1000 ease-out`}
                          style={{ width: `${share}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 pt-8 border-t border-slate-50 flex items-center justify-between">
                <div className="flex -space-x-2">
                  {[...Array(4)].map((_, i) => (
                    <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-8 h-8 rounded-full border-2 border-white" />
                  ))}
                </div>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Trending high</p>
              </div>
            </div>
          </div>

          {/* Student Progress Distribution */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm flex flex-col">
              <div className="flex justify-between items-center mb-10">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Learner Velocity</h3>
                  <p className="text-xs text-slate-400">Distribution of progress completion</p>
                </div>
                <PieChart className="w-5 h-5 text-emerald-600" />
              </div>
              
              <div className="space-y-8 flex-1">
                {Object.entries(analyticsData.distribution).map(([bracket, count]) => {
                  const total = allProgress.length || 1;
                  const percentage = Math.round(((count as number) / total) * 100);
                  
                  return (
                    <div key={bracket} className="group cursor-default">
                      <div className="flex justify-between items-center text-xs mb-2">
                        <span className="font-bold text-slate-600 group-hover:text-emerald-600 transition-colors">{bracket}</span>
                        <span className="text-slate-400 font-bold">{count} Learners</span>
                      </div>
                      <div className="w-full bg-slate-50 h-3 rounded-full overflow-hidden border border-slate-100 p-0.5">
                        <div 
                          className={`h-full rounded-full transition-all duration-1000 ease-in-out ${
                            bracket.includes('81') ? 'bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.3)]' : 
                            bracket.includes('51') ? 'bg-blue-500' :
                            bracket.includes('21') ? 'bg-amber-400' :
                            'bg-slate-300'
                          }`}
                          style={{ width: `${percentage}%` }}
                        ></div>
                      </div>
                    </div>
                  );
                })}
              </div>
              
              <div className="mt-8 bg-emerald-50 p-4 rounded-xl flex items-start space-x-3">
                <TrendingUp className="w-5 h-5 text-emerald-600 flex-shrink-0 mt-0.5" />
                <p className="text-xs text-emerald-800 leading-relaxed">
                  <strong>Engagement Insight:</strong> Most learners are currently in the Moderate bracket. Consider releasing interactive quizzes to push them towards Advanced.
                </p>
              </div>
            </div>

            {/* Top Students / Engagement List */}
            <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-8">
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">Top Performers</h3>
                  <p className="text-xs text-slate-400">Students with highest activity</p>
                </div>
                <button 
                  onClick={() => setActiveTab('users')}
                  className="text-xs font-bold text-emerald-600 hover:bg-emerald-50 px-3 py-1.5 rounded-lg transition-colors"
                >
                  View All
                </button>
              </div>
              <div className="space-y-4">
                {users.filter(u => u.role === UserRole.STUDENT).slice(0, 5).map((u, i) => {
                  const userProgress = allProgress.filter(p => p.userId === u.id);
                  return (
                    <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-slate-50/50 border border-transparent hover:border-emerald-100 hover:bg-white transition-all duration-300 group">
                      <div className="flex items-center">
                        <div className="relative">
                          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-700 flex items-center justify-center font-bold text-white shadow-md transform group-hover:scale-105 transition-transform">
                            {u.name.charAt(0)}
                          </div>
                          {i < 3 && (
                            <div className="absolute -top-2 -left-2 bg-amber-400 text-white text-[8px] font-bold w-5 h-5 rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                              #{i + 1}
                            </div>
                          )}
                        </div>
                        <div className="ml-4">
                          <p className="font-bold text-sm text-slate-900">{u.name}</p>
                          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">{userProgress.length} Enrollments</p>
                        </div>
                      </div>
                      <div className="flex flex-col items-end">
                        <div className="text-xs font-bold text-emerald-600">Active</div>
                        <div className="flex mt-1">
                          {[...Array(3)].map((_, j) => (
                            <div key={j} className="w-1.5 h-1.5 rounded-full bg-emerald-500/30 mr-0.5 last:mr-0"></div>
                          ))}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
