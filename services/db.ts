
import { Course, Category, User, UserRole, Progress, Section, Lesson, ForumThread, ForumComment } from '../types';

const STORAGE_KEY = 'morocco_learning_db';

interface DBState {
  users: User[];
  courses: Course[];
  categories: Category[];
  progress: Progress[];
  forumThreads: ForumThread[];
  forumComments: ForumComment[];
  currentUser: User | null;
}

const INITIAL_CATEGORIES: Category[] = [
  { id: 'cat1', name: 'Accounting (Comptabilité)', description: 'General, Financial, and Analytical accounting for the Moroccan system.', icon: 'Calculator' },
  { id: 'cat2', name: 'Business & Management', description: 'Entrepreneurship and Business Administration concepts.', icon: 'Briefcase' },
  { id: 'cat3', name: 'Languages', description: 'French and Arabic for professional and academic contexts.', icon: 'Languages' },
];

const INITIAL_COURSES: Course[] = [
  {
    id: 'course1',
    categoryId: 'cat1',
    title: 'Comptabilité Générale - Le Plan Comptable Marocain',
    shortDescription: 'Maîtrisez les bases de la comptabilité selon les normes marocaines.',
    description: 'Ce cours complet couvre les principes fondamentaux de la comptabilité générale au Maroc, du journal aux états de synthèse (Bilan, CPC). Idéal pour les étudiants OFPPT et TSGE.',
    instructor: 'Pr. Ahmed El Amrani',
    thumbnail: 'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    language: 'French',
    published: true,
    rating: 4.8,
    studentsCount: 1240,
    sections: [
      {
        id: 'sec1',
        courseId: 'course1',
        title: 'Introduction et Principes Fondamentaux',
        order: 1,
        lessons: [
          { id: 'l1', sectionId: 'sec1', title: 'Le Plan Comptable Marocain (PCM)', content: 'Le PCM est le cadre normatif...', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: 15, order: 1 },
          { id: 'l2', sectionId: 'sec1', title: 'Le concept de Bilan', content: 'Le bilan est une photographie du patrimoine...', videoUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ', duration: 20, order: 2 },
        ]
      },
      {
        id: 'sec2',
        courseId: 'course1',
        title: 'Les Opérations Courantes',
        order: 2,
        lessons: [
          { id: 'l3', sectionId: 'sec2', title: 'Les Achats et Ventes', content: 'Comptabilisation des factures...', duration: 25, order: 1 },
          { id: 'l4', sectionId: 'sec2', title: 'La TVA au Maroc', content: 'Mécanisme de la TVA récupérable et facturée...', duration: 30, order: 2 },
        ]
      }
    ]
  },
  {
    id: 'course2',
    categoryId: 'cat2',
    title: 'Entrepreneuriat : Créer sa Startup au Maroc',
    shortDescription: 'Guide complet pour lancer votre projet du Business Plan au registre de commerce.',
    description: 'Apprenez les étapes juridiques et stratégiques pour entreprendre au Maroc : Statut auto-entrepreneur, SARL, Business Model Canvas, et financement.',
    instructor: 'Sara Bennani',
    thumbnail: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?auto=format&fit=crop&q=80&w=800',
    level: 'Beginner',
    language: 'Bilingual',
    published: true,
    rating: 4.9,
    studentsCount: 850,
    sections: [
      {
        id: 'sec3',
        courseId: 'course2',
        title: 'Idéation et Validation',
        order: 1,
        lessons: [
          { id: 'l5', sectionId: 'sec3', title: 'Trouver une idée de projet rentable', content: 'Analyse du marché marocain...', duration: 12, order: 1 },
        ]
      }
    ]
  }
];

const INITIAL_USERS: User[] = [
  { id: 'admin1', name: 'Admin Morocco', email: 'admin@example.com', role: UserRole.ADMIN },
  { id: 'student1', name: 'Mohamed Ali', email: 'student@example.com', role: UserRole.STUDENT }
];

class DB {
  private state: DBState;

  constructor() {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      this.state = JSON.parse(saved);
    } else {
      this.state = {
        users: INITIAL_USERS,
        courses: INITIAL_COURSES,
        categories: INITIAL_CATEGORIES,
        progress: [],
        forumThreads: [
          { 
            id: 't1', 
            courseId: 'course1', 
            userId: 'student1', 
            userName: 'Mohamed Ali', 
            title: 'Question sur la TVA de 20%', 
            content: 'Est-ce que le taux de 20% s\'applique à tous les types de services au Maroc ?',
            createdAt: Date.now() - 86400000 
          }
        ],
        forumComments: [
          {
            id: 'c1',
            threadId: 't1',
            userId: 'admin1',
            userName: 'Admin Morocco',
            userRole: UserRole.ADMIN,
            content: 'Le taux normal est effectivement de 20%, mais il existe des taux réduits (7%, 10%, 14%) pour certains produits et services spécifiques.',
            createdAt: Date.now() - 43200000
          }
        ],
        currentUser: null
      };
      this.save();
    }
  }

  private save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
  }

  // --- Auth ---
  getCurrentUser() { return this.state.currentUser; }
  login(email: string) {
    const user = this.state.users.find(u => u.email === email);
    if (user) {
      this.state.currentUser = user;
      this.save();
      return user;
    }
    return null;
  }
  logout() {
    this.state.currentUser = null;
    this.save();
  }

  // --- Courses ---
  getCourses() { return this.state.courses.filter(c => c.published); }
  getAllCourses() { return this.state.courses; }
  getCourseById(id: string) { return this.state.courses.find(c => c.id === id); }
  
  saveCourse(course: Course) {
    const index = this.state.courses.findIndex(c => c.id === course.id);
    if (index > -1) this.state.courses[index] = course;
    else this.state.courses.push(course);
    this.save();
  }

  deleteCourse(id: string) {
    this.state.courses = this.state.courses.filter(c => c.id !== id);
    this.save();
  }

  // --- Categories ---
  getCategories() { return this.state.categories; }
  
  // --- Progress ---
  getProgress(userId: string, courseId: string) {
    return this.state.progress.find(p => p.userId === userId && p.courseId === courseId);
  }

  markLessonComplete(userId: string, courseId: string, lessonId: string) {
    let prog = this.getProgress(userId, courseId);
    if (!prog) {
      prog = { userId, courseId, completedLessonIds: [], updatedAt: Date.now() };
      this.state.progress.push(prog);
    }
    if (!prog.completedLessonIds.includes(lessonId)) {
      prog.completedLessonIds.push(lessonId);
    }
    prog.lastAccessedLessonId = lessonId;
    prog.updatedAt = Date.now();
    this.save();
    return prog;
  }

  // --- Forum ---
  getThreadsByCourse(courseId: string) {
    return this.state.forumThreads.filter(t => t.courseId === courseId).sort((a, b) => b.createdAt - a.createdAt);
  }

  getCommentsByThread(threadId: string) {
    return this.state.forumComments.filter(c => c.threadId === threadId).sort((a, b) => a.createdAt - b.createdAt);
  }

  createThread(thread: ForumThread) {
    this.state.forumThreads.push(thread);
    this.save();
    return thread;
  }

  createComment(comment: ForumComment) {
    this.state.forumComments.push(comment);
    this.save();
    return comment;
  }

  getUsers() { return this.state.users; }
  getAllProgress() { return this.state.progress; }
}

export const db = new DB();
