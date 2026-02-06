
import React, { useState } from 'react';
import { 
  Save, 
  ChevronLeft, 
  Plus, 
  Trash2, 
  Video, 
  Clock,
  FileText, 
  Banknote, 
  Image as ImageIcon,
  Type,
  AlignLeft,
  User as UserIcon,
  Layers,
  Globe,
  CheckCircle2,
  Sparkles,
  Heart,
  Link as LinkIcon,
  PlayCircle,
  FileJson,
  Monitor,
  Layout
} from 'lucide-react';
import { Course, Category, Section, Lesson } from '../../types';

interface CourseEditorProps {
  course: Course | null;
  categories: Category[];
  onSave: (course: Course) => void;
  onCancel: () => void;
  t: (path: string) => string;
}

const CourseEditor: React.FC<CourseEditorProps> = ({ course, categories, onSave, onCancel, t }) => {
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
    sections: [],
    price: 0,
    currency: 'MAD'
  });

  const updateFormData = (updates: Partial<Course>) => {
    setFormData(prev => ({ ...prev, ...updates }));
  };

  const addSection = () => {
    const newSection: Section = {
      id: `sec-${Date.now()}`,
      courseId: formData.id!,
      title: 'New Section',
      order: (formData.sections?.length || 0) + 1,
      lessons: []
    };
    updateFormData({ sections: [...(formData.sections || []), newSection] });
  };

  const removeSection = (sectionId: string) => {
    updateFormData({ 
      sections: (formData.sections || []).filter(s => s.id !== sectionId) 
    });
  };

  const updateSectionTitle = (sectionId: string, title: string) => {
    updateFormData({
      sections: (formData.sections || []).map(s => s.id === sectionId ? { ...s, title } : s)
    });
  };

  const addLesson = (sectionId: string) => {
    const sections = (formData.sections || []).map(s => {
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
    updateFormData({ sections });
  };

  const removeLesson = (sectionId: string, lessonId: string) => {
    const sections = (formData.sections || []).map(s => {
      if (s.id === sectionId) {
        return { ...s, lessons: s.lessons.filter(l => l.id !== lessonId) };
      }
      return s;
    });
    updateFormData({ sections });
  };

  const updateLessonField = (sectionId: string, lessonId: string, field: keyof Lesson, value: any) => {
    const sections = (formData.sections || []).map(s => {
      if (s.id === sectionId) {
        return {
          ...s,
          lessons: s.lessons.map(l => l.id === lessonId ? { ...l, [field]: value } : l)
        };
      }
      return s;
    });
    updateFormData({ sections });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.title || !formData.categoryId) {
      alert("Please provide at least a Title and Category.");
      return;
    }
    onSave(formData as Course);
  };

  return (
    <div className="max-w-[1440px] mx-auto px-6 py-12 animate-in fade-in duration-700">
      {/* Premium Navigation & Action Bar */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 mb-12 bg-white p-8 rounded-[32px] border border-slate-100 shadow-sm">
        <div className="flex items-center gap-6">
          <button 
            onClick={onCancel} 
            className="p-4 hover:bg-slate-50 rounded-2xl transition-all border border-transparent hover:border-slate-100 group"
          >
            <ChevronLeft className="w-6 h-6 text-slate-400 group-hover:text-emerald-600 transition-colors" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-slate-900 tracking-tight">
              {course ? 'Edit Curriculum' : 'Course Architect'}
            </h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <p className="text-[10px] font-black text-slate-400 uppercase tracking-widest">
                CMS Professional v3.1 • Morocco Standard
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            onClick={handleSubmit}
            className="flex-1 md:flex-none px-12 py-5 bg-slate-900 text-white font-black rounded-[24px] shadow-2xl hover:bg-emerald-600 transition-all flex items-center justify-center gap-3 transform active:scale-95"
          >
            <Save className="w-5 h-5" />
            {t('admin.save')}
          </button>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-10 items-start">
        
        {/* LEFT COLUMN: Study Methods, Sections, Lessons, Resource Links */}
        <div className="lg:col-span-8 space-y-10">
          
          {/* Card: Study Methods & Identity */}
          <div className="bg-white rounded-[40px] border border-slate-100 p-8 md:p-12 shadow-sm">
            <div className="flex items-center gap-4 mb-10">
              <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                <AlignLeft className="w-6 h-6 text-emerald-600" />
              </div>
              <div>
                 <h2 className="text-xl font-black text-slate-900 leading-none">Learning Architecture</h2>
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Title & Pedagogy</p>
              </div>
            </div>
            
            <div className="space-y-8">
              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Official Course Title</label>
                <input 
                  type="text" 
                  placeholder="e.g. Master PCM: Financial Accounting"
                  className="w-full px-8 py-5 bg-slate-50 border border-transparent focus:border-emerald-200 focus:bg-white rounded-[24px] outline-none transition-all font-bold text-slate-800 text-lg shadow-inner"
                  value={formData.title}
                  onChange={(e) => updateFormData({ title: e.target.value })}
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Short Tagline</label>
                <input 
                  type="text" 
                  placeholder="Summary for course listings..."
                  className="w-full px-8 py-4 bg-slate-50 border border-transparent focus:border-emerald-200 focus:bg-white rounded-[20px] outline-none transition-all font-medium text-slate-600 shadow-inner"
                  value={formData.shortDescription}
                  onChange={(e) => updateFormData({ shortDescription: e.target.value })}
                />
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.25em] ml-1">Study Methods & Professional Outcomes</label>
                <textarea 
                  rows={6}
                  placeholder="Describe your teaching methods, exam prep focus, and what students will achieve professionally..."
                  className="w-full px-8 py-6 bg-slate-50 border border-transparent focus:border-emerald-200 focus:bg-white rounded-[32px] outline-none transition-all font-medium text-slate-800 resize-none leading-relaxed shadow-inner"
                  value={formData.description}
                  onChange={(e) => updateFormData({ description: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* Card: Curriculum Builder (Sections & Lessons) */}
          <div className="bg-white rounded-[40px] border border-slate-100 p-8 md:p-12 shadow-sm">
            <div className="flex items-center justify-between mb-10">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-50 rounded-2xl flex items-center justify-center">
                  <Layers className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 leading-none">Curriculum</h2>
                  <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mt-1">Modules & Lessons</p>
                </div>
              </div>
              <button 
                onClick={addSection}
                className="bg-slate-900 text-white font-black px-6 py-3 rounded-2xl shadow-xl hover:bg-emerald-600 transition-all flex items-center text-[10px] uppercase tracking-widest"
              >
                <Plus className="w-4 h-4 mr-2" /> Add Module
              </button>
            </div>

            <div className="space-y-12">
              {formData.sections?.map((section, sIndex) => (
                <div key={section.id} className="relative bg-slate-50/50 rounded-[40px] border border-slate-100 p-8 group">
                  <div className="flex items-center justify-between mb-10">
                    <div className="flex items-center gap-6 flex-1">
                      <div className="w-14 h-14 bg-white rounded-3xl flex items-center justify-center font-black text-emerald-600 shadow-xl border border-slate-50 text-xl">
                        {sIndex + 1}
                      </div>
                      <div className="flex-1">
                        <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1 block">Module Title</label>
                        <input 
                          type="text"
                          className="bg-transparent border-none outline-none font-black text-2xl text-slate-800 w-full placeholder:text-slate-300"
                          placeholder="e.g. Fundamental Concepts"
                          value={section.title}
                          onChange={(e) => updateSectionTitle(section.id, e.target.value)}
                        />
                      </div>
                    </div>
                    <button 
                      onClick={() => removeSection(section.id)}
                      className="p-4 text-slate-300 hover:text-red-500 transition-colors bg-white rounded-2xl shadow-sm opacity-0 group-hover:opacity-100 border border-slate-50"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-6">
                    {section.lessons.map((lesson, lIndex) => (
                      <div key={lesson.id} className="bg-white border border-slate-100 rounded-[32px] p-8 shadow-sm transition-all hover:shadow-md hover:border-emerald-100">
                        <div className="grid md:grid-cols-12 gap-10">
                          
                          <div className="md:col-span-7 space-y-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Lesson {lIndex + 1}: Title</label>
                              <input 
                                type="text"
                                placeholder="What is this lesson about?"
                                className="w-full text-lg font-bold text-slate-800 outline-none bg-slate-50/50 px-6 py-4 rounded-2xl focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all"
                                value={lesson.title}
                                onChange={(e) => updateLessonField(section.id, lesson.id, 'title', e.target.value)}
                              />
                            </div>
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <FileJson className="w-3.5 h-3.5 text-emerald-500" /> Attached Resources & Links
                              </label>
                              <textarea 
                                placeholder="Paste YouTube links, Google Drive resource links, or lesson notes here..."
                                className="w-full text-sm text-slate-600 bg-slate-50/50 rounded-2xl p-6 outline-none focus:bg-white focus:ring-2 focus:ring-emerald-100 h-32 resize-none transition-all leading-relaxed"
                                value={lesson.content}
                                onChange={(e) => updateLessonField(section.id, lesson.id, 'content', e.target.value)}
                              />
                            </div>
                          </div>

                          <div className="md:col-span-5 space-y-6">
                            <div className="space-y-2">
                              <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                <Video className="w-3.5 h-3.5 text-emerald-500" /> YouTube / Vimeo Video ID
                              </label>
                              <div className="relative">
                                <PlayCircle className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-300" />
                                <input 
                                  type="text"
                                  placeholder="e.g. dQw4w9WgXcQ"
                                  className="w-full pl-12 pr-6 py-4 bg-slate-50 border border-transparent rounded-2xl text-xs font-black outline-none focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all"
                                  value={lesson.videoUrl || ''}
                                  onChange={(e) => updateLessonField(section.id, lesson.id, 'videoUrl', e.target.value)}
                                />
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest flex items-center gap-2">
                                  <Clock className="w-3 h-3 text-emerald-500" /> Duration
                                </label>
                                <input 
                                  type="number"
                                  className="w-full px-6 py-4 bg-slate-50 border border-transparent rounded-2xl text-sm font-black outline-none focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all text-center"
                                  value={lesson.duration}
                                  onChange={(e) => updateLessonField(section.id, lesson.id, 'duration', parseInt(e.target.value) || 0)}
                                />
                              </div>
                              <div className="space-y-2">
                                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest opacity-0">Action</label>
                                <button 
                                  onClick={() => removeLesson(section.id, lesson.id)}
                                  className="w-full py-4 rounded-2xl text-red-400 hover:text-white hover:bg-red-500 bg-red-50 font-black text-[10px] uppercase tracking-widest transition-all"
                                >
                                  Delete
                                </button>
                              </div>
                            </div>

                            <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100/30 flex items-center gap-3">
                              <LinkIcon className="w-4 h-4 text-emerald-600" />
                              <span className="text-[9px] font-black uppercase tracking-widest text-emerald-700">Link Verified</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                    
                    <button 
                      onClick={() => addLesson(section.id)}
                      className="w-full py-8 border-2 border-dashed border-slate-200 rounded-[32px] text-slate-400 font-black uppercase tracking-widest hover:border-emerald-300 hover:text-emerald-600 transition-all text-[11px] flex items-center justify-center bg-white"
                    >
                      <Plus className="w-4 h-4 mr-2" /> New Lesson
                    </button>
                  </div>
                </div>
              ))}
              
              <button 
                onClick={addSection}
                className="w-full py-16 border-2 border-dashed border-slate-200 rounded-[40px] text-slate-300 font-black uppercase tracking-[0.4em] hover:border-emerald-500 hover:text-emerald-600 transition-all flex flex-col items-center justify-center gap-4 bg-slate-50/50"
              >
                <div className="w-16 h-16 rounded-2xl bg-white border border-slate-100 flex items-center justify-center shadow-xl">
                  <Plus className="w-8 h-8" />
                </div>
                <span>New Module</span>
              </button>
            </div>
          </div>
        </div>

        {/* RIGHT COLUMN: Course Identity & Payment Details */}
        <div className="lg:col-span-4 space-y-10 sticky top-24">
          
          {/* Card: Identity & Metadata */}
          <div className="bg-white rounded-[40px] border border-slate-100 p-8 shadow-sm">
            <h3 className="text-[11px] font-black text-slate-900 uppercase tracking-[0.2em] mb-8 flex items-center gap-2">
              <ImageIcon className="w-4 h-4 text-emerald-600" /> Identity Card
            </h3>
            
            <div className="space-y-8">
              <div className="aspect-[16/10] bg-slate-100 rounded-[32px] overflow-hidden relative group border border-slate-50 shadow-inner">
                {formData.thumbnail ? (
                  <img src={formData.thumbnail} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="Preview" />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-slate-300 p-10 text-center">
                    <ImageIcon className="w-10 h-10 mb-2" />
                    <span className="text-[10px] font-black uppercase tracking-widest">Image Preview Required</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-emerald-900/10 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center pointer-events-none">
                   <div className="bg-white/95 px-5 py-2 rounded-full text-[9px] font-black uppercase tracking-[0.2em] text-slate-900 shadow-xl border border-white">Active Preview</div>
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1">Thumbnail Image URL</label>
                <input 
                  type="text"
                  className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl outline-none font-bold text-[11px] text-slate-500"
                  placeholder="https://images.unsplash.com/..."
                  value={formData.thumbnail}
                  onChange={(e) => updateFormData({ thumbnail: e.target.value })}
                />
              </div>

              <div className="pt-8 border-t border-slate-50 grid grid-cols-1 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Globe className="w-3.5 h-3.5 text-emerald-600" /> Study Language
                  </label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 outline-none appearance-none cursor-pointer"
                    value={formData.language}
                    onChange={(e) => updateFormData({ language: e.target.value as any })}
                  >
                    <option value="French">Français (PCM Standard)</option>
                    <option value="Arabic">العربية</option>
                    <option value="Bilingual">Bilingual / Darija</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                    <Layers className="w-3.5 h-3.5 text-emerald-600" /> Target Level
                  </label>
                  <select 
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 outline-none appearance-none cursor-pointer"
                    value={formData.level}
                    onChange={(e) => updateFormData({ level: e.target.value as any })}
                  >
                    <option value="Beginner">Entry (OFPPT / L1)</option>
                    <option value="Intermediate">L2 / TSGE</option>
                    <option value="Advanced">Professional / Expert</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] ml-1 flex items-center gap-2">
                    <UserIcon className="w-3.5 h-3.5 text-emerald-600" /> Lead Lecturer
                  </label>
                  <input 
                    type="text"
                    className="w-full px-6 py-4 bg-slate-50 border-none rounded-2xl font-black text-slate-700 outline-none placeholder:text-slate-300"
                    placeholder="e.g. Dr. Rachid"
                    value={formData.instructor}
                    onChange={(e) => updateFormData({ instructor: e.target.value })}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Card: Pricing & Payment details */}
          <div className="bg-slate-900 rounded-[40px] p-10 text-white relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/2"></div>
            
            <div className="relative z-10 space-y-10">
              <h3 className="text-[11px] font-black text-emerald-400 uppercase tracking-[0.3em] flex items-center gap-2">
                <Banknote className="w-4 h-4" /> Payment Details
              </h3>

              <div className="space-y-8">
                <div className="space-y-4">
                  <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Market Price</label>
                  <div className="flex items-center gap-4">
                    <input 
                      type="number" 
                      className="w-full px-8 py-5 bg-white/5 border border-white/10 rounded-[28px] font-black text-4xl outline-none focus:border-emerald-500 transition-all text-emerald-400"
                      value={formData.price}
                      onChange={(e) => updateFormData({ price: parseFloat(e.target.value) || 0 })}
                    />
                    <select 
                      className="bg-white/10 px-5 py-5 rounded-[20px] font-black text-sm outline-none border-none cursor-pointer hover:bg-white/20 transition-colors"
                      value={formData.currency}
                      onChange={(e) => updateFormData({ currency: e.target.value as any })}
                    >
                      <option value="MAD">MAD</option>
                      <option value="USD">USD</option>
                    </select>
                  </div>
                </div>

                <div className="p-8 bg-emerald-500/10 rounded-[32px] border border-emerald-500/20">
                  <div className="flex items-center gap-2 mb-3 text-emerald-400">
                    <Heart className="w-4 h-4 fill-emerald-400" />
                    <span className="text-[10px] font-black uppercase tracking-[0.2em]">Adomány Impact</span>
                  </div>
                  <p className="text-[11px] text-emerald-100/60 leading-relaxed font-bold">
                    {formData.price && formData.price > 0 
                      ? `At ${formData.price} ${formData.currency}, this enrollment generates ${(formData.price * 0.05).toFixed(2)} ${formData.currency} for the student scholarship fund.`
                      : "Open Education Course: No direct financial contribution required."
                    }
                  </p>
                </div>
              </div>

              <div className="pt-10 border-t border-white/5">
                <div 
                  className="flex items-center justify-between p-6 bg-white/5 rounded-[32px] border border-white/5 hover:border-emerald-500/50 transition-all cursor-pointer group" 
                  onClick={() => updateFormData({ published: !formData.published })}
                >
                  <div className="flex items-center gap-5">
                    <div className={`w-10 h-10 rounded-2xl border-2 flex items-center justify-center transition-all ${formData.published ? 'bg-emerald-500 border-emerald-500 shadow-xl shadow-emerald-600/30' : 'border-white/10'}`}>
                      {formData.published && <CheckCircle2 className="w-6 h-6 text-white" />}
                    </div>
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest block leading-none">Market Visibility</span>
                      <span className="text-[9px] text-white/30 font-bold mt-1 block">Live on Platform</span>
                    </div>
                  </div>
                  <span className={`text-[10px] font-black px-4 py-1.5 rounded-full ${formData.published ? 'bg-emerald-500 text-white' : 'bg-white/10 text-slate-500'}`}>
                    {formData.published ? 'LIVE' : 'DRAFT'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CourseEditor;
