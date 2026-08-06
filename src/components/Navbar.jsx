import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { BookOpen, Plus, Compass, Home as HomeIcon, Sparkles } from 'lucide-react';

export default function Navbar() {
  const navItems = [
    { name: 'Home', path: '/', icon: HomeIcon },
    { name: 'Browse Catalog', path: '/books', icon: Compass },
    { name: 'Add Book', path: '/add-book', icon: Plus },
  ];

  return (
    <header className="sticky top-4 z-50 max-w-6xl mx-auto px-4 mb-8">
      <div className="bg-[#131b2e]/80 backdrop-blur-xl border border-slate-800/80 rounded-2xl px-5 py-3 flex items-center justify-between shadow-2xl shadow-indigo-950/20">
        
        {/* Customized Logo with Aarushi Branding */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-violet-600 to-cyan-500 flex items-center justify-center shadow-lg shadow-violet-500/25 group-hover:scale-105 transition-transform">
            <BookOpen className="w-5 h-5 text-white" />
          </div>
          <div className="flex flex-col">
            <span className="font-extrabold text-lg tracking-tight text-white group-hover:text-violet-400 transition-colors">
              Aarushi's <span className="text-cyan-400">Vault</span>
            </span>
            <span className="text-[10px] text-slate-400 font-mono tracking-widest uppercase -mt-1">
              Digital Archive
            </span>
          </div>
        </Link>

        {/* Navigation Items */}
        <nav className="flex items-center gap-1 sm:gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === '/'}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                    isActive
                      ? 'bg-gradient-to-r from-violet-600/30 to-cyan-500/30 text-white border border-violet-500/40 shadow-sm'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/50'
                  }`
                }
              >
                <Icon className="w-4 h-4" />
                <span className="hidden sm:inline">{item.name}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>
    </header>
  );
}