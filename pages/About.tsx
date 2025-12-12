
import React from 'react';
import { timelineData } from '../data';
import { GraduationCap, Plane, TrendingUp, Briefcase, PiggyBank, Star } from 'lucide-react';

const About: React.FC = () => {
  const getIcon = (iconName: string | undefined) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap size={20} />;
      case 'Plane': return <Plane size={20} />;
      case 'TrendingUp': return <TrendingUp size={20} />;
      case 'Briefcase': return <Briefcase size={20} />;
      case 'PiggyBank': return <PiggyBank size={20} />;
      default: return <Star size={20} />;
    }
  };

  return (
    <div className="bg-stone-50 dark:bg-stone-950 min-h-screen transition-colors duration-300">
      {/* Header */}
      <div className="bg-white dark:bg-stone-900 py-20 border-b border-stone-100 dark:border-stone-800">
          <div className="max-w-4xl mx-auto px-4 text-center">
             <div className="w-32 h-32 bg-stone-200 dark:bg-stone-800 rounded-full mx-auto mb-6 overflow-hidden">
                <img src="https://picsum.photos/400/400?grayscale" alt="Author" className="w-full h-full object-cover" />
             </div>
             <h1 className="text-4xl font-serif font-bold text-stone-900 dark:text-stone-100 mb-6">Hi, I'm [Your Name]</h1>
             <p className="text-xl text-stone-600 dark:text-stone-400 leading-relaxed font-light">
                I grew up believing money was something to fear. Now, I use it as a tool to build freedom.
                This blog is the resource I wish I had when I was 18.
             </p>
          </div>
      </div>

      <div className="max-w-3xl mx-auto px-4 py-16">
          <div className="prose prose-stone dark:prose-invert prose-lg mx-auto mb-32">
            <h3 className="font-serif text-2xl font-bold text-stone-800 dark:text-stone-100 mb-8">My Story</h3>
            <p className="mb-8">
                Starting on the Road From Zero means you are often the first to navigate complex systems—universities, 
                corporate jobs, and yes, the financial world. There is no roadmap. There is no inheritance waiting.
            </p>
            <p>
                I started this blog to document the messy, confusing, and ultimately rewarding journey of building wealth 
                from ground zero. I write about the specific challenges we face: the guilt of spending money on ourselves, 
                supporting family members, and the "imposter syndrome" of entering wealthy spaces.
            </p>
          </div>

          {/* Timeline */}
          <div>
             <h3 className="font-serif text-3xl font-bold text-stone-900 dark:text-stone-100 mb-16 text-center">The Journey So Far</h3>
             
             {/* Timeline Container */}
             <div className="relative">
                {/* Central Line (Desktop) / Left Line (Mobile) */}
                <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-px bg-stone-200 dark:bg-stone-800 md:-translate-x-1/2"></div>
                
                <div className="space-y-8">
                  {timelineData.map((item, index) => {
                      const isEven = index % 2 === 0;
                      return (
                        <div key={index} className="relative flex flex-col md:flex-row items-center w-full group">
                            
                            {/* Icon - Absolute Center */}
                            <div className="absolute left-8 md:left-1/2 -translate-x-1/2 w-12 h-12 rounded-full bg-white dark:bg-stone-900 border-4 border-stone-200 dark:border-stone-800 group-hover:border-warm-clay group-hover:scale-110 transition-all duration-300 z-10 flex items-center justify-center text-stone-400 group-hover:text-warm-clay shadow-sm">
                                {getIcon(item.icon)}
                            </div>

                            {/* Left Side (Desktop: Content if Even, Spacer if Odd) */}
                            <div className={`hidden md:block w-1/2 pr-16 text-right ${isEven ? '' : 'invisible'}`}>
                                <span className="inline-block px-3 py-1 bg-warm-clay/10 text-warm-clay font-bold text-sm rounded-full mb-2">{item.year}</span>
                                <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors">{item.title}</h4>
                                <p className="text-stone-500 dark:text-stone-400 text-sm">{item.desc}</p>
                            </div>

                            {/* Right Side (Desktop: Content if Odd, Spacer if Even) */}
                            <div className={`hidden md:block w-1/2 pl-16 text-left ${!isEven ? '' : 'invisible'}`}>
                                <span className="inline-block px-3 py-1 bg-warm-clay/10 text-warm-clay font-bold text-sm rounded-full mb-2">{item.year}</span>
                                <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors">{item.title}</h4>
                                <p className="text-stone-500 dark:text-stone-400 text-sm">{item.desc}</p>
                            </div>

                            {/* Mobile Content (Always visible on mobile, Hidden on Desktop) */}
                            <div className="md:hidden w-full pl-24 pr-4 py-2">
                                <span className="inline-block px-3 py-1 bg-warm-clay/10 text-warm-clay font-bold text-sm rounded-full mb-2">{item.year}</span>
                                <h4 className="text-xl font-bold text-stone-900 dark:text-stone-100 mb-2 group-hover:text-warm-clay transition-colors">{item.title}</h4>
                                <p className="text-stone-500 dark:text-stone-400 text-sm">{item.desc}</p>
                            </div>
                        </div>
                      );
                  })}
                </div>
             </div>
          </div>
      </div>
    </div>
  );
};

export default About;
