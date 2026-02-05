
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, CheckCircle, Circle, PlayCircle, Menu, X, BookOpen, MessageSquare } from 'lucide-react';
import { Course, Lesson, Progress, Section } from '../types';

interface LessonViewProps {
  course: Course;
  progress: Progress | null;
  onLessonComplete: (lessonId: string) => void;
  onNavigate: (page: string) => void;
}

const LessonView: React.FC<LessonViewProps> = ({ course, progress, onLessonComplete, onNavigate }) => {
  const [activeLesson, setActiveLesson] = useState<Lesson>(course.sections[0].lessons[0]);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  // Flattened lessons for navigation
  const allLessons = course.sections.flatMap(s => s.lessons);
  const currentIndex = allLessons.findIndex(l => l.id === activeLesson.id);
  const nextLesson = allLessons[currentIndex + 1];
  const prevLesson = allLessons[currentIndex - 1];

  const handleNext = () => {
    if (nextLesson) setActiveLesson(nextLesson);
  };

  const handlePrev = () => {
    if (prevLesson) setActiveLesson(prevLesson);
  };

  const isCompleted = (lessonId: string) => {
    return progress?.completedLessonIds.includes(lessonId);
  };

  const completionPercent = progress ? Math.round((progress.completedLessonIds.length / allLessons.length) * 100) : 0;

  return (
    <div className="flex h-screen overflow-hidden bg-slate-950 text-white">
      {/* Sidebar - Curriculum */}
      <aside 
        className={`${sidebarOpen ? 'w-80' : 'w-0'} transition-all duration-300 border-r border-white/10 flex flex-col h-full bg-slate-900 overflow-hidden relative`}
      >
        <div className="p-6 border-b border-white/10">
          <button 
            onClick={() => onNavigate('dashboard')}
            className="text-emerald-400 flex items-center text-xs font-bold uppercase tracking-widest mb-4 hover:text-emerald-300"
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back to dashboard
          </button>
          <h2 className="font-bold text-lg leading-tight mb-4">{course.title}</h2>
          <div className="w-full bg-white/10 rounded-full h-1.5">
            <div 
              className="bg-emerald-500 h-1.5 rounded-full transition-all duration-500" 
              style={{ width: `${completionPercent}%` }}
            ></div>
          </div>
          <p className="text-[10px] text-slate-400 mt-2">{completionPercent}% Complete</p>
        </div>

        <div className="flex-1 overflow-y-auto">
          {course.sections.map((section) => (
            <div key={section.id}>
              <div className="bg-white/5 px-6 py-3 text-xs font-bold text-slate-400 uppercase tracking-widest">
                Section {section.order}: {section.title}
              </div>
              <div className="divide-y divide-white/5">
                {section.lessons.map((lesson) => (
                  <button 
                    key={lesson.id}
                    onClick={() => setActiveLesson(lesson)}
                    className={`w-full text-left px-6 py-4 flex items-start transition-colors ${activeLesson.id === lesson.id ? 'bg-emerald-500/10' : 'hover:bg-white/5'}`}
                  >
                    <div className="mt-1 mr-4">
                      {isCompleted(lesson.id) ? (
                        <CheckCircle className="w-4 h-4 text-emerald-500" />
                      ) : (
                        <Circle className="w-4 h-4 text-slate-600" />
                      )}
                    </div>
                    <div>
                      <p className={`text-sm ${activeLesson.id === lesson.id ? 'text-emerald-400 font-bold' : 'text-slate-300'}`}>
                        {lesson.title}
                      </p>
                      <div className="flex items-center text-[10px] text-slate-500 mt-1">
                        <PlayCircle className="w-3 h-3 mr-1" />
                        <span>{lesson.duration} min</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>
      </aside>

      {/* Main Player Area */}
      <main className="flex-1 flex flex-col h-full bg-slate-950 overflow-hidden">
        {/* Toggle Sidebar Button */}
        <button 
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="absolute top-4 left-4 z-50 p-2 bg-slate-800/80 backdrop-blur rounded-lg border border-white/10 lg:hidden"
        >
          {sidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>

        {/* Video Frame */}
        <div className="flex-1 flex flex-col">
          <div className="aspect-video w-full bg-black relative group">
            {activeLesson.videoUrl ? (
              <iframe
                src={activeLesson.videoUrl}
                className="w-full h-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              ></iframe>
            ) : (
              <div className="w-full h-full flex flex-col items-center justify-center bg-slate-900 border-b border-white/10">
                <div className="w-20 h-20 rounded-full bg-emerald-500/20 flex items-center justify-center mb-4">
                  <PlayCircle className="w-10 h-10 text-emerald-500" />
                </div>
                <h3 className="text-xl font-bold">No video for this lesson</h3>
                <p className="text-slate-400">Follow the reading material below.</p>
              </div>
            )}
          </div>

          {/* Lesson Navigation & Info */}
          <div className="bg-slate-900 border-b border-white/10 px-8 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-6">
              <h3 className="text-lg font-bold">{activeLesson.title}</h3>
              <button 
                onClick={() => onLessonComplete(activeLesson.id)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold transition-all border ${isCompleted(activeLesson.id) ? 'bg-emerald-600 border-emerald-500 text-white' : 'border-emerald-500/50 text-emerald-400 hover:bg-emerald-500/20'}`}
              >
                {isCompleted(activeLesson.id) ? 'Completed ✓' : 'Mark as complete'}
              </button>
            </div>
            
            <div className="flex space-x-2">
              <button 
                disabled={!prevLesson}
                onClick={handlePrev}
                className="p-2 bg-white/5 rounded-lg border border-white/10 hover:bg-white/10 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button 
                disabled={!nextLesson}
                onClick={handleNext}
                className="p-2 bg-emerald-600 rounded-lg border border-emerald-500 hover:bg-emerald-500 disabled:opacity-30 disabled:cursor-not-allowed"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Tabbed Content */}
          <div className="flex-1 overflow-y-auto bg-white text-slate-900">
            <div className="max-w-4xl mx-auto px-8 py-12">
              <div className="flex space-x-8 border-b border-gray-100 mb-8">
                <button className="px-4 py-2 text-emerald-600 font-bold border-b-2 border-emerald-600 flex items-center">
                  <BookOpen className="w-4 h-4 mr-2" /> Course Content
                </button>
                <button className="px-4 py-2 text-slate-400 font-medium hover:text-slate-600 transition-colors flex items-center">
                  <MessageSquare className="w-4 h-4 mr-2" /> Q&A
                </button>
              </div>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-bold text-slate-800 mb-6">Introduction & Objectives</h2>
                <p className="text-slate-600 leading-relaxed mb-6">
                  {activeLesson.content || "Welcome to this lesson! In this section, we will deep dive into the specific mechanics of the topic. Make sure to have your notepad ready to take down the key formulas and principles discussed."}
                </p>
                
                <div className="bg-emerald-50 border-l-4 border-emerald-500 p-6 rounded-r-xl mb-8">
                  <h4 className="font-bold text-emerald-800 mb-2">Key Concept: The Matching Principle</h4>
                  <p className="text-emerald-700 text-sm leading-relaxed">
                    According to the Moroccan general accounting principles, costs must be matched with the revenues they generate in the same accounting period. This is essential for the accuracy of the CPC (Compte de Produits et Charges).
                  </p>
                </div>

                <h3 className="text-xl font-bold text-slate-800 mb-4">Practical Example</h3>
                <div className="bg-slate-50 border border-slate-200 p-6 rounded-xl font-mono text-sm mb-8">
                  Debit: 6111 - Achats de marchandises (HT) <br/>
                  Debit: 3455 - État, TVA récupérable sur charges <br/>
                  Credit: 4411 - Fournisseurs (TTC)
                </div>
                
                <p className="text-slate-600 leading-relaxed">
                  Always remember to double-check the VAT rates applicable to the specific transaction (7%, 10%, 14%, or 20%).
                </p>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default LessonView;
