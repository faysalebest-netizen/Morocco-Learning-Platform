
import React, { useState } from 'react';
import { LayoutDashboard, Book, Users, Plus, Edit, Trash2, Eye, EyeOff, BarChart3, ChevronRight } from 'lucide-react';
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

  const stats = {
    totalCourses: courses.length,
    totalStudents: users.filter(u => u.role === UserRole.STUDENT).length,
    avgCompletion: allProgress.length > 0 ? '42%' : '0%', // Mock
    revenue: 'FREE'
  };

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

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Total Courses</p>
          <p className="text-3xl font-bold text-slate-900">{stats.totalCourses}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Active Students</p>
          <p className="text-3xl font-bold text-slate-900">{stats.totalStudents}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Avg. Progress</p>
          <p className="text-3xl font-bold text-slate-900">{stats.avgCompletion}</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
          <p className="text-slate-500 text-sm mb-1">Platform Status</p>
          <p className="text-lg font-bold text-emerald-600 flex items-center">
            <span className="w-2 h-2 rounded-full bg-emerald-500 mr-2 animate-pulse"></span> Online
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-gray-200 mb-8 overflow-x-auto">
        <button 
          onClick={() => setActiveTab('courses')}
          className={`px-8 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'courses' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Courses Management
        </button>
        <button 
          onClick={() => setActiveTab('users')}
          className={`px-8 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'users' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Students List
        </button>
        <button 
          onClick={() => setActiveTab('analytics')}
          className={`px-8 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap ${activeTab === 'analytics' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
        >
          Analytics & Reports
        </button>
      </div>

      {activeTab === 'courses' && (
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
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
                      <img src={course.thumbnail} className="w-10 h-10 rounded object-cover mr-4" />
                      <div>
                        <p className="font-bold text-slate-900">{course.title}</p>
                        <p className="text-xs text-slate-500">Instructor: {course.instructor}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm text-slate-600">
                      {categories.find(c => c.id === course.categoryId)?.name || 'N/A'}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    {course.published ? (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-100 text-emerald-800">
                        Published
                      </span>
                    ) : (
                      <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-800">
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-sm font-medium text-slate-700">{course.studentsCount}</span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex items-center justify-end space-x-2">
                      <button 
                        onClick={() => onCourseTogglePublish(course.id)}
                        className="p-2 text-slate-400 hover:text-emerald-600 transition-colors"
                        title={course.published ? 'Unpublish' : 'Publish'}
                      >
                        {course.published ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                      </button>
                      <button 
                        onClick={() => onCourseEdit(course)}
                        className="p-2 text-slate-400 hover:text-blue-600 transition-colors"
                        title="Edit Course"
                      >
                        <Edit className="w-5 h-5" />
                      </button>
                      <button 
                        onClick={() => onCourseDelete(course.id)}
                        className="p-2 text-slate-400 hover:text-red-600 transition-colors"
                        title="Delete Course"
                      >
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
        <div className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 border-b border-gray-200">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">User</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Role</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Courses Enrolled</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Activity</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {users.map(u => (
                <tr key={u.id}>
                  <td className="px-6 py-4">
                    <div className="flex items-center">
                      <div className="w-8 h-8 rounded-full bg-emerald-100 flex items-center justify-center mr-3">
                        <span className="text-xs font-bold text-emerald-700">{u.name.charAt(0)}</span>
                      </div>
                      <div>
                        <p className="font-bold text-slate-900">{u.name}</p>
                        <p className="text-xs text-slate-500">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-xs font-bold px-2 py-1 rounded ${u.role === UserRole.ADMIN ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                      {u.role}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm">
                    {allProgress.filter(p => p.userId === u.id).length}
                  </td>
                  <td className="px-6 py-4 text-xs text-slate-500">
                    Just now
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'analytics' && (
        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center">
              <BarChart3 className="w-5 h-5 mr-2 text-emerald-600" /> Enrollment Trends
            </h3>
            <div className="h-64 flex items-end justify-between space-x-2">
              {[40, 60, 45, 90, 100, 80, 120].map((h, i) => (
                <div key={i} className="bg-emerald-500/20 hover:bg-emerald-500 rounded-t w-full transition-all" style={{ height: `${h}%` }}></div>
              ))}
            </div>
            <div className="flex justify-between mt-4 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
          
          <div className="bg-white p-8 rounded-2xl border border-gray-200 shadow-sm">
            <h3 className="font-bold text-slate-800 mb-6 flex items-center">
              <Users className="w-5 h-5 mr-2 text-emerald-600" /> Top Students
            </h3>
            <div className="space-y-4">
              {users.slice(0, 4).map((u, i) => (
                <div key={i} className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors">
                  <div className="flex items-center">
                    <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600 mr-4">
                      {u.name.charAt(0)}
                    </div>
                    <div>
                      <p className="font-bold text-sm text-slate-900">{u.name}</p>
                      <p className="text-xs text-slate-500">Master of Accounting</p>
                    </div>
                  </div>
                  <ChevronRight className="w-4 h-4 text-slate-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
