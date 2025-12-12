
import React, { useState, useEffect, useMemo } from 'react';
import { MessageSquare, ThumbsUp, Plus, Filter, ArrowLeft, Send, User, ArrowDown, Loader2 } from 'lucide-react';
import { initialForumPosts } from '../data';
import { ForumPost, ForumComment } from '../types';
import { useSubscribe } from '../components/SubscribeModal';

const categories = ['All', 'Financial Wins', 'Vent/Support', 'Career Advice', 'Travel Help', 'General'];

type SortOption = 'newest' | 'top_rated' | 'unanswered';

const Community: React.FC = () => {
  const [posts, setPosts] = useState<ForumPost[]>([]);
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortOption, setSortOption] = useState<SortOption>('newest');
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { user, isSubscribed } = useSubscribe();
  
  // Pagination State
  const [visibleCount, setVisibleCount] = useState(5);
  
  // New Post Form State
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostCategory, setNewPostCategory] = useState('General');
  const [isAnonymousPost, setIsAnonymousPost] = useState(false);
  
  // Comment Form State
  const [newComment, setNewComment] = useState('');
  const [isAnonymousComment, setIsAnonymousComment] = useState(false);

  // Time ago formatter
  const timeAgo = (dateInput: string) => {
    const date = new Date(dateInput);
    if (isNaN(date.getTime())) return dateInput; 

    const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + " years ago";
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + " months ago";
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + " days ago";
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + " hours ago";
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + " minutes ago";
    
    return "Just now";
  };

  const convertLegacyDate = (dateStr: string): string => {
      if (!isNaN(Date.parse(dateStr)) && dateStr.includes('T')) return dateStr;
      
      const now = new Date();
      if (dateStr.includes('hours ago')) {
          const hours = parseInt(dateStr.split(' ')[0]);
          now.setHours(now.getHours() - hours);
      } else if (dateStr.includes('day')) {
           const days = parseInt(dateStr.split(' ')[0]);
           now.setDate(now.getDate() - days);
      } else if (dateStr.includes('mins') || dateStr.includes('minutes')) {
          const mins = parseInt(dateStr.split(' ')[0]);
          now.setMinutes(now.getMinutes() - mins);
      }
      return now.toISOString();
  };

  useEffect(() => {
    const storedPosts = localStorage.getItem('forumPosts');
    if (storedPosts) {
      setPosts(JSON.parse(storedPosts));
    } else {
      const livePosts = initialForumPosts.map(p => ({
          ...p,
          date: convertLegacyDate(p.date),
          comments: p.comments.map(c => ({
              ...c,
              date: convertLegacyDate(c.date)
          }))
      }));
      setPosts(livePosts);
      localStorage.setItem('forumPosts', JSON.stringify(livePosts));
    }
  }, []);

  const [, setTick] = useState(0);
  useEffect(() => {
      const timer = setInterval(() => setTick(t => t + 1), 60000);
      return () => clearInterval(timer);
  }, []);

  // Reset pagination when filter/sort changes
  useEffect(() => {
    setVisibleCount(5);
  }, [activeCategory, sortOption]);

  const processedPosts = useMemo(() => {
    let result = activeCategory === 'All' 
        ? [...posts] 
        : posts.filter(p => p.category === activeCategory);

    result.sort((a, b) => {
        switch (sortOption) {
            case 'top_rated':
                if (b.upvotes !== a.upvotes) return b.upvotes - a.upvotes;
                return new Date(b.date).getTime() - new Date(a.date).getTime();
            case 'unanswered':
                if (a.comments.length !== b.comments.length) return a.comments.length - b.comments.length;
                return new Date(b.date).getTime() - new Date(a.date).getTime();
            case 'newest':
            default:
                return new Date(b.date).getTime() - new Date(a.date).getTime();
        }
    });

    return result;
  }, [posts, activeCategory, sortOption]);

  // Apply Pagination
  const visiblePosts = processedPosts.slice(0, visibleCount);

  const handleCreatePost = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostTitle || !newPostContent) return;

    let finalAuthor = "Guest User";
    let finalInitial = "G";

    if (isSubscribed && user) {
        if (isAnonymousPost) {
            finalAuthor = "Anonymous";
            finalInitial = "A";
        } else {
            finalAuthor = user.firstName;
            finalInitial = user.firstName.charAt(0).toUpperCase();
        }
    }

    const newPost: ForumPost = {
      id: Date.now().toString(),
      title: newPostTitle,
      content: newPostContent,
      category: newPostCategory as any,
      author: finalAuthor,
      authorInitial: finalInitial,
      date: new Date().toISOString(), 
      upvotes: 0,
      comments: []
    };

    const updatedPosts = [newPost, ...posts];
    setPosts(updatedPosts);
    localStorage.setItem('forumPosts', JSON.stringify(updatedPosts));
    
    setNewPostTitle('');
    setNewPostContent('');
    setIsAnonymousPost(false);
    setIsModalOpen(false);
  };

  const handleUpvote = (postId: string) => {
    const updatedPosts = posts.map(post => {
      if (post.id === postId) {
        return { ...post, upvotes: post.upvotes + 1 };
      }
      return post;
    });
    setPosts(updatedPosts);
    localStorage.setItem('forumPosts', JSON.stringify(updatedPosts));
    
    if (selectedPost && selectedPost.id === postId) {
        setSelectedPost({ ...selectedPost, upvotes: selectedPost.upvotes + 1 });
    }
  };

  const handleAddComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newComment || !selectedPost) return;

    let finalAuthor = "Guest User";
    
    if (isSubscribed && user) {
        finalAuthor = isAnonymousComment ? "Anonymous" : user.firstName;
    }

    const comment: ForumComment = {
        id: Date.now().toString(),
        author: finalAuthor,
        content: newComment,
        date: new Date().toISOString()
    };

    const updatedPosts = posts.map(post => {
        if (post.id === selectedPost.id) {
            return { ...post, comments: [...post.comments, comment] };
        }
        return post;
    });

    setPosts(updatedPosts);
    localStorage.setItem('forumPosts', JSON.stringify(updatedPosts));
    setSelectedPost({ ...selectedPost, comments: [...selectedPost.comments, comment] });
    setNewComment('');
    setIsAnonymousComment(false);
  };

  const handleLoadMore = () => {
    setVisibleCount(prev => prev + 5);
  };

  if (selectedPost) {
    return (
        <div className="bg-stone-50 dark:bg-stone-950 min-h-screen py-12 transition-colors duration-300">
            <div className="max-w-4xl mx-auto px-4 sm:px-6">
                <button 
                    onClick={() => setSelectedPost(null)}
                    className="flex items-center text-stone-500 dark:text-stone-400 hover:text-warm-clay mb-6 transition-colors"
                >
                    <ArrowLeft size={18} className="mr-2" /> Back to Discussions
                </button>

                <div className="bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 overflow-hidden mb-6">
                    <div className="p-8">
                        <div className="flex items-center gap-3 mb-4">
                            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                                selectedPost.category === 'Financial Wins' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                                selectedPost.category === 'Vent/Support' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' :
                                'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                            }`}>
                                {selectedPost.category}
                            </span>
                            <span className="text-stone-400 text-sm">{timeAgo(selectedPost.date)}</span>
                        </div>
                        <h1 className="text-2xl md:text-3xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">
                            {selectedPost.title}
                        </h1>
                        <div className="flex items-center gap-2 mb-6 text-sm text-stone-500 dark:text-stone-400">
                             <div className="w-8 h-8 rounded-full bg-warm-clay text-white flex items-center justify-center font-bold">
                                {selectedPost.authorInitial}
                             </div>
                             <span>Posted by <span className="font-medium text-stone-900 dark:text-stone-200">{selectedPost.author}</span></span>
                        </div>
                        <p className="text-stone-700 dark:text-stone-300 leading-relaxed whitespace-pre-wrap text-lg">
                            {selectedPost.content}
                        </p>
                        
                        <div className="flex items-center gap-6 mt-8 pt-6 border-t border-stone-100 dark:border-stone-800">
                            <button 
                                onClick={() => handleUpvote(selectedPost.id)}
                                className="flex items-center gap-2 text-stone-500 dark:text-stone-400 hover:text-warm-clay transition-colors"
                            >
                                <ThumbsUp size={20} />
                                <span className="font-medium">{selectedPost.upvotes} Upvotes</span>
                            </button>
                            <div className="flex items-center gap-2 text-stone-500 dark:text-stone-400">
                                <MessageSquare size={20} />
                                <span className="font-medium">{selectedPost.comments.length} Comments</span>
                            </div>
                        </div>
                    </div>
                    
                    <div className="bg-stone-50/50 dark:bg-stone-800/30 p-8 border-t border-stone-100 dark:border-stone-800">
                        <h3 className="text-lg font-bold text-stone-900 dark:text-stone-100 mb-6">Discussion</h3>
                        
                        <form onSubmit={handleAddComment} className="mb-10 flex gap-4">
                            <div className="w-10 h-10 rounded-full bg-stone-200 dark:bg-stone-700 flex items-center justify-center flex-shrink-0">
                                <User size={20} className="text-stone-500 dark:text-stone-400" />
                            </div>
                            <div className="flex-1">
                                <textarea
                                    value={newComment}
                                    onChange={(e) => setNewComment(e.target.value)}
                                    placeholder={isSubscribed ? `Comment as ${isAnonymousComment ? 'Anonymous' : user?.firstName}...` : "Comment as Guest..."}
                                    className="w-full p-4 rounded-xl border border-stone-200 dark:border-stone-700 focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay bg-white dark:bg-stone-800 dark:text-stone-100 min-h-[100px]"
                                />
                                <div className="flex justify-between items-center mt-2">
                                    {isSubscribed ? (
                                        <label className="flex items-center gap-2 text-sm text-stone-500 cursor-pointer select-none">
                                            <input 
                                                type="checkbox" 
                                                checked={isAnonymousComment}
                                                onChange={(e) => setIsAnonymousComment(e.target.checked)}
                                                className="accent-warm-clay rounded"
                                            />
                                            Post anonymously
                                        </label>
                                    ) : (
                                        <span></span>
                                    )}
                                    <button 
                                        type="submit"
                                        disabled={!newComment.trim()}
                                        className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-6 py-2 rounded-full text-sm font-medium hover:bg-warm-clay dark:hover:bg-warm-clay disabled:opacity-50 transition-colors flex items-center gap-2"
                                    >
                                        <Send size={14} /> Post Comment
                                    </button>
                                </div>
                            </div>
                        </form>

                        <div className="space-y-6">
                            {selectedPost.comments.length > 0 ? selectedPost.comments.map(comment => (
                                <div key={comment.id} className="flex gap-4">
                                     <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 font-bold text-sm ${comment.isAuthor ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900' : 'bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300'}`}>
                                        {comment.author.charAt(0)}
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="font-bold text-stone-900 dark:text-stone-100 text-sm">{comment.author}</span>
                                            {comment.isAuthor && <span className="text-[10px] bg-stone-200 dark:bg-stone-700 px-2 py-0.5 rounded-full text-stone-600 dark:text-stone-300 uppercase tracking-wide">Author</span>}
                                            <span className="text-stone-400 text-xs">• {timeAgo(comment.date)}</span>
                                        </div>
                                        <p className="text-stone-700 dark:text-stone-300 text-sm leading-relaxed">{comment.content}</p>
                                    </div>
                                </div>
                            )) : (
                                <p className="text-stone-400 italic text-sm">No comments yet. Be the first to share your thoughts.</p>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
  }

  return (
    <div className="bg-stone-50 dark:bg-stone-950 min-h-screen py-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
            <div>
                <h1 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">The Village</h1>
                <p className="text-stone-500 dark:text-stone-400 max-w-xl">
                    A safe space to ask for advice, vent about struggles, and celebrate the wins that only others on the Road From Zero understand.
                </p>
            </div>
            <button 
                onClick={() => setIsModalOpen(true)}
                className="bg-warm-clay text-white px-6 py-3 rounded-full font-medium hover:bg-stone-900 dark:hover:bg-stone-100 dark:hover:text-stone-900 transition-all shadow-lg shadow-warm-clay/20 flex items-center gap-2"
            >
                <Plus size={18} /> Start Discussion
            </button>
        </div>

        {/* 
            GRID LAYOUT FIX:
            Removed 'items-start' from the grid container.
            Default align-items is 'stretch'. This ensures the Sidebar column is as tall as the Main Feed column.
            This allows the sticky element inside the Sidebar to travel the full length of the Main Feed.
        */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar - Sticky Filter */}
            <div className="lg:col-span-1">
                 {/* 
                    STICKY PLACEMENT:
                    The sticky class must be on the direct child we want to stick, inside the stretching column.
                 */}
                <div className="sticky top-24 z-10 mt-16">
                    <div className="bg-white dark:bg-stone-900 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 p-6">
                        <div className="flex items-center gap-2 mb-4 text-stone-900 dark:text-stone-100 font-bold font-serif text-lg">
                            <Filter size={18} /> Filter Topics
                        </div>
                        <div className="space-y-2">
                            {categories.map(cat => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`w-full text-left px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                                        activeCategory === cat 
                                            ? 'bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900' 
                                            : 'text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800'
                                    }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        <div className="mt-8 pt-8 border-t border-stone-100 dark:border-stone-800">
                            <h4 className="font-bold text-stone-900 dark:text-stone-100 mb-2 text-sm uppercase tracking-wide">Community Guidelines</h4>
                            <ul className="text-xs text-stone-500 dark:text-stone-400 space-y-2 list-disc pl-4">
                                <li>Be kind and respectful.</li>
                                <li>No judgment on financial situations.</li>
                                <li>Keep advice constructive.</li>
                                <li>Protect your privacy (no SSNs!).</li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Feed */}
            <div className="lg:col-span-3 space-y-6">
                
                <div className="flex justify-end items-center gap-3">
                    <span className="text-sm font-medium text-stone-500 dark:text-stone-400">Sort by:</span>
                    <div className="relative">
                        <select
                            value={sortOption}
                            onChange={(e) => setSortOption(e.target.value as SortOption)}
                            className="appearance-none bg-white dark:bg-stone-900 border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 py-2 px-4 pr-8 rounded-lg text-sm font-medium focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay cursor-pointer shadow-sm"
                        >
                            <option value="newest">Newest First</option>
                            <option value="top_rated">Top Rated</option>
                            <option value="unanswered">Unanswered</option>
                        </select>
                        <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-stone-500">
                            <ArrowDown size={14} />
                        </div>
                    </div>
                </div>

                {visiblePosts.length > 0 ? visiblePosts.map(post => (
                    <div 
                        key={post.id} 
                        onClick={() => setSelectedPost(post)}
                        className="bg-white dark:bg-stone-900 p-6 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 hover:shadow-md hover:border-warm-clay/30 transition-all cursor-pointer group"
                    >
                        <div className="flex justify-between items-start mb-2">
                             <span className={`px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider ${
                                post.category === 'Financial Wins' ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400' :
                                post.category === 'Vent/Support' ? 'bg-orange-100 dark:bg-orange-900/30 text-orange-700 dark:text-orange-400' :
                                'bg-stone-100 dark:bg-stone-800 text-stone-600 dark:text-stone-300'
                            }`}>
                                {post.category}
                            </span>
                            <span className="text-xs text-stone-400">{timeAgo(post.date)}</span>
                        </div>
                        <h3 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors">
                            {post.title}
                        </h3>
                        <p className="text-stone-500 dark:text-stone-400 text-sm line-clamp-2 mb-4">
                            {post.content}
                        </p>
                        
                        <div className="flex items-center justify-between pt-4 border-t border-stone-100 dark:border-stone-800">
                             <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
                                <div className="w-6 h-6 rounded-full bg-stone-200 dark:bg-stone-700 text-stone-600 dark:text-stone-300 flex items-center justify-center font-bold">
                                    {post.authorInitial}
                                </div>
                                <span>{post.author}</span>
                             </div>
                             <div className="flex items-center gap-4 text-xs font-medium text-stone-400">
                                <span className="flex items-center gap-1 group-hover:text-warm-clay transition-colors">
                                    <ThumbsUp size={14} /> {post.upvotes}
                                </span>
                                <span className="flex items-center gap-1 group-hover:text-stone-700 dark:group-hover:text-stone-200 transition-colors">
                                    <MessageSquare size={14} /> {post.comments.length} comments
                                </span>
                             </div>
                        </div>
                    </div>
                )) : (
                    <div className="text-center py-12 bg-white dark:bg-stone-900 rounded-xl border border-stone-100 dark:border-stone-800">
                        <p className="text-stone-400">No discussions found in this category yet.</p>
                        <button onClick={() => setActiveCategory('All')} className="text-warm-clay font-medium text-sm mt-2">Clear filters</button>
                    </div>
                )}
                
                {/* Load More Button */}
                {visibleCount < processedPosts.length && (
                    <div className="text-center pt-8 pb-4">
                        <button 
                            onClick={handleLoadMore}
                            className="px-8 py-3 bg-white dark:bg-stone-800 border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 font-medium rounded-full hover:bg-stone-50 dark:hover:bg-stone-700 hover:text-stone-900 dark:hover:text-stone-100 transition-all shadow-sm"
                        >
                            Load More Discussions
                        </button>
                         <p className="mt-2 text-xs text-stone-400">
                            Showing {visiblePosts.length} of {processedPosts.length} discussions
                        </p>
                    </div>
                )}
            </div>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-stone-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
            <div className="bg-white dark:bg-stone-900 w-full max-w-lg rounded-2xl shadow-2xl overflow-hidden border border-stone-100 dark:border-stone-800">
                <div className="p-6 border-b border-stone-100 dark:border-stone-800 flex justify-between items-center bg-stone-50 dark:bg-stone-800">
                    <h3 className="font-serif font-bold text-xl text-stone-900 dark:text-stone-100">Start a Discussion</h3>
                    <button onClick={() => setIsModalOpen(false)} className="text-stone-400 hover:text-stone-900 dark:hover:text-stone-100">
                        <Plus size={24} className="rotate-45" />
                    </button>
                </div>
                <form onSubmit={handleCreatePost} className="p-6 space-y-4">
                    {isSubscribed && user ? (
                        <div className="flex items-center justify-between bg-stone-50 dark:bg-stone-800 p-3 rounded-lg border border-stone-200 dark:border-stone-700">
                            <span className="text-xs text-stone-500 dark:text-stone-400">
                                Posting as: <span className="font-bold text-stone-900 dark:text-stone-100">{isAnonymousPost ? 'Anonymous' : user.firstName}</span>
                            </span>
                            <label className="flex items-center gap-2 text-xs text-stone-500 cursor-pointer select-none">
                                <input 
                                    type="checkbox" 
                                    checked={isAnonymousPost}
                                    onChange={(e) => setIsAnonymousPost(e.target.checked)}
                                    className="accent-warm-clay rounded"
                                />
                                Post anonymously
                            </label>
                        </div>
                    ) : (
                         <div className="p-3 bg-stone-50 dark:bg-stone-800 rounded-lg text-xs text-stone-500 border border-stone-200 dark:border-stone-700">
                            You are posting as a Guest. <span className="underline cursor-pointer hover:text-warm-clay">Subscribe</span> to post with your name.
                         </div>
                    )}

                    <div>
                        <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1">Category</label>
                        <select 
                            value={newPostCategory}
                            onChange={(e) => setNewPostCategory(e.target.value)}
                            className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:border-warm-clay dark:text-stone-100"
                        >
                            {categories.filter(c => c !== 'All').map(c => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1">Title</label>
                        <input 
                            type="text" 
                            required
                            value={newPostTitle}
                            onChange={(e) => setNewPostTitle(e.target.value)}
                            placeholder="Give your post a clear title"
                            className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:border-warm-clay dark:text-stone-100"
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1">Content</label>
                        <textarea 
                            required
                            value={newPostContent}
                            onChange={(e) => setNewPostContent(e.target.value)}
                            placeholder="What's on your mind?"
                            className="w-full px-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:border-warm-clay min-h-[120px] dark:text-stone-100"
                        />
                    </div>
                    <div className="pt-4 flex justify-end gap-3">
                        <button 
                            type="button" 
                            onClick={() => setIsModalOpen(false)}
                            className="px-4 py-2 text-stone-600 dark:text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 rounded-lg text-sm font-medium transition-colors"
                        >
                            Cancel
                        </button>
                        <button 
                            type="submit"
                            className="px-6 py-2 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 rounded-lg text-sm font-medium hover:bg-warm-clay dark:hover:bg-warm-clay transition-colors"
                        >
                            Post Discussion
                        </button>
                    </div>
                </form>
            </div>
        </div>
      )}
    </div>
  );
};

export default Community;
