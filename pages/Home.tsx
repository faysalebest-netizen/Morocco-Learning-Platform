
import React from 'react';
import { Search, ChevronRight, Calculator, Briefcase, Languages as LangIcon } from 'lucide-react';
import { Category, Course } from '../types';
import CourseCard from '../components/CourseCard';

interface HomeProps {
  categories: Category[];
  featuredCourses: Course[];
  onCourseClick: (id: string) => void;
  onNavigate: (page: string) => void;
  // Added translation function prop
  t: (path: string) => string;
}

// Added t to the destructured props
const Home: React.FC<HomeProps> = ({ categories, featuredCourses, onCourseClick, onNavigate, t }) => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative bg-emerald-900 text-white py-20 px-4 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="grid grid-cols-12 h-full">
            {[...Array(12)].map((_, i) => (
              <div key={i} className="border-l border-white/20 h-full"></div>
            ))}
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              {t('home.heroTitle').split(' ').map((word, i, arr) => (
                <React.Fragment key={i}>
                  {i === arr.length - 2 ? <><br/>{word} </> : word + ' '}
                </React.Fragment>
              ))}
            </h1>
            <p className="text-lg md:text-xl text-emerald-100/80 mb-8 max-w-lg">
              {t('home.heroSub')}
            </p>
            <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
              <button 
                onClick={() => onNavigate('catalog')}
                className="bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold py-4 px-8 rounded-lg transition-all transform hover:scale-105 shadow-xl"
              >
                {t('home.browse')}
              </button>
              <button 
                onClick={() => onNavigate('catalog')}
                className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold py-4 px-8 rounded-lg transition-all border border-white/20"
              >
                Learn More
              </button>
            </div>
          </div>
          
          <div className="hidden md:block">
            <div className="relative">
              <img 
                src="https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&q=80&w=800" 
                alt="Student studying" 
                className="rounded-2xl shadow-2xl border-4 border-emerald-800/50"
              />
              <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl text-emerald-900 flex items-center space-x-4 animate-bounce-subtle">
                <div className="bg-emerald-100 p-3 rounded-full">
                  <Calculator className="w-8 h-8 text-emerald-600" />
                </div>
                <div>
                  <p className="font-bold text-2xl">PCM</p>
                  <p className="text-sm opacity-70">Accounting Standards</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 mb-2">{t('home.topCategories')}</h2>
              <p className="text-slate-500">Explore courses by your field of interest</p>
            </div>
            <button className="text-emerald-600 font-bold flex items-center hover:underline">
              View all <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {categories.map((cat) => (
              <div key={cat.id} className="p-8 rounded-2xl border border-gray-100 bg-gray-50 hover:bg-white hover:border-emerald-200 hover:shadow-lg transition-all cursor-pointer group">
                <div className="bg-white w-14 h-14 rounded-xl flex items-center justify-center shadow-sm mb-6 group-hover:bg-emerald-600 transition-colors">
                  {cat.icon === 'Calculator' && <Calculator className="w-7 h-7 text-emerald-600 group-hover:text-white" />}
                  {cat.icon === 'Briefcase' && <Briefcase className="w-7 h-7 text-emerald-600 group-hover:text-white" />}
                  {cat.icon === 'Languages' && <LangIcon className="w-7 h-7 text-emerald-600 group-hover:text-white" />}
                </div>
                <h3 className="text-xl font-bold text-slate-800 mb-3">{cat.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{cat.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Courses */}
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold text-slate-900 mb-10 text-center">{t('home.featured')}</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {featuredCourses.map((course) => (
              <CourseCard key={course.id} course={course} onClick={onCourseClick} />
            ))}
          </div>
        </div>
      </section>
      
      {/* Testimonial / Trust */}
      <section className="bg-emerald-50 py-16 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl font-bold text-slate-800 mb-8 italic">"L'excellence pédagogique au service de l'étudiant marocain."</h2>
          <div className="flex items-center justify-center space-x-6">
            <img src="https://picsum.photos/seed/p1/50/50" className="rounded-full w-12 h-12" alt="Avatar" />
            <div className="text-left">
              <p className="font-bold">Youssef Ait Idir</p>
              <p className="text-slate-500 text-sm">Lauréat OFPPT - TSGE</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
