/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useMemo, useEffect, MouseEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, X, BrainCircuit, Rocket, TrendingUp, Users, Search } from 'lucide-react';
import { Header } from './components/Header';
import { JobCard } from './components/JobCard';
import { JobFilter } from './components/JobFilter';
import { MOCK_JOBS, getRecommendedJobs, summarizeJobDescription } from './services/jobService';
import { Job } from './types';

export default function App() {
  const [search, setSearch] = useState('');
  const [location, setLocation] = useState('');
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [aiSummary, setAiSummary] = useState<string>('');
  const [isAiLoading, setIsAiLoading] = useState(false);
  const [recommendedTitles, setRecommendedTitles] = useState<string[]>([]);
  const [savedJobIds, setSavedJobIds] = useState<string[]>([]);
  const [currentView, setCurrentView] = useState<'feed' | 'saved'>('feed');

  const filteredJobs = useMemo(() => {
    const list = currentView === 'feed' 
      ? MOCK_JOBS 
      : MOCK_JOBS.filter(j => savedJobIds.includes(j.id));

    return list.filter(job => 
      (job.title.toLowerCase().includes(search.toLowerCase()) || 
       job.company.toLowerCase().includes(search.toLowerCase())) &&
      job.location.toLowerCase().includes(location.toLowerCase())
    );
  }, [search, location, currentView, savedJobIds]);

  const toggleSaveJob = (e: MouseEvent | null, jobId: string) => {
    if (e) e.stopPropagation();
    setSavedJobIds(prev => 
      prev.includes(jobId) ? prev.filter(id => id !== jobId) : [...prev, jobId]
    );
  };

  useEffect(() => {
    if (selectedJob) {
      handleGetSummary(selectedJob.description);
    }
  }, [selectedJob]);

  const handleGetSummary = async (desc: string) => {
    setIsAiLoading(true);
    const summary = await summarizeJobDescription(desc);
    setAiSummary(summary);
    setIsAiLoading(false);
  };

  const handleGetAITips = async () => {
    setIsAiLoading(true);
    const titles = await getRecommendedJobs(['React', 'TypeScript', 'Node.js']);
    setRecommendedTitles(titles);
    setIsAiLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      <Header 
        currentView={currentView} 
        onViewChange={setCurrentView} 
        savedCount={savedJobIds.length} 
      />
      
      {/* Search Header */}
      <section className="bg-white border-b border-slate-200 py-6 px-8 shrink-0">
        <JobFilter 
          search={search} 
          onSearchChange={setSearch} 
          location={location} 
          onLocationChange={setLocation} 
        />
      </section>

      {/* Dashboard Content */}
      <div className="flex flex-1 overflow-hidden max-w-[1600px] mx-auto w-full">
        {/* Left Sidebar Filters */}
        <aside className="hidden xl:block w-72 bg-white border-r border-slate-200 p-8 space-y-10 overflow-y-auto">
          <div>
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Experience Level</h3>
            <div className="space-y-4">
              {['Entry Level', 'Midweight', 'Senior', 'Director'].map(level => (
                <label key={level} className="flex items-center gap-3 text-sm text-slate-600 font-semibold cursor-pointer group">
                  <input type="checkbox" className="rounded-md text-indigo-600 w-5 h-5 border-slate-300 focus:ring-indigo-500" />
                  <span className="group-hover:text-indigo-600 transition-colors">{level}</span>
                </label>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em] mb-6">Salary (LPA)</h3>
            <div className="space-y-4">
              <div className="h-2 w-full bg-slate-100 rounded-full relative">
                <div className="absolute left-1/4 right-1/4 h-full bg-indigo-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.4)]"></div>
                <div className="absolute left-1/4 -top-1.5 w-5 h-5 bg-white border-4 border-indigo-500 rounded-full shadow-lg"></div>
                <div className="absolute right-1/4 -top-1.5 w-5 h-5 bg-white border-4 border-indigo-500 rounded-full shadow-lg"></div>
              </div>
              <div className="flex justify-between text-xs font-bold text-slate-500">
                <span>₹5L</span>
                <span>₹60L+</span>
              </div>
            </div>
          </div>

          <div className="pt-4">
            <div className="p-5 bg-indigo-50 rounded-2xl border border-indigo-100">
              <p className="text-xs font-black text-indigo-800 mb-2 flex items-center gap-2">
                <Sparkles size={14} />
                PRO TIP
              </p>
              <p className="text-[12px] font-medium text-indigo-600/80 leading-relaxed">
                Connect your LinkedIn profile for 2x more accurate AI job recommendations.
              </p>
            </div>
          </div>
        </aside>

        {/* Main Feed */}
        <main className="flex-1 p-8 space-y-8 overflow-y-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-2xl font-bold text-slate-900 tracking-tight">
              {currentView === 'feed' ? 'Recommended for you' : 'Your Saved Jobs'} 
              <span className="text-slate-400 text-sm font-medium ml-3">{filteredJobs.length} jobs found</span>
            </h2>
            <div className="flex gap-2">
              <button className="px-5 py-2 bg-white border border-slate-200 rounded-xl text-sm font-bold text-slate-700 hover:bg-slate-50 shadow-sm transition-all active:scale-95">Latest</button>
              <button className="px-5 py-2 bg-slate-900 text-white rounded-xl text-sm font-bold shadow-lg shadow-slate-200 active:scale-95 transition-all">Matched</button>
            </div>
          </div>

          <div className="grid gap-6">
            <AnimatePresence mode='popLayout'>
              {filteredJobs.map((job) => (
                <JobCard 
                  key={job.id} 
                  job={job} 
                  onClick={setSelectedJob}
                  isSaved={savedJobIds.includes(job.id)}
                  onToggleSave={toggleSaveJob}
                />
              ))}
              {filteredJobs.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-center py-24 bg-white rounded-[2rem] border border-dashed border-slate-200"
                >
                  <div className="bg-slate-50 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Search className="text-slate-300" size={40} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900 mb-2">
                    {currentView === 'feed' ? 'No jobs matched' : 'No saved jobs yet'}
                  </h3>
                  <p className="text-slate-500 font-medium max-w-xs mx-auto">
                    {currentView === 'feed' 
                      ? "We couldn't find anything for your current search. Try removing filters."
                      : "Start saving jobs you're interested in to see them here!"}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </main>

        {/* Right Sidebar */}
        <aside className="hidden lg:flex w-80 bg-slate-50 p-8 flex-col gap-8 shrink-0 overflow-y-auto">
          <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
            <h4 className="font-bold text-slate-900 mb-6 flex items-center gap-2 tracking-tight">
              <Sparkles className="text-yellow-500" size={20} />
              AI Skills Analysis
            </h4>
            
            <div className="flex flex-wrap gap-2.5">
              {['Figma', 'React.js', 'TypeScript', 'Node.js', 'Tailwind', 'Gemini AI'].map(skill => (
                <span key={skill} className="px-3 py-1.5 bg-slate-50 rounded-xl text-xs font-bold text-slate-600 border border-slate-100 hover:border-indigo-200 transition-colors cursor-default">
                  {skill}
                </span>
              ))}
            </div>

            <button 
              onClick={handleGetAITips}
              disabled={isAiLoading}
              className="w-full mt-6 bg-slate-900 text-white py-3.5 rounded-xl text-xs font-black uppercase tracking-widest hover:bg-indigo-600 transition-all active:scale-95 disabled:opacity-50"
            >
              {isAiLoading ? 'Analyzing...' : 'Refresh Skills'}
            </button>
          </div>

          <div className="bg-indigo-900 rounded-2xl p-6 text-white shadow-2xl relative overflow-hidden group">
            <div className="relative z-10">
              <h4 className="text-xl font-bold mb-3 tracking-tight">KaamKhoj <span className="text-indigo-400">Pro</span></h4>
              <p className="text-indigo-200 text-xs font-medium leading-relaxed mb-6">See who viewed your profile and chat directly with recruiters.</p>
              <button className="w-full py-3 bg-white text-indigo-900 font-black rounded-xl text-xs uppercase tracking-widest hover:bg-indigo-50 transition-all shadow-xl shadow-indigo-950/20 active:scale-95">Upgrade Now</button>
            </div>
            <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-700 rounded-full opacity-40 blur-2xl group-hover:scale-110 transition-transform"></div>
            <div className="absolute -top-10 -left-10 w-24 h-24 bg-indigo-500 rounded-full opacity-20 blur-xl group-hover:scale-110 transition-transform"></div>
          </div>
          
          <div className="space-y-6">
            <h4 className="font-bold text-slate-900 tracking-tight flex items-center justify-between">
              Market Trends
              <TrendingUp size={16} className="text-green-500" />
            </h4>
            {['React Developer', 'Product Designer', 'DevOps'].map((trend) => (
              <div key={trend} className="bg-white rounded-2xl border border-slate-200 p-4 flex items-center gap-4 hover:border-indigo-200 transition-colors group cursor-default">
                <div className="bg-indigo-50 p-2.5 rounded-xl text-indigo-600 group-hover:scale-110 transition-transform">
                  <TrendingUp size={18} />
                </div>
                <div>
                  <div className="text-sm font-bold text-slate-800">{trend}</div>
                  <div className="text-[10px] text-green-600 font-black uppercase tracking-widest">+12.4% Surge</div>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>

      {/* Modal - Sleek Indigo Theme */}
      <AnimatePresence>
        {selectedJob && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 30 }}
              className="bg-white w-full max-w-3xl rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.2)] relative overflow-hidden"
            >
              <button 
                onClick={() => setSelectedJob(null)}
                className="absolute top-8 right-8 p-3 bg-slate-100 rounded-full hover:bg-slate-200 transition-colors z-20 text-slate-600"
              >
                <X size={20} />
              </button>

              <div className="flex flex-col md:flex-row h-full max-h-[85vh]">
                {/* Left Side: Summary & Action */}
                <div className="md:w-[40%] bg-indigo-900 p-10 text-white flex flex-col justify-between overflow-y-auto">
                  <div>
                    <div className="bg-white/10 w-20 h-20 rounded-3xl flex items-center justify-center text-white text-4xl font-black mb-8 border border-white/20">
                      {selectedJob.company[0]}
                    </div>
                    <h2 className="text-3xl font-bold mb-2 leading-tight tracking-tight">{selectedJob.title}</h2>
                    <p className="text-indigo-300 font-bold mb-8">{selectedJob.company}</p>

                    <div className="space-y-6">
                      <div className="bg-white/5 border border-white/10 p-5 rounded-2xl">
                        <div className="flex items-center gap-2 mb-3 text-indigo-200">
                          <BrainCircuit size={16} />
                          <span className="text-[10px] font-black uppercase tracking-widest">Gemini Insight</span>
                        </div>
                        {isAiLoading ? (
                          <div className="animate-pulse space-y-2">
                            <div className="h-3 bg-white/20 rounded w-full" />
                            <div className="h-3 bg-white/20 rounded w-3/4" />
                          </div>
                        ) : (
                          <p className="text-sm font-medium leading-relaxed text-indigo-100 italic">
                            "{aiSummary || selectedJob.description}"
                          </p>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-12 space-y-4">
                    <button className="w-full bg-white text-indigo-900 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-indigo-50 shadow-2xl shadow-black/20 transition-all active:scale-95">
                      Apply Now
                    </button>
                    <button 
                      onClick={() => toggleSaveJob(null, selectedJob.id)}
                      className={`w-full py-4 rounded-2xl font-black text-sm uppercase tracking-widest transition-all ${
                        savedJobIds.includes(selectedJob.id)
                          ? 'bg-indigo-700 text-indigo-100 hover:bg-indigo-800'
                          : 'bg-indigo-800 text-indigo-200 hover:bg-indigo-700'
                      }`}
                    >
                      {savedJobIds.includes(selectedJob.id) ? 'Saved' : 'Save Job'}
                    </button>
                  </div>
                </div>

                {/* Right Side: Details */}
                <div className="flex-1 p-10 overflow-y-auto scrollbar-hide">
                  <div className="space-y-10">
                    <div className="grid grid-cols-2 gap-8">
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Salary</h4>
                        <div className="text-xl font-bold text-slate-900 tracking-tight">{selectedJob.salary}</div>
                      </div>
                      <div>
                        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-3">Location</h4>
                        <div className="text-xl font-bold text-slate-900 tracking-tight">{selectedJob.location}</div>
                      </div>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-4">Job Description</h4>
                      <p className="text-slate-600 font-semibold leading-relaxed text-sm">
                        {selectedJob.description}
                      </p>
                    </div>

                    <div>
                      <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6">Desired Skills</h4>
                      <div className="flex flex-wrap gap-2.5">
                        {selectedJob.skills.map(skill => (
                          <span key={skill} className="bg-slate-100 text-slate-700 px-4 py-2 rounded-xl text-xs font-bold border border-slate-200">
                            {skill}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-6 border-t border-slate-100">
                      <div className="flex items-center gap-4 bg-slate-50 p-4 rounded-2xl border border-slate-200">
                        <div className="bg-indigo-600/10 p-2.5 rounded-xl text-indigo-600">
                          <Users size={20} />
                        </div>
                        <div className="text-xs font-bold text-slate-500">
                          <span className="text-slate-900">48 applicants</span> applied in the last 24 hours
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
