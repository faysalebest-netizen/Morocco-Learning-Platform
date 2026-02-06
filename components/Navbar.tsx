
import React, { useState } from 'react';
import { BookOpen, User as UserIcon, LogOut, Menu, X, LayoutDashboard, Settings } from 'lucide-react';
import { User, UserRole } from '../types';

interface NavbarProps {
  user: User | null;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ user, onLogout, onNavigate, currentPage }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center cursor-pointer" onClick={() => onNavigate('home')}>
            <BookOpen className="h-8 w-8 text-emerald-600" />
            <span className="ml-2 text-xl font-bold bg-gradient-to-r from-emerald-600 to-teal-700 bg-clip-text text-transparent">
              MoroccoEdu
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-6">
            <button 
              onClick={() => onNavigate('catalog')}
              className={`px-3 py-2 text-sm font-medium ${currentPage === 'catalog' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600 transition-colors'}`}
            >
              Courses
            </button>
            
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === UserRole.STUDENT && (
                  <button 
                    onClick={() => onNavigate('dashboard')}
                    className={`px-3 py-2 text-sm font-medium flex items-center ${currentPage === 'dashboard' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'}`}
                  >
                    <LayoutDashboard className="w-4 h-4 mr-1" />
                    My Learning
                  </button>
                )}
                {user.role === UserRole.ADMIN && (
                  <button 
                    onClick={() => onNavigate('admin')}
                    className={`px-3 py-2 text-sm font-medium flex items-center ${currentPage === 'admin' ? 'text-emerald-600' : 'text-gray-600 hover:text-emerald-600'}`}
                  >
                    <Settings className="w-4 h-4 mr-1" />
                    Admin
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
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <button 
                  onClick={() => onNavigate('login')}
                  className="text-gray-600 hover:text-emerald-600 font-medium px-4 py-2"
                >
                  Log in
                </button>
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-emerald-600 text-white px-5 py-2 rounded-full font-medium hover:bg-emerald-700 transition-all shadow-md hover:shadow-lg"
                >
                  Join for free
                </button>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-gray-500 hover:text-gray-600 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 pb-3 pt-2">
          <div className="space-y-1 px-4">
            <button 
              onClick={() => { onNavigate('catalog'); setIsOpen(false); }}
              className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
            >
              Explore Courses
            </button>
            {user ? (
              <>
                <button 
                  onClick={() => { onNavigate(user.role === UserRole.ADMIN ? 'admin' : 'dashboard'); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                >
                  {user.role === UserRole.ADMIN ? 'Admin Dashboard' : 'My Dashboard'}
                </button>
                <button 
                  onClick={() => { onNavigate('profile'); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-gray-700 hover:bg-emerald-50 hover:text-emerald-600"
                >
                  My Profile
                </button>
                <button 
                  onClick={() => { onLogout(); setIsOpen(false); }}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-red-600 hover:bg-red-50"
                >
                  Sign Out
                </button>
              </>
            ) : (
              <button 
                onClick={() => { onNavigate('login'); setIsOpen(false); }}
                className="block w-full text-left px-3 py-2 text-base font-medium text-emerald-600"
              >
                Log In / Register
              </button>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
