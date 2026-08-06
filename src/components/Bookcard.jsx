import React from 'react';
import { Link } from 'react-router-dom';
import { Star, ArrowUpRight } from 'lucide-react';

export default function BookCard({ book }) {
  return (
    <div className="group relative bg-[#131b2e]/60 backdrop-blur-md rounded-2xl border border-slate-800 p-6 flex flex-col justify-between hover:border-violet-500/50 hover:shadow-xl hover:shadow-violet-950/30 transition-all duration-300">
      
      {/* Subtle Glowing Hover Accent */}
      <div className="absolute inset-0 bg-gradient-to-r from-violet-600/5 to-cyan-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />

      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 bg-violet-950/80 text-violet-300 border border-violet-800/50 rounded-full">
            {book.category}
          </span>
          <div className="flex items-center gap-1 text-amber-400 text-sm font-bold bg-amber-950/30 px-2.5 py-1 rounded-full border border-amber-800/30">
            <Star className="w-3.5 h-3.5 fill-amber-400" />
            <span>{book.rating}</span>
          </div>
        </div>

        <h3 className="text-xl font-bold text-white mb-1 group-hover:text-cyan-300 transition-colors line-clamp-1">
          {book.title}
        </h3>
        <p className="text-slate-400 text-xs font-medium mb-3">
          By <span className="text-slate-300">{book.author}</span>
        </p>
        
        <p className="text-slate-400 text-sm line-clamp-2 leading-relaxed mb-6">
          {book.description}
        </p>
      </div>

      <Link
        to={`/book/${book.id}`}
        className="flex items-center justify-between w-full px-4 py-2.5 bg-slate-800/80 hover:bg-gradient-to-r hover:from-violet-600 hover:to-cyan-600 text-white rounded-xl text-sm font-semibold transition-all duration-200 border border-slate-700/50 group-hover:border-transparent"
      >
        <span>View Specification</span>
        <ArrowUpRight className="w-4 h-4 opacity-70 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </Link>
    </div>
  );
}