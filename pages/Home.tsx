
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Globe, TrendingUp, BookOpen, ChevronRight } from 'lucide-react';
import { Category } from '../types';
import { blogPosts } from '../data';
import { useSubscribe } from '../components/SubscribeModal';

const Home: React.FC = () => {
  const { openModal } = useSubscribe();
  const [emailInput, setEmailInput] = useState('');
  
  // Slideshow State
  const [activeImage, setActiveImage] = useState(`https://picsum.photos/1920/1080?grayscale&random=1`);
  const [nextImage, setNextImage] = useState(`https://picsum.photos/1920/1080?grayscale&random=1`);
  const [isFading, setIsFading] = useState(false);

  // Slideshow effect: Change image every 15 seconds with smooth cross-fade
  useEffect(() => {
    const interval = setInterval(() => {
      const nextUrl = `https://picsum.photos/1920/1080?grayscale&random=${Date.now()}`;
      
      // Preload image
      const img = new Image();
      img.src = nextUrl;
      img.onload = () => {
        setNextImage(nextUrl); // Place new image behind
        setIsFading(true); // Start fading out the front image

        // After transition completes (1s), swap front image and reset
        setTimeout(() => {
          setActiveImage(nextUrl);
          setIsFading(false);
        }, 1000); 
      };
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  // Sort posts by date descending (newest first) and take the top 3
  const featuredPosts = [...blogPosts]
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, 3);

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    openModal(emailInput);
  };

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative bg-stone-900 text-stone-50 py-24 lg:py-32 overflow-hidden">
        {/* Background Slideshow Container */}
        <div className="absolute inset-0 opacity-20">
             {/* Back Layer (Next Image) */}
             <img 
                src={nextImage} 
                className="absolute inset-0 w-full h-full object-cover" 
                alt="Hero Background Back" 
             />
             {/* Front Layer (Current Image) - Fades out */}
             <img 
                src={activeImage} 
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-1000 ease-in-out ${isFading ? 'opacity-0' : 'opacity-100'}`} 
                alt="Hero Background Front" 
             />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block py-1 px-3 rounded-full bg-stone-800 border border-stone-700 text-xs font-medium tracking-wider uppercase mb-6 text-warm-clay">
            Road From Zero · Limitless
          </span>
          <h1 className="text-4xl md:text-6xl font-serif font-bold tracking-tight mb-6 leading-tight">
            Rewrite Your <span className="text-warm-clay italic">Financial</span> & <br/> 
            <span className="text-stone-300">Personal Narrative.</span>
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-xl text-stone-400 font-light">
            A safe space for those starting from scratch to master money, explore the world, and share stories of resilience.
          </p>
          <div className="mt-10 flex justify-center gap-4">
            <Link to="/blog" className="px-8 py-3 bg-stone-50 text-stone-900 font-medium rounded-full hover:bg-stone-200 transition-colors">
              Read the Blog
            </Link>
            <Link 
              to="/community"
              className="px-8 py-3 border border-stone-600 text-stone-50 font-medium rounded-full hover:border-stone-400 hover:bg-stone-800 transition-colors"
            >
              Join Community
            </Link>
          </div>
        </div>
      </section>

      {/* Intro Grid */}
      <section className="py-20 bg-stone-50 dark:bg-stone-950 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                <Link to={`/blog?category=${encodeURIComponent(Category.FINANCE)}`} className="flex flex-col items-center text-center p-6 hover:bg-warm-clay/10 dark:hover:bg-warm-clay/5 hover:shadow-xl hover:shadow-warm-clay/20 dark:hover:shadow-warm-clay/10 rounded-2xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-warm-clay/20 dark:hover:border-warm-clay/20 bg-stone-50 dark:bg-stone-950">
                    <div className="h-12 w-12 bg-warm-clay/10 dark:bg-warm-clay/20 rounded-full flex items-center justify-center text-warm-clay dark:text-warm-clay mb-6 group-hover:bg-warm-clay group-hover:text-white transition-colors">
                        <TrendingUp size={24} />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3 text-stone-800 dark:text-stone-100">Financial Freedom</h3>
                    <p className="text-stone-500 dark:text-stone-400 leading-relaxed">Breaking the cycle of scarcity. Learn investing, credit hacking, and budgeting without the shame.</p>
                </Link>
                <Link to={`/blog?category=${encodeURIComponent(Category.TRAVEL)}`} className="flex flex-col items-center text-center p-6 hover:bg-warm-clay/10 dark:hover:bg-warm-clay/5 hover:shadow-xl hover:shadow-warm-clay/20 dark:hover:shadow-warm-clay/10 rounded-2xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-warm-clay/20 dark:hover:border-warm-clay/20 bg-stone-50 dark:bg-stone-950">
                    <div className="h-12 w-12 bg-warm-clay/10 dark:bg-warm-clay/20 rounded-full flex items-center justify-center text-warm-clay dark:text-warm-clay mb-6 group-hover:bg-warm-clay group-hover:text-white transition-colors">
                        <Globe size={24} />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3 text-stone-800 dark:text-stone-100">Travel Diaries</h3>
                    <p className="text-stone-500 dark:text-stone-400 leading-relaxed">Seeing the world on a budget. Tips for solo travel, points redemption, and cultural immersion.</p>
                </Link>
                <Link to={`/blog?category=${encodeURIComponent(Category.MEMOIR)}`} className="flex flex-col items-center text-center p-6 hover:bg-warm-clay/10 dark:hover:bg-warm-clay/5 hover:shadow-xl hover:shadow-warm-clay/20 dark:hover:shadow-warm-clay/10 rounded-2xl transition-all duration-300 group cursor-pointer border border-transparent hover:border-warm-clay/20 dark:hover:border-warm-clay/20 bg-stone-50 dark:bg-stone-950">
                    <div className="h-12 w-12 bg-warm-clay/10 dark:bg-warm-clay/20 rounded-full flex items-center justify-center text-warm-clay dark:text-warm-clay mb-6 group-hover:bg-warm-clay group-hover:text-white transition-colors">
                        <BookOpen size={24} />
                    </div>
                    <h3 className="font-serif text-xl font-bold mb-3 text-stone-800 dark:text-stone-100">Our Stories</h3>
                    <p className="text-stone-500 dark:text-stone-400 leading-relaxed">Honest memoirs about navigating elite institutions as a low-income student.</p>
                </Link>
            </div>
        </div>
      </section>

      {/* Featured Posts */}
      <section className="py-20 bg-white dark:bg-stone-900 transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-end mb-12">
                <div>
                    <h2 className="text-3xl font-serif font-bold text-stone-900 dark:text-stone-100">Latest Stories</h2>
                    <p className="mt-2 text-stone-500 dark:text-stone-400">Curated thoughts on money and life.</p>
                </div>
                <Link to="/blog" className="hidden md:flex items-center text-warm-clay font-medium hover:text-stone-900 dark:hover:text-stone-100 transition-colors">
                    View all posts <ArrowRight size={16} className="ml-2" />
                </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredPosts.map(post => (
                    <article key={post.id} className="group flex flex-col h-full">
                        <Link to={`/blog/${post.id}`} className="block relative overflow-hidden rounded-xl mb-4 aspect-[4/3]">
                            <img 
                                src={post.imageUrl} 
                                alt={post.title}
                                className="object-cover w-full h-full transform group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute top-4 left-4">
                                <span className="bg-white/90 backdrop-blur-sm px-3 py-1 text-xs font-bold uppercase tracking-wide rounded-md text-stone-800">
                                    {post.category}
                                </span>
                            </div>
                        </Link>
                        <div className="flex-1 flex flex-col">
                            <div className="text-xs text-stone-400 mb-2">{post.date}</div>
                            <h3 className="text-xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors leading-tight">
                                <Link to={`/blog/${post.id}`}>{post.title}</Link>
                            </h3>
                            <p className="text-stone-500 dark:text-stone-400 text-sm line-clamp-3 mb-4 flex-1">
                                {post.excerpt}
                            </p>
                            <Link to={`/blog/${post.id}`} className="text-sm font-medium text-stone-900 dark:text-stone-100 underline underline-offset-4 decoration-stone-300 dark:decoration-stone-600 hover:decoration-warm-clay transition-all">
                                Read Story
                            </Link>
                        </div>
                    </article>
                ))}
            </div>
             <div className="mt-8 md:hidden text-center">
                <Link to="/blog" className="inline-flex items-center text-warm-clay font-medium">
                    View all posts <ArrowRight size={16} className="ml-2" />
                </Link>
             </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-24 bg-stone-100 dark:bg-stone-950 transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 text-center">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-6">
                Join the <span className="text-warm-clay">Inner Circle</span>
            </h2>
            <p className="text-stone-600 dark:text-stone-400 mb-8 text-lg">
                Get weekly tips on travel hacking, scholarship opportunities, and honest conversations about money directly to your inbox. No spam, ever.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex flex-col sm:flex-row gap-4 justify-center max-w-lg mx-auto">
                <input 
                    type="email" 
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    placeholder="your@email.com" 
                    className="flex-1 px-5 py-3 rounded-full border border-stone-300 dark:border-stone-700 focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay bg-white dark:bg-stone-800 dark:text-white dark:placeholder-stone-500"
                />
                <button type="submit" className="px-8 py-3 bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 font-medium rounded-full hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors shadow-lg shadow-stone-900/10">
                    Subscribe
                </button>
            </form>
            <p className="mt-4 text-xs text-stone-400">Join 5,000+ others on the Road From Zero.</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
