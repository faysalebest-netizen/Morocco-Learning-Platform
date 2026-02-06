
export enum UserRole {
  ADMIN = 'ADMIN',
  STUDENT = 'STUDENT'
}

export type LanguageCode = 'en' | 'fr' | 'ar';

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar?: string;
}

export interface Category {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export interface Lesson {
  id: string;
  sectionId: string;
  title: string;
  content: string; // Markdown/HTML content
  videoUrl?: string; // YouTube ID or URL
  duration: number; // in minutes
  order: number;
}

export interface Section {
  id: string;
  courseId: string;
  title: string;
  order: number;
  lessons: Lesson[];
}

export interface Course {
  id: string;
  categoryId: string;
  title: string;
  shortDescription: string;
  description: string;
  instructor: string;
  thumbnail: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  language: 'French' | 'Arabic' | 'Bilingual';
  published: boolean;
  sections: Section[];
  rating: number;
  studentsCount: number;
  price?: number;
  currency?: 'MAD' | 'USD';
}

export interface Progress {
  userId: string;
  courseId: string;
  completedLessonIds: string[];
  lastAccessedLessonId?: string;
  updatedAt: number;
}

export interface ForumThread {
  id: string;
  courseId: string;
  userId: string;
  userName: string;
  title: string;
  content: string;
  createdAt: number;
}

export interface ForumComment {
  id: string;
  threadId: string;
  userId: string;
  userName: string;
  userRole: UserRole;
  content: string;
  createdAt: number;
}
