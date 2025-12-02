import React from 'react';
import { ViewState } from '../types';
import { APP_DATA } from '../constants';
import { Home, Brain, BookOpen, Menu, X } from 'lucide-react';

interface SidebarProps {
  currentView: ViewState;
  onNavigate: (view: ViewState) => void;
  visitedModules: Set<string>;
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onNavigate, visitedModules, isOpen, onClose }) => {
  const totalModules = Object.keys(APP_DATA).length;
  const progressPercent = Math.round((visitedModules.size / totalModules) * 100);

  const handleNavClick = (view: string) => {
    onNavigate(view);
    if (window.innerWidth < 768) {
      onClose();
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-20 md:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar Container */}
      <nav className={`
        fixed md:relative z-30 w-72 h-full bg-[#3A5A40] text-white flex flex-col shadow-xl transition-transform duration-300 ease-in-out
        ${isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'}
      `}>
        {/* Header */}
        <div className="p-6 border-b border-[#A3B18A]/30 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-wide">🇮🇹 Italiano</h1>
            <p className="text-sm font-normal text-[#DAD7CD]">para el Día a Día</p>
          </div>
          <button onClick={onClose} className="md:hidden text-white/80 hover:text-white">
            <X size={24} />
          </button>
        </div>

        {/* Navigation List */}
        <div className="flex-1 overflow-y-auto py-4">
          <ul className="space-y-1">
            <li>
              <button
                onClick={() => handleNavClick('home')}
                className={`w-full text-left px-6 py-3 flex items-center transition-colors border-l-4 ${
                  currentView === 'home' 
                    ? 'bg-[#588157] border-[#D4A373] font-semibold' 
                    : 'hover:bg-[#588157]/50 border-transparent text-[#DAD7CD]'
                }`}
              >
                <Home size={18} className="mr-3" />
                Inicio / Dashboard
              </button>
            </li>
            
            <div className="my-2 px-6 text-xs font-bold text-[#A3B18A] uppercase tracking-wider">Módulos</div>

            {Object.keys(APP_DATA).map((key) => {
              const item = APP_DATA[key];
              const isVisited = visitedModules.has(key);
              return (
                <li key={key}>
                  <button
                    onClick={() => handleNavClick(key)}
                    className={`w-full text-left px-6 py-3 flex items-center transition-colors border-l-4 ${
                      currentView === key 
                        ? 'bg-[#588157] border-[#D4A373] font-semibold' 
                        : 'hover:bg-[#588157]/50 border-transparent text-[#DAD7CD]'
                    }`}
                  >
                    <BookOpen size={16} className={`mr-3 ${isVisited ? 'text-[#D4A373]' : 'text-[#A3B18A]'}`} />
                    {item.title}
                  </button>
                </li>
              );
            })}

            <div className="my-2 px-6 text-xs font-bold text-[#A3B18A] uppercase tracking-wider">Práctica</div>

            <li>
              <button
                onClick={() => handleNavClick('quiz')}
                className={`w-full text-left px-6 py-3 flex items-center transition-colors border-l-4 ${
                  currentView === 'quiz' 
                    ? 'bg-[#588157] border-[#D4A373] font-semibold' 
                    : 'hover:bg-[#588157]/50 border-transparent text-[#DAD7CD]'
                }`}
              >
                <Brain size={18} className="mr-3" />
                Test de Vocabulario
              </button>
            </li>
          </ul>
        </div>

        {/* Progress Footer */}
        <div className="p-6 bg-[#344E41] mt-auto">
          <div className="flex justify-between items-end mb-2">
            <p className="text-xs text-[#DAD7CD] font-medium">Progreso de sesión</p>
            <span className="text-xs text-[#D4A373] font-bold">{progressPercent}%</span>
          </div>
          <div className="w-full bg-[#588157] rounded-full h-2.5 overflow-hidden">
            <div 
              className="bg-[#D4A373] h-2.5 rounded-full transition-all duration-500" 
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
          <p className="text-xs text-center mt-2 text-[#DAD7CD]/80">{visitedModules.size}/{totalModules} Temas explorados</p>
        </div>
      </nav>
    </>
  );
};