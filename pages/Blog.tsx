
import React, { useState, useEffect, useMemo } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Search, Eye, Clock, Calendar, ArrowDown } from 'lucide-react';
import { Category, BlogPost } from '../types';
import { blogPosts, calculateReadTime } from '../data';

type SortOption = 'newest' | 'oldest' | 'longest' | 'shortest' | 'views';

const Blog: React.FC = () => {
  const [searchParams] = useSearchParams();
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [visibleCount, setVisibleCount] = useState<number>(9);
  
  // State to hold posts with updated view counts from local storage AND dynamic read times
  const [processedData, setProcessedData] = useState<BlogPost[]>([]);

  // Sync views from local storage on mount and calculate dynamic read time
  useEffect(() => {
    const updatedPosts = blogPosts.map(post => {
      // 1. Get dynamic views from storage
      const storedViews = localStorage.getItem(`views-${post.id}`);
      const views = storedViews ? parseInt(storedViews) : post.views;

      // 2. Calculate dynamic read time
      const readTime = calculateReadTime(post.content);

      return {
        ...post,
        views,
        readTime
      };
    });
    setProcessedData(updatedPosts);
  }, []); // Runs on mount to refresh data

  useEffect(() => {
    const categoryParam = searchParams.get('category');
    if (categoryParam) {
      const validCategories = Object.values(Category) as string[];
      if (validCategories.includes(categoryParam)) {
        setActiveCategory(categoryParam);
      } else {
        setActiveCategory('All');
      }
    } else {
      setActiveCategory('All');
    }
  }, [searchParams]);

  // Filter and Sort Logic
  const processedPosts = useMemo(() => {
    // 1. Filter
    let filtered = processedData.filter(post => {
      const matchesCategory = activeCategory === 'All' || post.category === activeCategory;
      const searchLower = searchQuery.toLowerCase();
      const matchesSearch = post.title.toLowerCase().includes(searchLower) || 
                            post.excerpt.toLowerCase().includes(searchLower);
      return matchesCategory && matchesSearch;
    });

    // 2. Sort
    filtered.sort((a, b) => {
      const readTimeA = parseInt(a.readTime || "0");
      const readTimeB = parseInt(b.readTime || "0");

      switch (sortOption) {
        case 'newest':
          return new Date(b.date).getTime() - new Date(a.date).getTime();
        case 'oldest':
          return new Date(a.date).getTime() - new Date(b.date).getTime();
        case 'views':
          return b.views - a.views;
        case 'longest':
          return readTimeB - readTimeA;
        case 'shortest':
          return readTimeA - readTimeB;
        default:
          return 0;
      }
    });

    return filtered;
  }, [processedData, activeCategory, searchQuery, sortOption]);

  const visiblePosts = processedPosts.slice(0, visibleCount);
  const categories = ['All', ...Object.values(Category)];

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 9);
  };

  return (
    <div className="bg-stone-50 dark:bg-stone-950 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">The Journal</h1>
          <p className="text-stone-500 dark:text-stone-400 max-w-2xl mx-auto">
            Musings on life, wallets, and passports.
          </p>
        </div>

        {/* Controls Container */}
        <div className="flex flex-col md:flex-row gap-6 mb-10 items-center justify-between">
            {/* Search Bar */}
            <div className="relative w-full md:w-96">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Search className="h-5 w-5 text-stone-400" />
                </div>
                <input
                    type="text"
                    placeholder="Search stories..."
                    className="block w-full pl-11 pr-4 py-3 border border-stone-200 dark:border-stone-800 rounded-full leading-5 bg-white dark:bg-stone-900 text-stone-900 dark:text-stone-100 placeholder-stone-400 focus:outline-none focus:placeholder-stone-300 focus:border-warm-clay focus:ring-1 focus:ring-warm-clay transition-all shadow-sm"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                />
            </div>

            {/* Sort Dropdown */}
            <div className="flex items-center gap-3 w-full md:w-auto">
                <span className="text-sm font-medium text-stone-500 dark:text-stone-400 whitespace-nowrap">Sort by:</span>
                <div className="relative w-full md:w-48">
                    <select
                        value={sortOption}
                        onChange={(e) => setSortOption(e.target.value as SortOption)}
                        className="appearance-none w-full bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 py-3 px-4 pr-8 rounded-full leading-tight focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay shadow-sm cursor-pointer"
                    >
                        <option value="newest">Newest First</option>
                        <option value="oldest">Oldest First</option>
                        <option value="views">Most Popular</option>
                        <option value="longest">Longest Read</option>
                        <option value="shortest">Shortest Read</option>
                    </select>
                    <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-4 text-stone-500">
                        <ArrowDown size={14} />
                    </div>
                </div>
            </div>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => {
                setActiveCategory(cat);
                setVisibleCount(9); // Reset pagination on category change
              }}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 shadow-md'
                  : 'bg-white dark:bg-stone-900 text-stone-600 dark:text-stone-300 border border-stone-200 dark:border-stone-800 hover:border-warm-clay hover:text-warm-clay'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Blog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {visiblePosts.length > 0 ? (
            visiblePosts.map(post => (
              <Link to={`/blog/${post.id}`} key={post.id} className="block group h-full">
                <article className="bg-white dark:bg-stone-900 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl hover:shadow-stone-200/50 dark:hover:shadow-stone-900/50 transition-all duration-300 border border-stone-100 dark:border-stone-800 h-full flex flex-col">
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <img 
                      src={post.imageUrl} 
                      alt={post.title}
                      className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute bottom-3 right-3 bg-black/50 backdrop-blur-sm px-2 py-1 rounded text-xs text-white flex items-center gap-1">
                        <Eye size={12} />
                        {post.views.toLocaleString()}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center justify-between mb-3">
                      <span className="text-xs font-bold uppercase tracking-wider text-warm-clay">{post.category}</span>
                      <div className="flex items-center gap-3 text-xs text-stone-400">
                        <span className="flex items-center gap-1"><Clock size={12} />{post.readTime}</span>
                      </div>
                    </div>
                    <h2 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-3 group-hover:text-warm-clay transition-colors">
                      {post.title}
                    </h2>
                    <p className="text-stone-500 dark:text-stone-400 text-sm leading-relaxed mb-4 line-clamp-3 group-hover:opacity-60 transition-opacity duration-300 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800 mt-auto">
                        <span className="flex items-center gap-1 text-xs text-stone-400">
                            <Calendar size={12} />
                            {post.date}
                        </span>
                        <span className="text-sm font-medium text-stone-900 dark:text-stone-100 hover:text-warm-clay transition-colors group-hover:translate-x-1 transition-transform duration-300">Read Article</span>
                    </div>
                  </div>
                </article>
              </Link>
            ))
          ) : (
            <div className="col-span-full text-center py-20">
              <p className="text-stone-500 dark:text-stone-400 text-lg">No stories found matching your criteria.</p>
              <button 
                onClick={() => {
                    setSearchQuery(''); 
                    setActiveCategory('All');
                    setSortOption('newest');
                }}
                className="mt-4 text-warm-clay hover:underline font-medium"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>

        {/* Load More Button */}
        {visibleCount < processedPosts.length && (
            <div className="mt-16 text-center">
                <button 
                    onClick={handleLoadMore}
                    className="px-8 py-3 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-full hover:bg-stone-50 dark:hover:bg-stone-700 hover:text-stone-900 dark:hover:text-stone-100 transition-all shadow-sm"
                >
                    Load More Stories
                </button>
                {/* Dynamic count: processedPosts.length will update if new posts are added */}
                <p className="mt-2 text-xs text-stone-400">
                    Showing {visiblePosts.length} of {processedPosts.length} posts
                </p>
            </div>
        )}
      </div>
    </div>
  );
};

export default Blog;
