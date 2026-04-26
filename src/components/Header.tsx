import { Briefcase } from 'lucide-react';

interface HeaderProps {
  currentView: 'feed' | 'saved';
  onViewChange: (view: 'feed' | 'saved') => void;
  savedCount: number;
}

export const Header = ({ currentView, onViewChange, savedCount }: HeaderProps) => (
  <header className="sticky top-0 z-50 bg-white border-b border-slate-200 px-8 h-20 flex items-center shrink-0 shadow-sm">
    <div className="max-w-7xl mx-auto w-full flex items-center justify-between">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => onViewChange('feed')}>
          <div className="bg-indigo-600 w-10 h-10 rounded-xl flex items-center justify-center shadow-md shadow-indigo-200 transition-transform hover:scale-105">
            <Briefcase className="text-white w-6 h-6" />
          </div>
          <span className="text-2xl font-display font-bold tracking-tight text-indigo-900">KaamKhoj</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8 text-sm font-semibold text-slate-600">
          <button 
            onClick={() => onViewChange('feed')}
            className={`${currentView === 'feed' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:text-indigo-600'} pb-1 transition-all`}
          >
            Find Jobs
          </button>
          <button 
            onClick={() => onViewChange('saved')}
            className={`${currentView === 'saved' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:text-indigo-600'} pb-1 transition-all flex items-center gap-2`}
          >
            Saved Jobs
            {savedCount > 0 && (
              <span className="bg-indigo-100 text-indigo-600 px-2 py-0.5 rounded-full text-[10px] font-black">
                {savedCount}
              </span>
            )}
          </button>
          <a href="#" className="hover:text-indigo-600 transition-colors">Companies</a>
          <a href="#" className="hover:text-indigo-600 transition-colors">AI Mentor</a>
        </nav>
      </div>

      <div className="flex items-center gap-6">
        <button className="hidden sm:block text-sm font-semibold text-slate-600 hover:text-indigo-600">Post a Job</button>
        <div className="w-10 h-10 rounded-full bg-slate-200 border-2 border-white shadow-sm overflow-hidden flex items-center justify-center text-indigo-700 font-bold cursor-pointer hover:border-indigo-100 transition-all">
          JD
        </div>
      </div>
    </div>
  </header>
);
