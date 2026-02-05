
import React, { useState } from 'react';
import { Save, ChevronLeft, Plus, Trash2, Video, FileText, MoveUp, MoveDown } from 'lucide-react';
import { Course, Category, Section, Lesson } from '../../types';

interface CourseEditorProps {
  course: Course | null;
  categories: Category[];
  onSave: (course: Course) => void;
  onCancel: () => void;
}

const CourseEditor: React.FC<CourseEditorProps> = ({ course, categories, onSave, onCancel }) => {
  const [formData, setFormData] = useState<Partial<Course>>(course || {
    id: `course-${Date.now()}`,
    title: '',
    categoryId: categories[0]?.id || '',
    shortDescription: '',
    description: '',
    instructor: '',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    language: 'French',
    published: false,
    rating: 5.0,
    studentsCount: 0,
    sections: []
  });

  const [activeTab, setActiveTab] = useState<'info' | 'curriculum'>('info');

  const addSection = () => {
    const newSection: Section = {
      id: `sec-${Date.now()}`,
      courseId: formData.id!,
      title: 'New Section',
      order: (formData.sections?.length || 0) + 1,
      lessons: []
    };
    setFormData({ ...formData, sections: [...(formData.sections || []), newSection] });
  };

  const addLesson = (sectionId: string) => {
    const sections = formData.sections?.map(s => {
      if (s.id === sectionId) {
        const newLesson: Lesson = {
          id: `lesson-${Date.now()}`,
          sectionId,
          title: 'New Lesson',
          content: '',
          duration: 10,
          order: s.lessons.length + 1
        };
        return { ...s, lessons: [...s.lessons, newLesson] };
      }
      return s;
    });
    setFormData({ ...formData, sections });
  };

  const updateSectionTitle = (sectionId: string, title: string) => {
    const sections = formData.sections?.map(s => s.id === sectionId ? { ...s, title } : s);
    setFormData({ ...formData, sections });
  };

  const updateLesson = (sectionId: string, lessonId: string, updates: Partial<Lesson>) => {
    const sections = formData.sections?.map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          lessons: s.lessons.map(l => l.id === lessonId ? { ...l, ...updates } : l)
        };
      }
      return s;
    });
    setFormData({ ...formData, sections });
  };

  const removeSection = (sectionId: string) => {
    setFormData({ ...formData, sections: formData.sections?.filter(s => s.id !== sectionId) });
  };

  const removeLesson = (sectionId: string, lessonId: string) => {
    const sections = formData.sections?.map(s => {
      if (s.id === sectionId) {
        return { ...s, lessons: s.lessons.filter(l => l.id !== lessonId) };
      }
      return s;
    });
    setFormData({ ...formData, sections });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData as Course);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-12">
      <div className="flex items-center justify-between mb-10">
        <button onClick={onCancel} className="text-slate-500 hover:text-slate-800 flex items-center text-sm font-bold">
          <ChevronLeft className="w-4 h-4 mr-1" /> Back to Dashboard
        </button>
        <div className="flex space-x-4">
          <button 
            onClick={handleSubmit}
            className="bg-emerald-600 text-white font-bold px-6 py-2 rounded-xl flex items-center hover:bg-emerald-700 shadow-md transition-all"
          >
            <Save className="w-4 h-4 mr-2" /> Save Course
          </button>
        </div>
      </div>

      <div className="bg-white border border-gray-200 rounded-3xl overflow-hidden shadow-xl">
        <div className="flex border-b border-gray-100 bg-slate-50">
          <button 
            onClick={() => setActiveTab('info')}
            className={`flex-1 py-5 font-bold text-sm border-b-2 transition-all ${activeTab === 'info' ? 'border-emerald-600 bg-white text-emerald-600' : 'border-transparent text-slate-400'}`}
          >
            Basic Information
          </button>
          <button 
            onClick={() => setActiveTab('curriculum')}
            className={`flex-1 py-5 font-bold text-sm border-b-2 transition-all ${activeTab === 'curriculum' ? 'border-emerald-600 bg-white text-emerald-600' : 'border-transparent text-slate-400'}`}
          >
            Course Curriculum
          </button>
        </div>

        <div className="p-8">
          {activeTab === 'info' && (
            <div className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Course Title</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    placeholder="e.g. Comptabilité Générale (Morocco)"
                    value={formData.title}
                    onChange={(e) => setFormData({...formData, title: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Category</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={formData.categoryId}
                    onChange={(e) => setFormData({...formData, categoryId: e.target.value})}
                  >
                    {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Short Description</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  placeholder="One sentence hook..."
                  value={formData.shortDescription}
                  onChange={(e) => setFormData({...formData, shortDescription: e.target.value})}
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Instructor Name</label>
                <input 
                  type="text" 
                  className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={formData.instructor}
                  onChange={(e) => setFormData({...formData, instructor: e.target.value})}
                />
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Level</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={formData.level}
                    onChange={(e) => setFormData({...formData, level: e.target.value as any})}
                  >
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Language</label>
                  <select 
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={formData.language}
                    onChange={(e) => setFormData({...formData, language: e.target.value as any})}
                  >
                    <option value="French">French</option>
                    <option value="Arabic">Arabic</option>
                    <option value="Bilingual">Bilingual</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">Thumbnail URL</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                    value={formData.thumbnail}
                    onChange={(e) => setFormData({...formData, thumbnail: e.target.value})}
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700">Long Description (HTML Supported)</label>
                <textarea 
                  rows={5}
                  className="w-full px-4 py-3 bg-slate-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-emerald-500 outline-none"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                />
              </div>
            </div>
          )}

          {activeTab === 'curriculum' && (
            <div className="space-y-8">
              {formData.sections?.map((section, sIdx) => (
                <div key={section.id} className="border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
                  <div className="bg-slate-50 px-6 py-4 flex items-center space-x-4 border-b border-gray-200">
                    <span className="font-bold text-slate-400">#{section.order}</span>
                    <input 
                      type="text" 
                      className="bg-transparent font-bold text-slate-800 outline-none focus:text-emerald-600 flex-1"
                      value={section.title}
                      onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                    />
                    <button 
                      onClick={() => removeSection(section.id)}
                      className="text-slate-400 hover:text-red-500 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                  
                  <div className="p-4 space-y-4 bg-white">
                    {section.lessons.map((lesson, lIdx) => (
                      <div key={lesson.id} className="bg-slate-50 rounded-xl p-4 border border-slate-100 flex flex-col space-y-4">
                        <div className="flex items-center space-x-4">
                          <span className="text-xs font-bold text-slate-400">Lesson {lesson.order}</span>
                          <input 
                            type="text" 
                            className="bg-transparent font-medium text-slate-800 outline-none focus:text-emerald-600 flex-1"
                            value={lesson.title}
                            onChange={(e) => updateLesson(section.id, lesson.id, { title: e.target.value })}
                          />
                          <button 
                            onClick={() => removeLesson(section.id, lesson.id)}
                            className="text-slate-400 hover:text-red-500 transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        
                        <div className="grid md:grid-cols-2 gap-4">
                          <div className="relative">
                            <Video className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                              type="text" 
                              className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-gray-200 rounded-lg outline-none"
                              placeholder="Video Embed URL (YouTube/Vimeo)"
                              value={lesson.videoUrl || ''}
                              onChange={(e) => updateLesson(section.id, lesson.id, { videoUrl: e.target.value })}
                            />
                          </div>
                          <div className="relative">
                            <FileText className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input 
                              type="number" 
                              className="w-full pl-10 pr-4 py-2 text-xs bg-white border border-gray-200 rounded-lg outline-none"
                              placeholder="Duration (min)"
                              value={lesson.duration}
                              onChange={(e) => updateLesson(section.id, lesson.id, { duration: parseInt(e.target.value) || 0 })}
                            />
                          </div>
                        </div>
                        <textarea 
                          className="w-full p-3 text-xs bg-white border border-gray-200 rounded-lg outline-none"
                          placeholder="Lesson content (Markdown supported)"
                          rows={3}
                          value={lesson.content}
                          onChange={(e) => updateLesson(section.id, lesson.id, { content: e.target.value })}
                        />
                      </div>
                    ))}
                    <button 
                      onClick={() => addLesson(section.id)}
                      className="w-full py-2 border-2 border-dashed border-emerald-100 text-emerald-600 rounded-xl text-xs font-bold hover:bg-emerald-50 transition-colors flex items-center justify-center"
                    >
                      <Plus className="w-3 h-3 mr-2" /> Add Lesson
                    </button>
                  </div>
                </div>
              ))}
              
              <button 
                onClick={addSection}
                className="w-full py-6 border-2 border-dashed border-slate-200 text-slate-400 rounded-2xl font-bold hover:border-emerald-300 hover:text-emerald-600 hover:bg-emerald-50 transition-all flex items-center justify-center"
              >
                <Plus className="w-5 h-5 mr-3" /> Add New Section
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CourseEditor;
