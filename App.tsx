
import React, { useState, useEffect } from 'react';
import { BookOpen } from 'lucide-react';
import { db } from './services/db';
import { User, Course, Category, UserRole, Progress, LanguageCode } from './types';
import { translations } from './services/translations';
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
  const [currentLang, setCurrentLang] = useState<LanguageCode>('en');
  const [selectedCourseId, setSelectedCourseId] = useState<string | null>(null);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [user, setUser] = useState<User | null>(db.getCurrentUser());
  const [courses, setCourses] = useState<Course[]>(db.getAllCourses());
  const [categories] = useState<Category[]>(db.getCategories());
  const [allProgress, setAllProgress] = useState<Progress[]>(db.getAllProgress());

  // Translation helper
  const t = (path: string) => {
    const keys = path.split('.');
    let result = translations[currentLang];
    for (const key of keys) {
      result = result?.[key];
    }
    return result || path;
  };

  useEffect(() => {
    // Handle RTL for Arabic
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = currentLang;
    
    const handlePopState = () => {
      const hash = window.location.hash.replace('#', '') || 'home';
      setCurrentPage(hash);
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, [currentLang]);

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
      db.markLessonComplete(user.id, courseId, 'l1');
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
            t={t}
          />
        );
      case 'catalog':
        return (
          <Catalog 
            courses={courses.filter(c => c.published)} 
            categories={categories} 
            onCourseClick={handleCourseClick} 
            t={t}
            lang={currentLang}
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
            t={t}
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
            t={t}
          />
        ) : null;
      case 'profile':
        return user ? (
          <Profile 
            user={user} 
            courses={courses} 
            allProgress={allProgress} 
            onNavigate={navigate} 
            t={t}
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
            t={t}
            lang={currentLang}
          />
        ) : null;
      case 'course-edit':
        return user?.role === UserRole.ADMIN ? (
          <CourseEditor 
            course={editingCourse} 
            categories={categories} 
            onSave={handleSaveCourse} 
            onCancel={() => navigate('admin')} 
            t={t}
          />
        ) : null;
      default:
        return <Home categories={categories} featuredCourses={courses.slice(0, 4)} onCourseClick={handleCourseClick} onNavigate={navigate} t={t} />;
    }
  };

  const showNavbar = currentPage !== 'lesson-view';

  return (
    <div className="min-h-screen flex flex-col">
      {showNavbar && (
        <Navbar 
          user={user} 
          onLogout={handleLogout} 
          onNavigate={navigate} 
          currentPage={currentPage} 
          currentLang={currentLang}
          onLangChange={setCurrentLang}
          t={t}
        />
      )}
      <main className="flex-1">
        {renderPage()}
      </main>
      {showNavbar && (
        <footer className="bg-slate-900 text-slate-400 py-12 px-4">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center text-white mb-6">
                <BookOpen className={`w-8 h-8 text-emerald-500 ${currentLang === 'ar' ? 'ml-2' : 'mr-2'}`} />
                <span className="text-xl font-bold">MoroccoEdu</span>
              </div>
              <p className="max-w-xs text-sm leading-relaxed mb-6">
                The leading platform for business and accounting education in Morocco. 
                Supporting students and entrepreneurs across the Kingdom.
              </p>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-slate-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center text-xs">
            <p>© 2024 MoroccoEdu. All rights reserved.</p>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
