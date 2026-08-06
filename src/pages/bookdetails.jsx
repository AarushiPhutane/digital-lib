import React from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Star, BookOpen } from 'lucide-react';

export default function BookDetails() {
  const { id } = useParams();
  const books = useSelector((state) => state.books.list);

  // Locate current book by route ID
  const book = books.find((b) => b.id === id);

  if (!book) {
    return (
      <div className="text-center py-16">
        <h2 className="text-2xl font-bold text-slate-800 mb-4">Book Not Found</h2>
        <Link to="/books" className="text-indigo-600 hover:underline font-semibold">
          ← Back to Browse
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto py-8">
      {/* Back Button */}
      <Link
        to="/books"
        className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-indigo-600 mb-6 transition-colors"
      >
        <ArrowLeft className="w-4 h-4" /> Back to Browse
      </Link>

      {/* Details Card */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <span className="px-3 py-1 bg-indigo-50 text-indigo-700 font-semibold text-xs rounded-full">
            {book.category}
          </span>
          <div className="flex items-center gap-1 text-amber-500 font-bold text-sm">
            <Star className="w-4 h-4 fill-amber-400 stroke-amber-400" />
            <span>{book.rating} / 5</span>
          </div>
        </div>

        <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{book.title}</h1>
        <p className="text-slate-500 font-medium text-lg mb-6">Written by {book.author}</p>

        <hr className="my-6 border-slate-100" />

        <div className="space-y-3">
          <h3 className="font-semibold text-slate-900 text-lg flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-indigo-600" /> Description
          </h3>
          <p className="text-slate-600 leading-relaxed text-base">{book.description}</p>
        </div>
      </div>
    </div>
  );
}