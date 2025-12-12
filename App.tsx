
import React, { useState, useEffect, useRef } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { Menu, X, Moon, Sun, User, LogOut, Mail } from 'lucide-react';
import Home from './pages/Home';
import Blog from './pages/Blog';
import About from './pages/About';
import Resources from './pages/Resources';
import Tools from './pages/Tools';
import BlogPost from './pages/BlogPost';
import Community from './pages/Community';
import { SubscribeProvider, useSubscribe } from './components/SubscribeModal';

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
};

const Navbar: React.FC<{ theme: string; toggleTheme: () => void }> = ({ theme, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const location = useLocation();
  const { openModal, isSubscribed, user, logout } = useSubscribe();
  const profileRef = useRef<HTMLDivElement>(null);

  const navLinks = [
    { path: '/', label: 'Home' },
    { path: '/blog', label: 'Blog' },
    { path: '/community', label: 'Community' },
    { path: '/about', label: 'Story' },
    { path: '/resources', label: 'Resources' },
    { path: '/tools', label: 'Tools' },
  ];

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
        if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
            setIsProfileOpen(false);
        }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => {
        document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  const handleLogout = () => {
    logout();
    setIsProfileOpen(false);
  };

  return (
    <nav className="sticky top-0 z-50 w-full bg-stone-50/90 dark:bg-stone-950/90 backdrop-blur-sm border-b border-stone-200 dark:border-stone-800 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          <div className="flex-shrink-0 flex items-center">
            <Link to="/" className="font-serif text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-50 hover:text-warm-clay transition-colors">
              Road From Zero<span className="text-warm-clay">.</span>
            </Link>
          </div>
          
          <div className="hidden md:flex space-x-8 items-center">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`font-sans text-sm uppercase tracking-wider font-medium hover:text-warm-clay transition-colors ${
                  location.pathname === link.path ? 'text-warm-clay underline underline-offset-4' : 'text-stone-600 dark:text-stone-400'
                }`}
              >
                {link.label}
              </Link>
            ))}
            
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors focus:outline-none"
              aria-label="Toggle Dark Mode"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>

            {isSubscribed ? (
                <div className="relative" ref={profileRef}>
                    <button 
                        onClick={() => setIsProfileOpen(!isProfileOpen)}
                        className="p-2 rounded-full bg-stone-100 dark:bg-stone-800 text-warm-clay border border-stone-200 dark:border-stone-700 hover:border-warm-clay transition-colors flex items-center gap-2" 
                        title="Member"
                    >
                        <User size={20} />
                    </button>
                    {isProfileOpen && (
                        <div className="absolute right-0 mt-2 w-48 bg-white dark:bg-stone-900 rounded-lg shadow-lg border border-stone-100 dark:border-stone-800 py-1 z-50">
                            <div className="px-4 py-3 border-b border-stone-100 dark:border-stone-800">
                                <p className="text-xs text-stone-500 dark:text-stone-400">Signed in as</p>
                                <p className="text-sm font-bold text-stone-900 dark:text-stone-100 truncate">{user?.firstName || 'Member'}</p>
                            </div>
                            <button 
                                onClick={handleLogout}
                                className="w-full text-left px-4 py-2 text-sm text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800 flex items-center gap-2"
                            >
                                <LogOut size={14} /> Sign Out
                            </button>
                        </div>
                    )}
                </div>
            ) : (
                <button 
                    onClick={() => openModal()}
                    className="bg-stone-900 dark:bg-stone-50 text-stone-50 dark:text-stone-900 px-5 py-2 rounded-full text-sm font-medium hover:bg-warm-clay dark:hover:bg-stone-200 transition-all duration-300 shadow-sm"
                >
                    Subscribe
                </button>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button 
              onClick={toggleTheme} 
              className="p-2 rounded-full text-stone-600 dark:text-stone-400 hover:bg-stone-200 dark:hover:bg-stone-800 transition-colors focus:outline-none"
            >
              {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
            </button>
            <button onClick={() => setIsOpen(!isOpen)} className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 focus:outline-none">
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-stone-50 dark:bg-stone-900 border-b border-stone-200 dark:border-stone-800">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 rounded-md text-base font-medium text-stone-700 dark:text-stone-300 hover:text-warm-clay hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                {link.label}
              </Link>
            ))}
            {!isSubscribed && (
                <button 
                onClick={() => { setIsOpen(false); openModal(); }}
                className="w-full text-left px-3 py-2 mt-2 bg-stone-900 dark:bg-stone-50 text-stone-50 dark:text-stone-900 rounded-md text-base font-medium"
                >
                Join Newsletter
                </button>
            )}
            {isSubscribed && (
                 <div className="px-3 py-2 mt-2 border-t border-stone-200 dark:border-stone-800">
                    <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-full bg-stone-200 dark:bg-stone-800 flex items-center justify-center text-warm-clay">
                            <User size={16} />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-stone-900 dark:text-stone-100">{user?.firstName}</p>
                            <p className="text-xs text-stone-500">Member</p>
                        </div>
                    </div>
                    <button 
                        onClick={() => { handleLogout(); setIsOpen(false); }}
                        className="w-full text-left flex items-center gap-2 text-stone-600 dark:text-stone-400 text-sm hover:text-warm-clay"
                    >
                        <LogOut size={16} /> Sign Out
                    </button>
                 </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

const Footer: React.FC = () => {
  return (
    <footer className="bg-stone-900 dark:bg-stone-950 text-stone-300 py-12 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <h3 className="font-serif text-2xl text-stone-50 mb-4">Road From Zero.</h3>
          <p className="text-stone-400 max-w-sm mb-6 font-light leading-relaxed">
            Navigating the intersection of money, travel, and identity. 
            Stories for the student building wealth from scratch.
          </p>
          <div className="flex space-x-6 items-center">
            {/* TikTok - Updated Path & White */}
            <a href="https://www.tiktok.com" target="_blank" rel="noopener noreferrer" aria-label="TikTok">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-white hover:text-warm-clay transition-colors">
                    <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z" />
                </svg>
            </a>
            {/* Reddit - White */}
            <a href="https://www.reddit.com" target="_blank" rel="noopener noreferrer" aria-label="Reddit">
                <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-white hover:text-warm-clay transition-colors">
                   <path d="M12 22C6.477 22 2 17.523 2 12S6.477 2 12 2s10 4.477 10 10-4.477 10-10 10zm5.74-6.537c.152-.364.23-.758.23-1.172 0-1.657-1.79-3-4-3-.408 0-.795.046-1.16.128-.86-.688-2.022-1.135-3.32-1.196l.57-2.656 1.854.396c.03.882.753 1.594 1.643 1.594.91 0 1.65-.74 1.65-1.65 0-.91-.74-1.65-1.65-1.65-.67 0-1.246.402-1.508.974l-2.08-.445c-.244-.052-.486.096-.54.34L8.72 10.23c-1.32.05-2.503.504-3.368 1.203-.35-.07-.723-.11-1.112-.11-2.21 0-4 1.343-4 3 0 .97.618 1.83 1.58 2.385-.027.2-.042.404-.042.61 0 3.036 3.79 5.5 8.463 5.5 4.673 0 8.463-2.463 8.463-5.5 0-.2-.014-.4-.04-.593.935-.536 1.534-1.373 1.534-2.31 0-.012 0-.024-.002-.036z" />
                </svg>
            </a>
            {/* Mail - White & Warm Clay Hover */}
            <a href="mailto:contact@roadfromzero.com" aria-label="Email Me">
                <Mail className="h-5 w-5 text-white hover:text-warm-clay transition-colors" />
            </a>
          </div>
        </div>
        
        <div>
          <h4 className="text-stone-50 font-medium uppercase tracking-wider mb-4">Explore</h4>
          <ul className="space-y-2">
            <li><Link to="/blog" className="hover:text-white transition-colors">Blog</Link></li>
            <li><Link to="/community" className="hover:text-white transition-colors">Community Forum</Link></li>
            <li><Link to="/resources" className="hover:text-white transition-colors">Resources</Link></li>
            <li><Link to="/tools" className="hover:text-white transition-colors">Tools</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="text-stone-50 font-medium uppercase tracking-wider mb-4">Legal</h4>
          <ul className="space-y-2">
            <li className="hover:text-white cursor-pointer transition-colors">Privacy Policy</li>
            <li className="hover:text-white cursor-pointer transition-colors">Terms of Service</li>
            <li className="hover:text-white cursor-pointer transition-colors">Disclaimer</li>
            <li className="hover:text-white cursor-pointer transition-colors">Advertiser Disclosure</li>
          </ul>
        </div>
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-stone-800 text-center text-sm text-stone-500">
        &copy; {new Date().getFullYear()} Road From Zero Blog. All rights reserved. Designed with React & Tailwind.
      </div>
    </footer>
  );
};

const App: React.FC = () => {
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined' && window.localStorage) {
      return localStorage.getItem('theme') || 'light';
    }
    return 'light';
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  return (
    <HashRouter>
      <ScrollToTop />
      <SubscribeProvider>
        <div className="min-h-screen bg-stone-50 dark:bg-stone-950 text-stone-800 dark:text-stone-100 flex flex-col transition-colors duration-300">
          <Navbar theme={theme} toggleTheme={toggleTheme} />
          <main className="flex-grow">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/blog/:id" element={<BlogPost />} />
              <Route path="/community" element={<Community />} />
              <Route path="/about" element={<About />} />
              <Route path="/resources" element={<Resources />} />
              <Route path="/tools" element={<Tools />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </SubscribeProvider>
    </HashRouter>
  );
};

export default App;
