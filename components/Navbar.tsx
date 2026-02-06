
import React, { useState } from 'react';
import { BookOpen, User as UserIcon, LogOut, Menu, X, LayoutDashboard, Settings, Globe } from 'lucide-react';
import { User, UserRole, LanguageCode } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
  currentLang: LanguageCode;
  onLangChange: (lang: LanguageCode) => void;
  t: (path: string) => string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate, currentPage, currentLang, onLangChange, t }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const languages: { code: LanguageCode, label: string }[] = [
    { code: 'en', label: 'English' },
    { code: 'fr', label: 'Français' },
    { code: 'ar', label: 'العربية' }
  ];

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <BookOpen className={`h-8 w-8 text-emerald-600 ${currentLang === 'ar' ? 'ml-2' : 'mr-2'}`} />
            <span className="ml-2 text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
              MoroccoEdu
            </span>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('catalog')}
              className={`px-3 py-2 text-sm font-medium ${currentPage === 'catalog' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600 transition-colors'}`}
            >
              {t('nav.courses')}
            </button>
            
            {/* Language Switcher */}
            <div className="relative">
              <button 
                onClick={() => setLangOpen(!langOpen)}
                className="flex items-center text-gray-600 hover:text-emerald-600 px-3 py-2 text-sm font-medium transition-colors"
              >
                <Globe className={`w-4 h-4 ${currentLang === 'ar' ? 'ml-1' : 'mr-1'}`} />
                {languages.find(l => l.code === currentLang)?.label}
              </button>
              {langOpen && (
                <div className="absolute right-0 mt-2 w-32 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                  {languages.map(lang => (
                    <button
                      key={lang.code}
                      onClick={() => { onLangChange(lang.code); setLangOpen(false); }}
                      className={`w-full text-left px-4 py-2 text-sm hover:bg-emerald-50 transition-colors ${currentLang === lang.code ? 'text-emerald-600 font-bold' : 'text-gray-600'}`}
                    >
                      {lang.label}
                    </button>
                  ))}
                </div>
              )}
            </div>

            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === UserRole.STUDENT && (
                  <button 
                    onClick={() => onNavigate('dashboard')}
                    className={`px-3 py-2 text-sm font-medium flex items-center ${currentPage === 'dashboard' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'}`}
                  >
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    {t('nav.dashboard')}
                  </button>
                )}
                {user.role === UserRole.ADMIN && (
                  <button 
                    onClick={() => onNavigate('admin')}
                    className={`px-3 py-2 text-sm font-medium flex items-center ${currentPage === 'admin' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'}`}
                  >
                    <Settings className="w-4 h-4 mr-1" />
                    {t('nav.admin')}
                  </button>
                )}
                <button 
                  onClick={() => onNavigate('profile')}
                  className={`flex items-center space-x-2 px-2 py-1 rounded-lg transition-colors ${currentPage === 'profile' ? 'bg-emerald-50 text-emerald-600' : 'text-gray-600 hover:bg-gray-50'}`}
                >
                  <div className="h-8 w-8 rounded-full bg-emerald-100 flex items-center justify-center border border-emerald-200">
                    <UserIcon className="h-5 w-5 text-emerald-700" />
                  </div>
                  <span className="text-sm font-medium hidden lg:block">{user.name}</span>
                </button>
                <button 
                  onClick={onLogout}
                  className="p-2 text-gray-400 hover:text-red-500 transition-colors"
                  title={t('nav.logout')}
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button onClick={() => onNavigate('login')} className="text-gray-600 hover:text-emerald-600 font-medium px-4 py-2">
                  {t('nav.login')}
                </button>
                <button onClick={() => onNavigate('login')} className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all shadow-md">
                  {t('nav.join')}
                </button>
              </div>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-500 hover:text-gray-600 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu Simplified for length */}
    </nav>
  );
};

export default Navbar;
