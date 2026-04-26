import React from 'react';
import { MapPin, Clock, DollarSign, ChevronRight, Sparkles, Bookmark } from 'lucide-react';
import { motion } from 'motion/react';
import { Job } from '../types';

interface JobCardProps {
  job: Job;
  onClick: (job: Job) => void;
  isSaved?: boolean;
  onToggleSave?: (e: React.MouseEvent, jobId: string) => void;
}

export const JobCard: React.FC<JobCardProps> = ({ job, onClick, isSaved, onToggleSave }) => {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -2 }}
      className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all cursor-pointer group relative"
      onClick={() => onClick(job)}
    >
      <button 
        onClick={(e) => onToggleSave?.(e, job.id)}
        className={`absolute top-6 right-6 p-2 rounded-xl border transition-all z-10 ${
          isSaved 
            ? 'bg-indigo-600 border-indigo-600 text-white' 
            : 'bg-white border-slate-200 text-slate-400 hover:text-indigo-600 hover:border-indigo-100'
        }`}
      >
        <Bookmark size={18} fill={isSaved ? 'currentColor' : 'none'} />
      </button>

      <div className="flex items-start justify-between">
        <div className="flex gap-5">
          <div className={`${job.logoColor.replace('bg-blue', 'bg-indigo').replace('bg-blue-500', 'bg-indigo-50')} w-14 h-14 rounded-xl flex items-center justify-center flex-shrink-0`}>
            <span className={`${job.logoColor.includes('bg-indigo-50') || job.logoColor.includes('bg-blue-50') ? 'text-indigo-600' : 'text-white'} text-lg font-black`}>
              {job.company[0]}
            </span>
          </div>
          <div>
            <h3 className="text-lg font-bold text-slate-900 group-hover:text-indigo-600 transition-colors leading-tight">{job.title}</h3>
            <p className="text-slate-500 text-sm mt-0.5">{job.company} • {job.location}</p>
            
            <div className="flex gap-2 mt-4">
              <span className="px-3 py-1 bg-green-50 text-green-700 text-[11px] font-bold rounded-full uppercase tracking-wider">
                {job.type}
              </span>
              <span className="px-3 py-1 bg-slate-100 text-slate-600 text-[11px] font-bold rounded-full uppercase tracking-wider">
                {job.salary}
              </span>
            </div>
          </div>
        </div>
        <div className="flex flex-col items-end gap-3">
          <button className="h-11 px-6 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-100 opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0">
            Apply Now
          </button>
          <div className="flex items-center gap-1.5 text-[11px] font-bold text-indigo-500 uppercase tracking-widest bg-indigo-50/50 px-2 py-0.5 rounded-md">
            <Sparkles size={12} />
            AI Match: 95%
          </div>
        </div>
      </div>
    </motion.div>
  );
};
