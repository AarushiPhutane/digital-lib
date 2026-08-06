import React, { useState } from 'react';
import { useSelector } from 'react-redux';
import { useParams, Link } from 'react-router-dom';
import { Search } from 'lucide-react';
import BookCard from '../components/BookCard';
import { CATEGORIES } from '../utils/mockBooks';

export default function BrowseBooks() {
  const { category: urlCategory } = useParams();
  const books = useSelector((state) => state.books.list);

  const [searchTerm, setSearchTerm] = useState('');

  const activeCategory = urlCategory || 'All';

  // Filter books by search keyword & category parameter
  const filteredBooks = books.filter((book) => {
    const matchesCategory =
      activeCategory === 'All' || book.category.toLowerCase() === activeCategory.toLowerCase();

    const matchesSearch =
      book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      book.author.toLowerCase().includes(searchTerm.toLowerCase());

    return matchesCategory && matchesSearch;
  });

  return (
    <div className="py-6 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-slate-900 mb-2">Browse Catalog</h1>
        <p className="text-slate-500">Filter books by category or search by title and author.</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md">
        <Search className="absolute left-3 top-3 w-5 h-5 text-slate-400" />
        <input
          type="text"
          placeholder="Search by title or author..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pl-10 pr-4 py-2.5 bg-white border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
        />
      </div>

      {/* Category Pills Nav */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-none">
        {CATEGORIES.map((cat) => {
          const isSelected = activeCategory.toLowerCase() === cat.toLowerCase();
          const targetPath = cat === 'All' ? '/books' : `/books/${cat}`;

          return (
            <Link
              key={cat}
              to={targetPath}
              className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-colors ${
                isSelected
                  ? 'bg-indigo-600 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
              }`}
            >
              {cat}
            </Link>
          );
        })}
      </div>

      {/* Book Grid */}
      {filteredBooks.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      ) : (
        <div className="text-center py-12 bg-white rounded-xl border border-slate-200">
          <p className="text-slate-500 font-medium">No books found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}