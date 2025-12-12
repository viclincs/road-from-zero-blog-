
import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, Calendar, Share2, Facebook, Twitter, Linkedin, Eye } from 'lucide-react';
import { blogPosts, calculateReadTime } from '../data';
import { useSubscribe } from '../components/SubscribeModal';

const BlogPost: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const post = blogPosts.find(p => p.id === id);
  const { openModal } = useSubscribe();

  // Scroll to top and increment view count on mount
  useEffect(() => {
    window.scrollTo(0, 0);

    if (post) {
      // Logic to increment view count locally (persisted in browser)
      // Note: In a real app, this would be an API call
      const storageKey = `views-${post.id}`;
      const storedViews = localStorage.getItem(storageKey);
      
      let currentViews = post.views;
      if (storedViews) {
        currentViews = parseInt(storedViews);
      }
      
      const newViews = currentViews + 1;
      localStorage.setItem(storageKey, newViews.toString());
    }
  }, [id, post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-stone-50 dark:bg-stone-950 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif font-bold text-stone-800 dark:text-stone-100 mb-4">Post not found</h2>
        <Link to="/blog" className="text-warm-clay hover:underline">Return to Blog</Link>
      </div>
    );
  }

  // Get current views from storage for display
  const currentViews = localStorage.getItem(`views-${post.id}`) 
    ? parseInt(localStorage.getItem(`views-${post.id}`)!) 
    : post.views;

  // Calculate read time dynamically
  const readTime = calculateReadTime(post.content);

  // Find related posts (just next ones for now)
  const relatedPosts = blogPosts.filter(p => p.id !== id && p.category === post.category).slice(0, 2);

  return (
    <article className="bg-stone-50 dark:bg-stone-950 min-h-screen pb-20 transition-colors duration-300">
      {/* Hero Image */}
      <div className="w-full h-[50vh] md:h-[60vh] relative overflow-hidden">
        <div className="absolute inset-0 bg-stone-900/30 z-10"></div>
        <img 
          src={post.imageUrl} 
          alt={post.title} 
          className="w-full h-full object-cover"
        />
        <div className="absolute top-8 left-4 z-20 md:left-8">
            <button 
                onClick={() => navigate(-1)} 
                className="flex items-center text-white/80 hover:text-white bg-black/20 hover:bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm transition-all"
            >
                <ArrowLeft size={18} className="mr-2" /> Back
            </button>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 sm:px-6 relative z-20 -mt-24">
        {/* Header Card */}
        <div className="bg-white dark:bg-stone-900 p-8 md:p-12 rounded-xl shadow-xl shadow-stone-200/50 dark:shadow-black/50 border border-stone-100 dark:border-stone-800 mb-12">
            <div className="flex flex-wrap items-center gap-4 mb-6">
                <span className="bg-warm-clay/10 text-warm-clay px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
                    {post.category}
                </span>
                <div className="flex items-center text-stone-400 text-sm">
                    <Calendar size={14} className="mr-1" />
                    {post.date}
                </div>
                <div className="flex items-center text-stone-400 text-sm">
                    <Clock size={14} className="mr-1" />
                    {readTime}
                </div>
                 <div className="flex items-center text-stone-400 text-sm">
                    <Eye size={14} className="mr-1" />
                    {currentViews.toLocaleString()} views
                </div>
            </div>
            
            <h1 className="text-3xl md:text-5xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-6 leading-tight">
                {post.title}
            </h1>
            
            <p className="text-xl text-stone-500 dark:text-stone-400 font-light leading-relaxed mb-8 border-l-4 border-warm-clay pl-4 italic">
                {post.excerpt}
            </p>

            <div className="flex items-center justify-between border-t border-stone-100 dark:border-stone-800 pt-6">
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 overflow-hidden">
                        <img src="https://picsum.photos/100/100?grayscale" alt="Author" />
                    </div>
                    <div>
                        <p className="text-sm font-bold text-stone-900 dark:text-stone-100">Written by Author</p>
                        <p className="text-xs text-stone-500 dark:text-stone-400">Road From Zero Traveler</p>
                    </div>
                </div>
                <div className="flex gap-3 text-stone-400">
                    <button className="hover:text-warm-clay transition-colors"><Share2 size={18} /></button>
                    <button className="hover:text-warm-clay transition-colors"><Twitter size={18} /></button>
                    <button className="hover:text-warm-clay transition-colors"><Facebook size={18} /></button>
                    <button className="hover:text-warm-clay transition-colors"><Linkedin size={18} /></button>
                </div>
            </div>
        </div>

        {/* Content Body */}
        <div 
            className="prose prose-stone dark:prose-invert prose-lg md:prose-xl bg-transparent max-w-none 
            prose-headings:font-serif prose-headings:font-bold 
            prose-p:leading-8 
            prose-a:text-warm-clay prose-a:no-underline hover:prose-a:underline
            prose-blockquote:border-warm-clay prose-blockquote:bg-white dark:prose-blockquote:bg-stone-900 prose-blockquote:p-4 prose-blockquote:rounded-r-lg prose-blockquote:shadow-sm prose-blockquote:not-italic"
            dangerouslySetInnerHTML={{ __html: post.content }}
        />

        {/* Newsletter CTA within post */}
        <div className="my-16 bg-stone-900 dark:bg-stone-800 text-stone-50 p-8 md:p-12 rounded-2xl text-center">
            <h3 className="font-serif text-2xl font-bold mb-4">Don't miss the next story</h3>
            <p className="text-stone-400 mb-8 max-w-md mx-auto">Join 5,000+ others navigating money, travel, and life as Road From Zero graduates.</p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto">
                <button 
                  onClick={() => openModal()}
                  className="px-6 py-2 bg-warm-clay text-white font-bold rounded-lg hover:bg-warm-clay/90 transition-colors w-full sm:w-auto"
                >
                  Subscribe to Newsletter
                </button>
            </div>
        </div>
      </div>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-20 pt-12 border-t border-stone-200 dark:border-stone-800">
            <h3 className="font-serif text-2xl font-bold text-stone-900 dark:text-stone-100 mb-8">Read Next</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {relatedPosts.map(related => (
                    <Link to={`/blog/${related.id}`} key={related.id} className="group flex gap-6 items-start hover:bg-white dark:hover:bg-stone-900 p-4 rounded-xl transition-all hover:shadow-md">
                        <div className="w-24 h-24 sm:w-32 sm:h-32 flex-shrink-0 rounded-lg overflow-hidden bg-stone-200 dark:bg-stone-800">
                            <img src={related.imageUrl} alt={related.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                        </div>
                        <div>
                            <span className="text-xs font-bold text-warm-clay uppercase tracking-wider mb-2 block">{related.category}</span>
                            <h4 className="font-serif text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors leading-tight">{related.title}</h4>
                            <p className="text-sm text-stone-500 dark:text-stone-400 line-clamp-2">{related.excerpt}</p>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
      )}
    </article>
  );
};

export default BlogPost;
