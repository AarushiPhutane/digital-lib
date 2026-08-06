import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { AlertCircle } from 'lucide-react';

export default function NotFound() {
  const location = useLocation();

  // Requirement: Displays invalid route URL without rendering header
  return (
    <div className="min-h-screen bg-slate-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-2xl p-8 border border-slate-200 text-center shadow-md">
        <AlertCircle className="w-16 h-16 text-rose-500 mx-auto mb-4" />
        <h1 className="text-4xl font-black text-slate-900 mb-2">404</h1>
        <h2 className="text-xl font-bold text-slate-800 mb-4">Page Not Found</h2>
        
        <p className="text-slate-500 text-sm mb-2">The requested path does not exist:</p>
        <code className="block bg-slate-100 text-rose-600 px-3 py-2 rounded text-xs font-mono mb-6 break-all">
          {location.pathname}
        </code>

        <Link
          to="/"
          className="inline-block w-full py-2.5 bg-slate-900 hover:bg-indigo-600 text-white font-medium rounded-lg transition-colors"
        >
          Return to Home Page
        </Link>
      </div>
    </div>
  );
}