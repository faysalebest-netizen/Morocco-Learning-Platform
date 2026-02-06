
import React, { useState } from 'react';
import { Search, Filter, SlidersHorizontal, ChevronDown, Sparkles } from 'lucide-react';
import { Category, Course, LanguageCode } from '../types';
import CourseCard from '../components/CourseCard';

interface CatalogProps {
  courses: Course[];
  categories: Category[];
  onCourseClick: (id: string) => void;
  t: (path: string) => string;
  lang: LanguageCode;
}

const Catalog: React.FC<CatalogProps> = ({ courses, categories, onCourseClick, t, lang }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedLevel, setSelectedLevel] = useState<string>('all');

  const filteredCourses = courses.filter(course => {
    const matchesSearch = course.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                         course.instructor.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || course.categoryId === selectedCategory;
    const matchesLevel = selectedLevel === 'all' || course.level === selectedLevel;
    return matchesSearch && matchesCategory && matchesLevel;
  });

  const isRtl = lang === 'ar';

  return (
    <div className="bg-[#fcfdfe] min-h-screen">
      {/* Search & Intro Hero */}
      <div className="bg-white border-b border-gray-100 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div className="max-w-xl">
              <div className="inline-flex items-center space-x-2 bg-emerald-50 text-emerald-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4">
                <Sparkles className="w-3 h-3" />
                <span>Verified Moroccan Curriculum</span>
              </div>
              <h1 className="text-4xl font-extrabold text-slate-900 mb-3 tracking-tight">{t('catalog.title')}</h1>
              <p className="text-slate-500 text-lg leading-relaxed">{t('catalog.subtitle')}</p>
            </div>
            
            <div className="w-full md:w-96 relative">
              <Search className={`absolute ${isRtl ? 'right-4' : 'left-4'} top-1/2 -translate-y-1/2 text-slate-400 w-5 h-5`} />
              <input 
                type="text" 
                placeholder={t('catalog.searchPlaceholder')}
                className={`w-full ${isRtl ? 'pr-12 pl-4' : 'pl-12 pr-4'} py-4 bg-slate-50 border border-transparent focus:bg-white focus:border-emerald-200 rounded-2xl outline-none transition-all shadow-sm`}
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Modern Filter Strip */}
      <div className="sticky top-16 z-40 bg-white/80 backdrop-blur-md border-b border-gray-100 py-4 shadow-[0_4px_20px_-10px_rgba(0,0,0,0.05)]">
        <div className="max-w-7xl mx-auto px-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0 scrollbar-hide">
            <button 
              onClick={() => setSelectedCategory('all')}
              className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === 'all' ? 'bg-slate-900 text-white shadow-lg' : 'bg-white text-slate-600 border border-gray-100 hover:border-slate-200'}`}
            >
              {t('catalog.allCategories')}
            </button>
            {categories.map(cat => (
              <button 
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full text-sm font-bold whitespace-nowrap transition-all ${selectedCategory === cat.id ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-600/20' : 'bg-white text-slate-600 border border-gray-100 hover:border-slate-200'}`}
              >
                {cat.name.split(' (')[0]}
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <div className="flex items-center text-xs font-bold text-slate-400 uppercase tracking-widest mr-2">
              <SlidersHorizontal className="w-3.5 h-3.5 mr-2" />
              {t('catalog.filterBy')}
            </div>
            <select 
              value={selectedLevel}
              onChange={(e) => setSelectedLevel(e.target.value)}
              className="bg-slate-50 border-none px-4 py-2 rounded-xl text-sm font-bold text-slate-700 focus:ring-2 focus:ring-emerald-500 outline-none cursor-pointer"
            >
              <option value="all">{t('catalog.allLevels')}</option>
              <option value="Beginner">{t('common.beginner')}</option>
              <option value="Intermediate">{t('common.intermediate')}</option>
              <option value="Advanced">{t('common.advanced')}</option>
            </select>
          </div>
        </div>
      </div>

      {/* Main Course Feed */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        {filteredCourses.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {filteredCourses.map(course => (
              <CourseCard key={course.id} course={course} onClick={onCourseClick} />
            ))}
          </div>
        ) : (
          <div className="text-center py-32">
            <div className="w-24 h-24 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-10 h-10 text-slate-300" />
            </div>
            <h3 className="text-2xl font-bold text-slate-800 mb-2">No results found</h3>
            <p className="text-slate-500 mb-8 max-w-sm mx-auto">Try adjusting your filters or search terms to find what you're looking for.</p>
            <button 
              onClick={() => { setSearchTerm(''); setSelectedCategory('all'); setSelectedLevel('all'); }} 
              className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-bold hover:bg-emerald-700 transition-all shadow-xl shadow-emerald-600/20"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Catalog;
