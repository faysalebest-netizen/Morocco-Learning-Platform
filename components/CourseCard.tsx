
import React from 'react';
import { Star, PlayCircle, BookOpen, Clock } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onClick: (courseId: string) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  const formattedPrice = course.price 
    ? (course.currency === 'MAD' ? `${course.price} DH` : `$${course.price}`)
    : 'Free Access';

  const totalLessons = course.sections.reduce((acc, s) => acc + s.lessons.length, 0);
  const totalDuration = course.sections.reduce((acc, s) => 
    acc + s.lessons.reduce((lAcc, l) => lAcc + l.duration, 0), 0
  );

  return (
    <div 
      onClick={() => onClick(course.id)}
      className="bg-white rounded-xl overflow-hidden border border-slate-200 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 group cursor-pointer flex flex-col h-full"
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/9] overflow-hidden bg-slate-100">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
           <div className="bg-white/90 backdrop-blur p-3 rounded-full shadow-lg transform scale-75 group-hover:scale-100 transition-all duration-300">
              <PlayCircle className="w-8 h-8 text-emerald-600 fill-emerald-600/10" />
           </div>
        </div>
        
        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-2">
          <span className="bg-slate-900/90 backdrop-blur-md text-white px-2 py-1 rounded text-[10px] font-black uppercase tracking-wider">
            {course.level}
          </span>
        </div>
      </div>
      
      {/* Content Body */}
      <div className="p-5 flex flex-col flex-1">
        {/* Title */}
        <h3 className="font-bold text-[15px] text-slate-900 leading-snug mb-1 line-clamp-2 min-h-[42px] group-hover:text-emerald-700 transition-colors">
          {course.title}
        </h3>
        
        {/* Instructor */}
        <p className="text-[11px] font-medium text-slate-500 mb-2 truncate">
          {course.instructor}
        </p>
        
        {/* Rating & Social Proof */}
        <div className="flex items-center mb-3 gap-1">
          <span className="text-sm font-black text-amber-700">{course.rating.toFixed(1)}</span>
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star 
                key={i} 
                className={`w-3 h-3 ${i < Math.floor(course.rating) ? 'fill-amber-400 text-amber-400' : 'text-gray-200'}`} 
              />
            ))}
          </div>
          <span className="text-[10px] font-medium text-slate-400">({course.studentsCount.toLocaleString()})</span>
        </div>

        {/* Stats Strip */}
        <div className="flex items-center gap-3 text-[10px] font-bold text-slate-400 mb-4 pb-4 border-b border-slate-100 uppercase tracking-tighter">
          <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
            <Clock className="w-3 h-3 mr-1 text-slate-400" />
            {totalDuration} mins
          </div>
          <div className="flex items-center bg-slate-50 px-2 py-1 rounded">
            <BookOpen className="w-3 h-3 mr-1 text-slate-400" />
            {totalLessons} lessons
          </div>
          <div className="ml-auto text-emerald-600 font-black">
            {course.language}
          </div>
        </div>
        
        {/* Price Section */}
        <div className="mt-auto flex items-end justify-between">
          <div className="flex flex-col">
            <span className="text-[9px] font-black text-slate-400 uppercase tracking-widest leading-none mb-1">Price</span>
            <div className="text-xl font-black text-slate-900 tracking-tight leading-none">
              {formattedPrice}
            </div>
          </div>
          <div className="h-8 w-8 rounded-lg bg-emerald-50 flex items-center justify-center group-hover:bg-emerald-600 transition-colors">
            <ChevronRight className="w-4 h-4 text-emerald-600 group-hover:text-white transition-colors" />
          </div>
        </div>
      </div>
    </div>
  );
};

// Helper for the icon used in the card
import { ChevronRight } from 'lucide-react';

export default CourseCard;
