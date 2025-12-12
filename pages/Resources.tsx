
import React, { useState } from 'react';
import { CreditCard, TrendingUp, Book, Users, Smartphone, Landmark, PieChart } from 'lucide-react';
import { creditCards, investmentTools, bookRecommendations } from '../data';

const Resources: React.FC = () => {
  const [imageError, setImageError] = useState<Record<string, boolean>>({});

  const handleImageError = (id: string) => {
    setImageError(prev => ({ ...prev, [id]: true }));
  };

  const getIcon = (iconName: string | undefined) => {
    switch (iconName) {
        case 'Users': return <Users size={32} />;
        case 'Smartphone': return <Smartphone size={32} />;
        case 'Landmark': return <Landmark size={32} />;
        default: return <PieChart size={32} />;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-stone-950 min-h-screen transition-colors duration-300">
       <div className="bg-stone-900 dark:bg-black text-stone-50 py-20">
            <div className="max-w-4xl mx-auto px-4 text-center">
                <h1 className="text-4xl font-serif font-bold mb-4">Resources & Tools</h1>
                <p className="text-stone-400 text-lg">
                    The apps, cards, and books that helped me go from $0 to financial stability.
                    <br/><span className="text-xs opacity-60">*Contains affiliate links which support the blog.*</span>
                </p>
            </div>
       </div>

       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
            
            {/* Credit Cards */}
            <div className="mb-20">
                <div className="flex items-center mb-8 gap-3">
                    <div className="p-3 bg-warm-clay/10 rounded-full text-warm-clay">
                        <CreditCard size={24} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">Travel Hacking Favorites</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {creditCards.map(card => (
                        <a 
                            key={card.id} 
                            href={card.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-white dark:bg-stone-900 p-6 rounded-xl shadow-sm border border-stone-100 dark:border-stone-800 flex flex-col hover:shadow-lg transition-all duration-300 group cursor-pointer"
                        >
                            <div className={`h-40 bg-gradient-to-r ${card.colorClass} rounded-lg mb-6 flex items-center justify-center text-white font-bold shadow-lg`}>
                                {card.badge}
                            </div>
                            <h3 className="font-bold text-lg mb-2 text-stone-900 dark:text-stone-100">{card.title}</h3>
                            <p className="text-sm text-stone-500 dark:text-stone-400 mb-4 flex-1">
                                {card.description}
                            </p>
                            {/* Visual button style, but part of the main anchor */}
                            <div className="w-full text-center py-2 border-2 border-stone-900 dark:border-stone-700 text-stone-900 dark:text-stone-300 font-medium rounded-lg group-hover:bg-stone-900 group-hover:text-white dark:group-hover:bg-stone-700 transition-all">
                                {card.ctaText}
                            </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Investments */}
            <div className="mb-20">
                <div className="flex items-center mb-8 gap-3">
                    <div className="p-3 bg-muted-green/10 rounded-full text-muted-green">
                        <TrendingUp size={24} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">Investing Platforms</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {investmentTools.map(tool => (
                        <a 
                            key={tool.id} 
                            href={tool.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group bg-white dark:bg-stone-900 p-6 rounded-xl border border-stone-100 dark:border-stone-800 flex flex-col gap-6 hover:shadow-xl hover:shadow-stone-200/50 dark:hover:shadow-stone-900/50 transition-all duration-300 cursor-pointer"
                        >
                             <div className="flex justify-between items-start">
                                 {/* App Icon Style - Sleek Modern Look with NO background container */}
                                 {tool.logoUrl && !imageError[tool.id] ? (
                                    <div className="w-20 h-12 flex items-center justify-start group-hover:scale-105 transition-transform duration-300">
                                        <img 
                                            src={tool.logoUrl} 
                                            alt={tool.title} 
                                            className="w-full h-full object-contain object-left" 
                                            onError={() => handleImageError(tool.id)}
                                        />
                                    </div>
                                 ) : (
                                    <div className={`w-16 h-16 rounded-[1.2rem] bg-gradient-to-br ${tool.colorClass || 'from-stone-700 to-stone-900'} flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-transform duration-300`}>
                                        {getIcon(tool.icon)}
                                    </div>
                                 )}
                             </div>
                             <div>
                                 <h3 className="font-bold text-xl mb-2 text-stone-900 dark:text-stone-100">{tool.title}</h3>
                                 <p className="text-stone-500 dark:text-stone-400 mb-4 text-sm leading-relaxed">
                                     {tool.description}
                                 </p>
                                 <span className="text-warm-clay font-medium group-hover:underline text-sm inline-flex items-center">
                                    {tool.ctaText}
                                 </span>
                             </div>
                        </a>
                    ))}
                </div>
            </div>

            {/* Book List */}
            <div>
                <div className="flex items-center mb-8 gap-3">
                    <div className="p-3 bg-stone-200 dark:bg-stone-800 rounded-full text-stone-700 dark:text-stone-300">
                        <Book size={24} />
                    </div>
                    <h2 className="text-2xl font-serif font-bold text-stone-900 dark:text-stone-100">Required Reading</h2>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    {bookRecommendations.map((book, i) => (
                        <a 
                            key={i} 
                            href={book.link}
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="group cursor-pointer block"
                        >
                            <div className="aspect-[2/3] bg-stone-200 dark:bg-stone-800 rounded-lg mb-3 shadow-md group-hover:shadow-xl transition-all overflow-hidden relative">
                                <img src={book.imageUrl} className="w-full h-full object-cover opacity-90 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" alt={book.title}/>
                            </div>
                            <h4 className="font-bold text-stone-800 dark:text-stone-300 text-sm group-hover:text-warm-clay transition-colors leading-tight">{book.title}</h4>
                            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">by {book.author}</p>
                        </a>
                    ))}
                </div>
            </div>

       </div>
    </div>
  );
};

export default Resources;
