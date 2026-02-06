
import React, { useState } from 'react';
import { Check, Star, Users, Clock, Languages, ChevronDown, PlayCircle, MessageSquare, BookOpen } from 'lucide-react';
import { Course, User } from '../types';
import Forum from '../components/Forum';

interface CourseDetailProps {
  course: Course;
  user: User | null;
  onEnroll: (courseId: string) => void;
  onNavigate: (page: string) => void;
  // Added translation function prop
  t: (path: string) => string;
}

// Added t to the destructured props
const CourseDetail: React.FC<CourseDetailProps> = ({ course, user, onEnroll, onNavigate, t }) => {
  const [activeTab, setActiveTab] = useState<'overview' | 'curriculum' | 'forum'>('overview');

  const totalLessons = course.sections.reduce((acc, sec) => acc + sec.lessons.length, 0);
  const totalDuration = course.sections.reduce((acc, sec) => 
    acc + sec.lessons.reduce((lAcc, l) => lAcc + l.duration, 0), 0
  );

  return (
    <div className="bg-slate-50 min-h-screen pb-20">
      {/* Header Banner */}
      <div className="bg-emerald-900 text-white py-16 px-4">
        <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-10 items-center">
          <div className="md:col-span-2">
            <div className="flex space-x-2 mb-4">
              <span className="bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 px-3 py-1 rounded-full text-xs font-bold">
                {course.level}
              </span>
              <span className="bg-white/10 text-white px-3 py-1 rounded-full text-xs font-bold">
                {course.language}
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">{course.title}</h1>
            <p className="text-xl text-emerald-100/80 mb-8 max-w-2xl">{course.shortDescription}</p>
            
            <div className="flex flex-wrap items-center gap-6">
              <div className="flex items-center space-x-1">
                <span className="text-amber-400 font-bold">{course.rating}</span>
                <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
                <span className="text-emerald-300 ml-1">({course.studentsCount} students)</span>
              </div>
              <div className="text-emerald-300">
                Created by <span className="underline font-bold text-white">{course.instructor}</span>
              </div>
            </div>
          </div>
          
          <div className="bg-white rounded-2xl shadow-2xl p-6 text-slate-800 border border-slate-200 sticky top-24 self-start">
            <img 
              src={course.thumbnail} 
              className="w-full h-48 object-cover rounded-xl mb-6 shadow-sm" 
              alt={course.title}
            />
            <div className="text-3xl font-bold mb-6 text-emerald-700">{t('common.free')} Course</div>
            <button 
              onClick={() => user ? onEnroll(course.id) : onNavigate('login')}
              className="w-full bg-emerald-600 text-white font-bold py-4 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-600/20 mb-4"
            >
              {t('common.enroll')}
            </button>
            <p className="text-center text-xs text-slate-400 mb-6">Full lifetime access & Certification</p>
            
            <div className="space-y-4">
              <h4 className="font-bold text-sm text-slate-900 uppercase tracking-widest border-b pb-2">This course includes:</h4>
              <div className="flex items-center text-sm text-slate-600">
                <PlayCircle className="w-4 h-4 mr-3 text-emerald-500" />
                <span>{totalDuration} minutes on-demand video</span>
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Clock className="w-4 h-4 mr-3 text-emerald-500" />
                <span>{totalLessons} Lessons in total</span>
              </div>
              <div className="flex items-center text-sm text-slate-600">
                <Languages className="w-4 h-4 mr-3 text-emerald-500" />
                <span>Subtitle in Arabic & French</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 mt-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 mb-10 overflow-x-auto bg-white rounded-t-xl px-4">
          <button 
            onClick={() => setActiveTab('overview')}
            className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'overview' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            <BookOpen className="w-4 h-4 mr-2" /> Overview
          </button>
          <button 
            onClick={() => setActiveTab('curriculum')}
            className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'curriculum' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            <PlayCircle className="w-4 h-4 mr-2" /> Curriculum
          </button>
          <button 
            onClick={() => setActiveTab('forum')}
            className={`px-6 py-4 font-bold text-sm border-b-2 transition-colors whitespace-nowrap flex items-center ${activeTab === 'forum' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-800'}`}
          >
            <MessageSquare className="w-4 h-4 mr-2" /> Discussion
          </button>
        </div>

        <div className="grid md:grid-cols-3 gap-12">
          <div className="md:col-span-2">
            {activeTab === 'overview' && (
              <div className="animate-in fade-in duration-500">
                {/* What you'll learn */}
                <div className="bg-white border border-slate-200 rounded-2xl p-8 mb-10">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">What you'll learn</h2>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {[
                      "Understand the Moroccan Plan Comptable (PCM)",
                      "Master Journal Entries and Ledger",
                      "Understand VAT (TVA) mechanisms in Morocco",
                      "Learn to prepare Bilan and CPC",
                      "Apply analytical accounting methods",
                      "Prepare for OFPPT / TSGE exams"
                    ].map((item, i) => (
                      <div key={i} className="flex items-start">
                        <Check className="w-5 h-5 text-emerald-600 mr-3 mt-0.5 flex-shrink-0" />
                        <span className="text-slate-600 text-sm leading-relaxed">{item}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructor */}
                <div className="bg-white border border-slate-200 rounded-2xl p-8">
                  <h2 className="text-2xl font-bold text-slate-900 mb-6">Instructor</h2>
                  <div className="flex items-center space-x-6">
                    <img src="https://picsum.photos/seed/instr/100/100" className="w-20 h-20 rounded-full object-cover" alt="Instructor" />
                    <div>
                      <h4 className="font-bold text-xl text-emerald-700 mb-1">{course.instructor}</h4>
                      <p className="text-slate-500 text-sm mb-4">Senior Consultant & Educational Expert</p>
                      <div className="flex space-x-4">
                        <div className="flex items-center text-xs text-slate-400">
                          <Star className="w-3.5 h-3.5 mr-1 fill-amber-500 text-amber-500" />
                          <span>4.9 Instructor Rating</span>
                        </div>
                        <div className="flex items-center text-xs text-slate-400">
                          <Users className="w-3.5 h-3.5 mr-1" />
                          <span>1,500 Students</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <p className="mt-6 text-slate-600 text-sm leading-relaxed">
                    With over 15 years of experience in the Moroccan financial sector, 
                    {course.instructor} provides high-quality education tailored to the local business environment.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'curriculum' && (
              <div className="space-y-3 animate-in fade-in duration-500">
                <h2 className="text-2xl font-bold text-slate-900 mb-6">Course Content</h2>
                {course.sections.map((section) => (
                  <div key={section.id} className="border border-slate-200 rounded-xl overflow-hidden bg-white">
                    <div className="bg-slate-50 px-6 py-4 flex items-center justify-between">
                      <h3 className="font-bold text-slate-800">{section.title}</h3>
                      <span className="text-xs text-slate-500">{section.lessons.length} lectures</span>
                    </div>
                    <div className="divide-y divide-slate-100">
                      {section.lessons.map((lesson) => (
                        <div key={lesson.id} className="px-6 py-4 flex items-center hover:bg-slate-50 transition-colors">
                          <PlayCircle className="w-4 h-4 mr-4 text-slate-400" />
                          <span className="text-slate-700 text-sm flex-1">{lesson.title}</span>
                          <span className="text-xs text-slate-400">{lesson.duration}m</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'forum' && (
              <Forum 
                courseId={course.id} 
                user={user} 
                onNavigateLogin={() => onNavigate('login')} 
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseDetail;
