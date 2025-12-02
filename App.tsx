import React, { useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { Dashboard } from './components/Dashboard';
import { Quiz } from './components/Quiz';
import { FlipCard } from './components/FlipCard';
import { APP_DATA } from './constants';
import { ViewState } from './types';
import { Menu } from 'lucide-react';

function App() {
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [visitedModules, setVisitedModules] = useState<Set<string>>(new Set());
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const handleNavigate = (view: ViewState) => {
    setCurrentView(view);
    if (view !== 'home' && view !== 'quiz') {
      setVisitedModules(prev => new Set(prev).add(view));
    }
    // Scroll to top of main content
    const mainContent = document.getElementById('main-content');
    if (mainContent) mainContent.scrollTop = 0;
  };

  const renderContent = () => {
    if (currentView === 'home') {
      return <Dashboard />;
    }
    
    if (currentView === 'quiz') {
      return <Quiz />;
    }

    const category = APP_DATA[currentView];
    if (!category) return <div>Contenido no encontrado</div>;

    return (
      <div className="max-w-6xl mx-auto animate-fade-in">
        <div className="mb-8 border-b border-gray-200 pb-4">
          <h2 className="text-3xl font-bold text-[#3A5A40] mb-2">{category.title}</h2>
          <p className="text-gray-600 text-lg">{category.desc}</p>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 pb-8">
          {category.items.map((item, index) => (
            <FlipCard key={index} item={item} />
          ))}
        </div>
      </div>
    );
  };

  return (
    <div className="flex h-screen bg-[#FDFBF7] text-gray-800 font-sans overflow-hidden">
      <Sidebar 
        currentView={currentView} 
        onNavigate={handleNavigate} 
        visitedModules={visitedModules}
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col h-full overflow-hidden relative">
        {/* Mobile Header */}
        <header className="md:hidden bg-[#3A5A40] text-white p-4 flex justify-between items-center z-10 shadow-md flex-shrink-0">
          <h1 className="text-xl font-bold">🇮🇹 Léxico Italiano</h1>
          <button onClick={() => setIsSidebarOpen(true)} className="text-white focus:outline-none">
            <Menu size={28} />
          </button>
        </header>

        {/* Main Content Area */}
        <main id="main-content" className="flex-1 overflow-y-auto p-4 md:p-8 scroll-smooth">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}

export default App;