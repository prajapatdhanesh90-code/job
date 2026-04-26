import { Search, MapPin } from 'lucide-react';

interface JobFilterProps {
  search: string;
  onSearchChange: (val: string) => void;
  location: string;
  onLocationChange: (val: string) => void;
}

export const JobFilter = ({ search, onSearchChange, location, onLocationChange }: JobFilterProps) => {
  return (
    <div className="bg-white p-2 rounded-full border border-slate-200 shadow-md flex items-center gap-2 max-w-2xl mx-auto transition-shadow hover:shadow-lg">
      <div className="flex-1 flex items-center gap-3 px-6 py-2 border-r border-slate-100">
        <Search className="text-indigo-500 shrink-0" size={18} />
        <input
          type="text"
          placeholder="Search jobs, companies..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full bg-transparent outline-none text-slate-800 placeholder:text-slate-400 font-semibold text-sm"
        />
      </div>
      <div className="flex-1 hidden md:flex items-center gap-3 px-6 py-2">
        <MapPin className="text-slate-400 shrink-0" size={18} />
        <input
          type="text"
          placeholder="City or Remote"
          value={location}
          onChange={(e) => onLocationChange(e.target.value)}
          className="w-full bg-transparent outline-none text-slate-800 placeholder:text-slate-400 font-semibold text-sm"
        />
      </div>
      <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold text-sm hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100 shrink-0">
        Search
      </button>
    </div>
  );
};
