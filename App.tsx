
import React, { useState, useEffect } from 'react';
// Added missing BookOpen import
import { BookOpen } from 'lucide-react';
import { db } from './services/db';
import { User, Course, Category, UserRole, Progress } from './types';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Catalog from './pages/Catalog';
import CourseDetail from './pages/CourseDetail';
import LessonView from './pages/LessonView';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import AdminDashboard from './pages/admin/AdminDashboard';
import CourseEditor from './pages/admin/CourseEditor';
import Profile from './pages/Profile';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<string>('home');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [user, setUser] = useState<User | null>(db.getCurrentUser());
  const [courses, setCourses] = useState<Course[]>(db.getAllCourses());
  const [categories] = useState<Category[]>(db.getCategories());
  const [allProgress, setAllProgress] = useState<Progress[]>(db.getAllProgress());

  // Handle back button for history (mock)
  useEffect(() => {
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentPage(hash);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const navigate = (page: string) => {
    setCurrentPage(page);
    window.location.hash = page;
    window.scrollTo(0, 0);
  };

  const handleLogin = (email: string) => {
    const authenticatedUser = db.login(email);
    if (authenticatedUser) {
      setUser(authenticatedUser);
      navigate(authenticatedUser.role === UserRole.ADMIN ? 'admin' : 'dashboard');
    }
  };

  const handleLogout = () => {
    db.logout();
    setUser(null);
    navigate('home');
  };

  const handleCourseClick = (id: string) => {
    setSelectedCourseId(id);
    navigate('course-detail');
  };

  const handleEnroll = (courseId: string) => {
    if (user) {
      db.markLessonComplete(user.id, courseId, 'l1'); // Simulate starting
      setAllProgress(db.getAllProgress());
      navigate('dashboard');
    }
  };

  const handleLessonView = (courseId: string) => {
    setSelectedCourseId(courseId);
    navigate('lesson-view');
  };

  const handleSaveCourse = (course: Course) => {
    db.saveCourse(course);
    setCourses([...db.getAllCourses()]);
    navigate('admin');
  };

  const handleDeleteCourse = (id: string) => {
    if (confirm('Are you sure you want to delete this course?')) {
      db.deleteCourse(id);
      setCourses([...db.getAllCourses()]);
    }
  };

  const handleTogglePublish = (id: string) => {
    const course = db.getCourseById(id);
    if (course) {
      course.published = !course.published;
      db.saveCourse(course);
      setCourses([...db.getAllCourses()]);
    }
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return (
          <Home 
            categories={categories} 
            featuredCourses={courses.filter(c => c.published).slice(0, 4)} 
            onCourseClick={handleCourseClick}
            onNavigate={navigate}
          />
        );
      case 'catalog':
        return (
          <Catalog 
            courses={courses.filter(c => c.published)} 
            categories={categories} 
            onCourseClick={handleCourseClick} 
          />
        );
      case 'course-detail':
        const course = courses.find(c => c.id === selectedCourseId);
        return course ? (
          <CourseDetail 
            course={course} 
            user={user} 
            onEnroll={handleEnroll} 
            onNavigate={navigate} 
          />
        ) : null;
      case 'lesson-view':
        const lessonCourse = courses.find(c => c.id === selectedCourseId);
        const progress = user ? db.getProgress(user.id, selectedCourseId!) : null;
        return lessonCourse ? (
          <LessonView 
            course={lessonCourse} 
            progress={progress || null} 
            onLessonComplete={(lId) => {
              if (user) {
                db.markLessonComplete(user.id, lessonCourse.id, lId);
                setAllProgress([...db.getAllProgress()]);
              }
            }}
            onNavigate={navigate}
          />
        ) : null;
      case 'dashboard':
        return user ? (
          <Dashboard 
            user={user} 
            courses={courses} 
            allProgress={allProgress} 
            onCourseClick={handleCourseClick}
            onResumeLesson={handleLessonView}
          />
        ) : null;
      case 'profile':
        return user ? (
          <Profile 
            user={user} 
            courses={courses} 
            allProgress={allProgress} 
            onNavigate={navigate} 
          />
        ) : null;
      case 'login':
        return <Login onLogin={handleLogin} onNavigate={navigate} />;
      case 'admin':
        return user?.role === UserRole.ADMIN ? (
          <AdminDashboard 
            courses={courses} 
            categories={categories} 
            users={db.getUsers()} 
            allProgress={allProgress}
            onCourseEdit={(c) => { setEditingCourse(c); navigate('course-edit'); }}
            onCourseDelete={handleDeleteCourse}
            onCourseTogglePublish={handleTogglePublish}
            onCreateCourse={() => { setEditingCourse(null); navigate('course-edit'); }}
          />
        ) : null;
      case 'course-edit':
        return user?.role === UserRole.ADMIN ? (
          <CourseEditor 
            course={editingCourse} 
            categories={categories} 
            onSave={handleSaveCourse} 
            onCancel={() => navigate('admin')} 
          />
        ) : null;
      default:
        return <Home categories={categories} featuredCourses={courses.slice(0, 4)} onCourseClick={handleCourseClick} onNavigate={navigate} />;
    }
  };

  const showNavbar = currentPage !== 'lesson-view';

  return (
    <div className="min-h-screen flex flex-col">
      {showNavbar && <Navbar user={user} onLogout={handleLogout} onNavigate={navigate} currentPage={currentPage} />}
      <main className="flex-1">
        {renderPage()}
      </main>
      {showNavbar && (
        <footer className="bg-slate-900 text-slate-400 py-12 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center text-white mb-6">
                <BookOpen className="w-8 h-8 text-emerald-500 mr-2" />
                <span className="text-xl font-bold">MoroccoEdu</span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed mb-6">
                The leading platform for business and accounting education in Morocco. 
                Supporting students and entrepreneurs across the Kingdom.
              </p>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><button className="hover:text-white transition-colors">About Us</button></li>
                <li><button className="hover:text-white transition-colors">Careers</button></li>
                <li><button className="hover:text-white transition-colors">Contact</button></li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-bold mb-6">Support</h4>
              <ul className="space-y-4 text-sm">
                <li><button className="hover:text-white transition-colors">Help Center</button></li>
                <li><button className="hover:text-white transition-colors">Terms of Service</button></li>
                <li><button className="hover:text-white transition-colors">Privacy Policy</button></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>© 2024 MoroccoEdu. All rights reserved.</p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <button className="hover:text-white">Facebook</button>
              <button className="hover:text-white">LinkedIn</button>
              <button className="hover:text-white">Twitter</button>
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
