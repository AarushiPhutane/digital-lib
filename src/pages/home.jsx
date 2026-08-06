import React from 'react';
import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import BookCard from '../components/Bookcard';
import { CATEGORIES } from '../utils/mockBooks';
import { Sparkles, ArrowRight, Library, TrendingUp } from 'lucide-react';

export default function Home() {
  const books = useSelector((state) => state.books.list);
  const popularBooks = books.filter((book) => book.popular);

  return (
    <div className="space-y-12 pb-16 max-w-6xl mx-auto px-4">
      
      {/* Bento Grid Hero Layout */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        
        {/* Main Hero Card */}
        <div className="md:col-span-2 relative bg-gradient-to-br from-violet-950/80 via-[#131b2e] to-[#090d16] border border-violet-800/40 rounded-3xl p-8 sm:p-10 flex flex-col justify-between overflow-hidden shadow-2xl">
          <div className="absolute top-0 right-0 w-72 h-72 bg-violet-600/10 rounded-full blur-3xl pointer-events-none" />
          
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-violet-900/40 border border-violet-700/50 text-violet-300 text-xs font-semibold mb-6">
              <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
              <span>Personalized Digital Library</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight tracking-tight mb-4">
              Welcome to <br />
              <span className="bg-gradient-to-r from-violet-400 via-cyan-400 to-indigo-300 bg-clip-text text-transparent">
                Aarushi's Digital Library
              </span>
            </h1>

            <p className="text-slate-400 text-sm sm:text-base max-w-md leading-relaxed mb-8">
              Explore curated literature, navigate genres dynamically, and add new titles to your live library state seamlessly.
            </p>
          </div>

          <div>
            <Link
              to="/books"
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-cyan-500 text-white font-bold text-sm shadow-lg shadow-violet-600/30 hover:shadow-cyan-500/30 hover:scale-[1.02] transition-all duration-200"
            >
              <span>Explore All Books</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Side Bento Card: Quick Stats */}
        <div className="bg-[#131b2e]/60 border border-slate-800 rounded-3xl p-8 flex flex-col justify-between">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-400">Vault Overview</span>
            <Library className="w-5 h-5 text-violet-400" />
          </div>

          <div className="space-y-4 my-6">
            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-white">{books.length}</div>
              <div className="text-xs text-slate-400">Total Books Managed</div>
            </div>
            <div className="bg-slate-900/60 p-4 rounded-2xl border border-slate-800">
              <div className="text-2xl font-black text-cyan-400">{CATEGORIES.length - 1}</div>
              <div className="text-xs text-slate-400">Active Categories</div>
            </div>
          </div>

          <div className="text-xs text-slate-500 flex items-center gap-1.5">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-400" />
            <span>Redux Toolkit state synchronized</span>
          </div>
        </div>
      </section>

      {/* Categories Bar */}
      <section>
        <h2 className="text-lg font-extrabold text-white mb-4 tracking-tight">Explore Categories</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
            <Link
              key={cat}
              to={`/books/${cat}`}
              className="bg-[#131b2e]/50 hover:bg-violet-900/30 border border-slate-800 hover:border-violet-500/40 p-4 rounded-2xl text-center font-bold text-sm text-slate-300 hover:text-white transition-all duration-200 shadow-sm"
            >
              {cat}
            </Link>
          ))}
        </div>
      </section>

      {/* Popular Books Grid */}
      <section>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-extrabold text-white tracking-tight">Popular Highlights</h2>
          <Link to="/books" className="text-xs font-bold text-cyan-400 hover:underline">
            Browse All →
          </Link>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {popularBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>
    </div>
  );
}