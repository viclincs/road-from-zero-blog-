
import React, { useState, createContext, useContext, ReactNode, useEffect } from 'react';
import { X, Check, Mail, User, Briefcase, MapPin } from 'lucide-react';
import { Subscriber } from '../types';

interface SubscribeContextType {
  openModal: (prefillEmail?: string) => void;
  closeModal: () => void;
  isSubscribed: boolean;
  user: Subscriber | null;
  logout: () => void;
}

const SubscribeContext = createContext<SubscribeContextType | undefined>(undefined);

export const useSubscribe = () => {
  const context = useContext(SubscribeContext);
  if (!context) {
    throw new Error('useSubscribe must be used within a SubscribeProvider');
  }
  return context;
};

export const SubscribeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState('Student');
  const [interests, setInterests] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);
  const [emailError, setEmailError] = useState('');
  const [isSubscribed, setIsSubscribed] = useState(false);
  const [user, setUser] = useState<Subscriber | null>(null);

  useEffect(() => {
    // Check if user is already subscribed on mount
    const storedEmail = localStorage.getItem('current_user_email');
    if (storedEmail) {
      setIsSubscribed(true);
      // Retrieve full user details
      const existingSubscribers = JSON.parse(localStorage.getItem('subscribers_table') || '[]');
      const foundUser = existingSubscribers.find((s: Subscriber) => s.email === storedEmail);
      if (foundUser) {
        setUser(foundUser);
      }
    }
  }, []);

  const logout = () => {
    localStorage.removeItem('current_user_email');
    setIsSubscribed(false);
    setUser(null);
  };

  const openModal = (prefillEmail?: string) => {
    if (prefillEmail) setEmail(prefillEmail);
    setIsOpen(true);
    setIsSuccess(false);
    setEmailError('');
  };

  const closeModal = () => {
    setIsOpen(false);
    // Reset form after closing
    setTimeout(() => {
        setIsSuccess(false);
        setName('');
        setEmail('');
        setInterests([]);
        setEmailError('');
    }, 300);
  };

  const toggleInterest = (interest: string) => {
    setInterests(prev => 
      prev.includes(interest) 
        ? prev.filter(i => i !== interest)
        : [...prev, interest]
    );
  };

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
    if (emailError) setEmailError(''); // Clear error while typing
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // 1. Basic Format Validation
    const basicRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!basicRegex.test(email)) {
        setEmailError('Please enter a valid email address format.');
        return;
    }

    // 2. Strict Domain Validation
    const domain = email.split('@')[1]?.toLowerCase();
    
    // List of allowed common providers
    const allowedProviders = [
        'gmail.com', 
        'yahoo.com', 
        'hotmail.com', 
        'outlook.com', 
        'icloud.com', 
        'me.com', 
        'live.com', 
        'msn.com', 
        'aol.com', 
        'protonmail.com',
        'zoho.com'
    ];

    // Check if domain is in the allowed list OR if it ends with .edu (for students)
    const isValidDomain = allowedProviders.includes(domain) || domain.endsWith('.edu');

    if (!isValidDomain) {
        setEmailError('Please use a valid email provider (e.g. @gmail.com, @yahoo.com, @icloud.com) or a .edu address.');
        return;
    }

    // Create Subscriber object matching Schema
    const newSubscriber: Subscriber = {
        id: crypto.randomUUID(),
        email: email,
        firstName: name,
        status: status as any,
        interests: interests,
        createdAt: new Date().toISOString(),
        isActive: true
    };

    // Simulate API call / Database Insert
    console.log("Inserting into DB:", newSubscriber);
    
    // Save to local storage to simulate "Tracking"
    const existingSubscribers = JSON.parse(localStorage.getItem('subscribers_table') || '[]');
    localStorage.setItem('subscribers_table', JSON.stringify([...existingSubscribers, newSubscriber]));
    localStorage.setItem('current_user_email', email);
    
    // Update state to reflect subscription
    setIsSubscribed(true);
    setUser(newSubscriber);

    setTimeout(() => {
        setIsSuccess(true);
    }, 1000);
  };

  return (
    <SubscribeContext.Provider value={{ openModal, closeModal, isSubscribed, user, logout }}>
      {children}
      
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            {/* Backdrop */}
            <div 
                className="absolute inset-0 bg-stone-900/60 backdrop-blur-sm transition-opacity" 
                onClick={closeModal}
            ></div>

            {/* Modal Card */}
            <div className="relative bg-white dark:bg-stone-900 w-full max-w-md rounded-2xl shadow-2xl border border-stone-200 dark:border-stone-800 overflow-hidden transform transition-all scale-100 opacity-100">
                
                {/* Close Button */}
                <button 
                    onClick={closeModal}
                    className="absolute top-4 right-4 text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors z-10"
                >
                    <X size={20} />
                </button>

                {!isSuccess ? (
                    <div className="p-8">
                        <div className="text-center mb-8">
                            <div className="w-12 h-12 bg-warm-clay/10 rounded-full flex items-center justify-center mx-auto mb-4 text-warm-clay">
                                <Mail size={24} />
                            </div>
                            <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-2">Join the Inner Circle</h2>
                            <p className="text-sm text-stone-500 dark:text-stone-400">
                                Get weekly tips on travel hacking and building wealth. Tailored to your journey.
                            </p>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1.5">First Name</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-stone-400"><User size={16} /></span>
                                    <input 
                                        type="text" 
                                        required
                                        value={name}
                                        onChange={(e) => setName(e.target.value)}
                                        placeholder="Jane"
                                        className="w-full pl-9 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay dark:text-stone-100 transition-all"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1.5">Email Address</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-stone-400"><Mail size={16} /></span>
                                    <input 
                                        type="text" 
                                        required
                                        value={email}
                                        onChange={handleEmailChange}
                                        placeholder="jane@gmail.com"
                                        className={`w-full pl-9 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border rounded-lg focus:outline-none focus:ring-1 dark:text-stone-100 transition-all ${
                                            emailError 
                                            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
                                            : 'border-stone-200 dark:border-stone-700 focus:border-warm-clay focus:ring-warm-clay'
                                        }`}
                                    />
                                </div>
                                {emailError && (
                                    <p className="text-red-500 text-xs mt-1.5 ml-1 animate-pulse font-medium">
                                        {emailError}
                                    </p>
                                )}
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-1.5">Current Status</label>
                                <div className="relative">
                                    <span className="absolute left-3 top-2.5 text-stone-400"><Briefcase size={16} /></span>
                                    <select 
                                        value={status}
                                        onChange={(e) => setStatus(e.target.value)}
                                        className="w-full pl-9 pr-4 py-2 bg-stone-50 dark:bg-stone-800 border border-stone-200 dark:border-stone-700 rounded-lg focus:outline-none focus:border-warm-clay focus:ring-1 focus:ring-warm-clay dark:text-stone-100 transition-all appearance-none"
                                    >
                                        <option value="Student">Student</option>
                                        <option value="Recent Grad">Recent Grad</option>
                                        <option value="Working Professional">Working Professional</option>
                                        <option value="Entrepreneur">Entrepreneur</option>
                                    </select>
                                </div>
                            </div>

                            <div>
                                <label className="block text-xs font-bold text-stone-500 dark:text-stone-400 uppercase tracking-wider mb-2">I want to learn about...</label>
                                <div className="flex flex-wrap gap-2">
                                    {['Investing', 'Travel Hacking', 'Career Growth', 'Road From Zero Stories'].map((tag) => (
                                        <button
                                            key={tag}
                                            type="button"
                                            onClick={() => toggleInterest(tag)}
                                            className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                                                interests.includes(tag)
                                                    ? 'bg-stone-800 dark:bg-stone-100 border-stone-800 dark:border-stone-100 text-white dark:text-stone-900'
                                                    : 'bg-white dark:bg-stone-800 border-stone-200 dark:border-stone-700 text-stone-600 dark:text-stone-400 hover:border-warm-clay'
                                            }`}
                                        >
                                            {tag}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <button 
                                type="submit"
                                className="w-full mt-4 bg-warm-clay hover:bg-warm-clay/90 text-white font-bold py-3 rounded-lg shadow-lg shadow-warm-clay/20 transition-all transform hover:scale-[1.02]"
                            >
                                Join the Village
                            </button>
                            
                            <p className="text-[10px] text-center text-stone-400 mt-4">
                                No spam. Unsubscribe anytime. We respect your privacy.
                            </p>
                        </form>
                    </div>
                ) : (
                    <div className="p-12 text-center">
                        <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600 dark:text-green-400 animate-bounce">
                            <Check size={32} />
                        </div>
                        <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-4">You're In!</h2>
                        <p className="text-stone-500 dark:text-stone-400 mb-8">
                            Welcome to the community, {name}. Keep an eye on your inbox for your welcome guide.
                        </p>
                        <button 
                            onClick={closeModal}
                            className="bg-stone-900 dark:bg-stone-100 text-white dark:text-stone-900 px-8 py-2 rounded-full font-medium hover:bg-stone-800 dark:hover:bg-stone-200 transition-colors"
                        >
                            Back to reading
                        </button>
                    </div>
                )}
            </div>
        </div>
      )}
    </SubscribeContext.Provider>
  );
};
