
import React from 'react';
import { Star, Users, Clock, Languages } from 'lucide-react';
import { Course } from '../types';

interface CourseCardProps {
  course: Course;
  onClick: (courseId: string) => void;
}

const CourseCard: React.FC<CourseCardProps> = ({ course, onClick }) => {
  return (
    <div 
      onClick={() => onClick(course.id)}
      className="bg-white rounded-xl overflow-hidden border border-gray-200 hover:shadow-xl transition-all group cursor-pointer"
    >
      <div className="relative h-44 overflow-hidden">
        <img 
          src={course.thumbnail} 
          alt={course.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex space-x-2">
          <span className="bg-white/90 backdrop-blur-sm px-2 py-1 rounded text-[10px] font-bold text-slate-800 uppercase tracking-wider">
            {course.level}
          </span>
          <span className="bg-emerald-600 px-2 py-1 rounded text-[10px] font-bold text-white uppercase tracking-wider">
            {course.language}
          </span>
        </div>
      </div>
      
      <div className="p-5">
        <h3 className="font-bold text-lg text-slate-800 leading-tight mb-2 line-clamp-2 h-14">
          {course.title}
        </h3>
        <p className="text-sm text-slate-500 mb-4 line-clamp-2 italic">
          {course.instructor}
        </p>
        
        <div className="flex items-center mb-4 space-x-1">
          <span className="text-sm font-bold text-amber-500">{course.rating.toFixed(1)}</span>
          {[...Array(5)].map((_, i) => (
            <Star 
              key={i} 
              className={`w-3.5 h-3.5 ${i < Math.floor(course.rating) ? 'fill-amber-500 text-amber-500' : 'text-gray-300'}`} 
            />
          ))}
          <span className="text-xs text-slate-400 ml-2">({course.studentsCount})</span>
        </div>
        
        <div className="flex items-center justify-between pt-4 border-t border-gray-100">
          <div className="flex items-center text-xs text-slate-500">
            <Users className="w-3.5 h-3.5 mr-1" />
            <span>Students</span>
          </div>
          <button className="text-emerald-600 font-bold text-sm hover:underline">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default CourseCard;
