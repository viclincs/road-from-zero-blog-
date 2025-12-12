
import { BlogPost, Category, ForumPost, ResourceItem, BookItem, TimelineItem, CountryData, ProductReview } from './types';

// Helper to calculate read time dynamically based on word count
export const calculateReadTime = (content: string): string => {
  const wordsPerMinute = 200;
  // Strip HTML tags to count actual words
  const text = content.replace(/<[^>]*>/g, ''); 
  const wordCount = text.split(/\s+/).length;
  const minutes = Math.ceil(wordCount / wordsPerMinute);
  return `${minutes} min read`;
};

// --- PRODUCT REVIEWS DATA ---
export const initialProductReviews: ProductReview[] = [
    {
        id: 'pr1',
        productName: 'Osprey Farpoint 40L',
        rating: 5,
        review: 'The absolute best carry-on backpack for digital nomads. Indestructible and fits Ryanair limits perfectly.',
        affiliateLink: 'https://amazon.com',
        dateAdded: new Date().toISOString()
    },
    {
        id: 'pr2',
        productName: 'Sony WH-1000XM4',
        rating: 5,
        review: 'Essential for hostel living. The noise cancellation creates a private sanctuary anywhere.',
        affiliateLink: 'https://amazon.com',
        dateAdded: new Date().toISOString()
    }
];

// --- ABOUT PAGE DATA ---
export const timelineData: TimelineItem[] = [
    { 
        year: '2023', 
        title: 'Financial Independence', 
        desc: 'Hit $100k net worth milestone while traveling to 10 countries. The systems are now running on autopilot.', 
        icon: 'TrendingUp' 
    },
    { 
        year: '2019', 
        title: 'Graduation', 
        desc: 'Graduated debt-free thanks to scholarships and side hustles. Starting net worth: $15k.', 
        icon: 'GraduationCap' 
    },
    { 
        year: '2018', 
        title: 'First Trip Abroad', 
        desc: 'Saved enough to study abroad in Spain. The travel bug bit hard, changing my perspective on money forever.', 
        icon: 'Plane' 
    },
    { 
        year: '2016', 
        title: 'The Beginning', 
        desc: 'Accepted into university and started the hustle. Worked 3 campus jobs while learning about Roth IRAs from dusty library books.', 
        icon: 'PiggyBank' 
    }
];

// --- TOOLS PAGE DATA ---
export const visitedCountries: CountryData[] = [
    { 
        id: "USA", 
        name: "United States", 
        year: "2015", 
        description: "Home base. Explored 15 National Parks and counting.", 
        link: "/blog/1"
    },
    { 
        id: "VNM", 
        name: "Vietnam", 
        year: "2023", 
        description: "3 weeks backpacking from Hanoi to HCMC. Best street food in the world.", 
        link: "/blog/2" 
    },
    { 
        id: "FRA", 
        name: "France", 
        year: "2018", 
        description: "Study abroad semester. Lived on baguettes and student discounts.", 
        link: "/blog/5" 
    },
    { 
        id: "JPN", 
        name: "Japan", 
        year: "2024", 
        description: "Cherry blossoms, konbini snacks, and navigating the Tokyo metro.", 
        link: "/blog/4" 
    },
    {
        id: "ESP",
        name: "Spain",
        year: "2018", 
        description: "My first solo trip. Fell in love with the architecture and tapas culture.", 
        link: "/about"
    }
];

// --- RESOURCES PAGE DATA ---
export const creditCards: ResourceItem[] = [
    {
        id: 'venture-x',
        title: 'Capital One Venture X',
        description: 'The "pays for itself" premium card. Lounge access, $300 travel credit, and 2x on everything.',
        link: 'https://www.capitalone.com/credit-cards/venture-x/',
        ctaText: 'Apply Now',
        badge: 'VENTURE X',
        colorClass: 'from-blue-600 to-blue-800 shadow-blue-600/20'
    },
    {
        id: 'amex-gold',
        title: 'Amex Gold Card',
        description: 'Best for foodies. 4x points on dining and groceries. The daily driver for most of my spend.',
        link: 'https://www.americanexpress.com/us/credit-cards/card/gold-card/',
        ctaText: 'Apply Now',
        badge: 'AMEX GOLD',
        colorClass: 'from-yellow-500 to-yellow-600 shadow-yellow-500/20'
    },
    {
        id: 'bilt',
        title: 'Bilt Mastercard®',
        description: 'The holy grail for renters. Earn 1x points on rent (up to 100k/yr) with no transaction fees.',
        link: 'https://www.biltrewards.com/card',
        ctaText: 'Apply Now',
        badge: 'BILT',
        colorClass: 'from-stone-800 to-stone-950 shadow-stone-900/20'
    }
];

export const investmentTools: ResourceItem[] = [
    {
        id: 'public',
        title: 'Public.com',
        description: 'Social investing meets high yields. Buy stocks, treasuries, and see what others buy.',
        link: 'https://public.com/',
        ctaText: 'Join Public →',
        icon: 'Users',
        // Wikimedia transparent SVG for clean look
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/6/62/Public.com_Logo.svg',
        colorClass: 'from-blue-500 to-cyan-400 shadow-blue-500/20'
    },
    {
        id: 'robinhood',
        title: 'Robinhood',
        description: 'Great for beginners. Simple UI, fractional shares, and IRA match.',
        link: 'https://robinhood.com/',
        ctaText: 'Get a free stock →',
        icon: 'Smartphone',
        // Wikimedia transparent SVG for clean look
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/e/e6/Robinhood_Logo.svg',
        colorClass: 'from-emerald-400 to-emerald-600 shadow-emerald-400/20'
    },
    {
        id: 'fidelity',
        title: 'Fidelity',
        description: 'The adult table. Where I keep my Roth IRA and long-term hold index funds.',
        link: 'https://www.fidelity.com/',
        ctaText: 'Open Account →',
        icon: 'Landmark',
        // Wikimedia transparent PNG for clean look (The SVG often has white text which disappears on white bg, using the black text PNG version)
        logoUrl: 'https://upload.wikimedia.org/wikipedia/commons/thumb/5/58/Fidelity_Investments_Logo.svg/2560px-Fidelity_Investments_Logo.svg.png',
        colorClass: 'from-green-700 to-green-900 shadow-green-700/20'
    }
];

export const bookRecommendations: BookItem[] = [
    { 
        title: "I Will Teach You To Be Rich", 
        imageUrl: "https://picsum.photos/seed/book1/300/450",
        author: "Ramit Sethi",
        link: "https://www.amazon.com/Will-Teach-You-Rich-Second/dp/1523505745"
    },
    { 
        title: "Psychology of Money", 
        imageUrl: "https://picsum.photos/seed/book2/300/450",
        author: "Morgan Housel",
        link: "https://www.amazon.com/Psychology-Money-Timeless-lessons-happiness/dp/0857197681"
    },
    { 
        title: "The Simple Path to Wealth", 
        imageUrl: "https://picsum.photos/seed/book3/300/450",
        author: "J.L. Collins",
        link: "https://www.amazon.com/Simple-Path-Wealth-financial-independence/dp/1533667926"
    },
    { 
        title: "Atomic Habits", 
        imageUrl: "https://picsum.photos/seed/book4/300/450",
        author: "James Clear",
        link: "https://www.amazon.com/Atomic-Habits-Proven-Build-Break/dp/0735211299"
    }
];


// --- BLOG POSTS ---
export const blogPosts: BlogPost[] = [
  {
    id: '1',
    title: "How I Saved $10k in College on a Minimum Wage Job",
    category: Category.FINANCE,
    date: "Oct 12, 2023",
    imageUrl: "https://picsum.photos/seed/money/800/600",
    views: 1240,
    excerpt: "It wasn't about skipping coffee. It was about strategic budgeting and finding hidden campus resources.",
    content: `
      <p>When I started college, my bank account had exactly $53.12 in it. The tuition was covered by grants, but living expenses? That was on me. Over four years, I managed to not only survive but save $10,000 while working a campus library job that paid $9.25 an hour. Here is exactly how I did it.</p>
      
      <h3>1. The "Zero-Based" Budget</h3>
      <p>I didn't just track my spending; I assigned every single dollar a job before it hit my account. If I made $300 that week:</p>
      <ul>
        <li>$150 went immediately to the "Rent/Food" digital envelope.</li>
        <li>$50 went to the "Emergency Fund" (high-yield savings).</li>
        <li>$50 was for "Guilt-Free Spending" (yes, even I needed coffee).</li>
        <li>$50 was invested (Roth IRA).</li>
      </ul>
      <p>By automating this, I removed the temptation to spend what I "thought" I had.</p>

      <h3>2. Campus Resources are Free Money</h3>
      <p>Most students ignore the resources their tuition already pays for. I ruthlessly exploited them:</p>
      <ul>
        <li><strong>Food:</strong> I attended every department seminar that offered lunch. "Physics and the Future of String Theory"? I'm there for the pizza.</li>
        <li><strong>Gym:</strong> Cancelled my $30/month membership and used the campus rec center.</li>
        <li><strong>Entertainment:</strong> The university movie theater and game room became my Friday night spots.</li>
      </ul>

      <h3>3. The Side Hustle Stack</h3>
      <p>My library job was steady, but it wasn't enough. I stacked income streams. I sold study guides for classes I aced. I participated in psychology department studies ($20 for an hour of surveys). I even resold thrifted textbooks on Amazon.</p>

      <blockquote>"It’s not about how much you make, it’s about how much you keep." – This cliché saved my life.</blockquote>

      <p>Saving that first $10k wasn't about deprivation. It was about building a safety net that allowed me to graduate with options, not just debt.</p>
    `
  },
  {
    id: '2',
    title: "Backpacking Vietnam: A Road From Zero Guide",
    category: Category.TRAVEL,
    date: "Nov 05, 2023",
    imageUrl: "https://picsum.photos/seed/vietnam/800/600",
    views: 3420,
    excerpt: "Reconnecting with my roots while navigating language barriers and budget hostels.",
    content: `
      <p>Stepping off the plane in Ho Chi Minh City, the humidity hit me like a physical wall. But deeper than the heat was the feeling of returning to a place I had never actually been. As a Vietnamese-American on the Road From Zero, this trip was more than a vacation; it was a pilgrimage.</p>

      <h3>Budget Breakdown</h3>
      <p>Vietnam is incredibly affordable, but "affordable" can still drain your wallet if you aren't careful. Here is what I spent for 3 weeks:</p>
      <ul>
        <li><strong>Accommodation:</strong> $150 (Hostels avg $7/night)</li>
        <li><strong>Food:</strong> $200 (Street food is king. Pho is $1.50)</li>
        <li><strong>Transport:</strong> $80 (Overnight sleeper buses)</li>
        <li><strong>Activities:</strong> $100 (Ha Long Bay tour, museums)</li>
      </ul>
      <p><strong>Total: $530</strong> (excluding flights, which I covered with Chase Sapphire points).</p>

      <h3>The Language Barrier</h3>
      <p>My parents speak fluent Vietnamese. I speak "kitchen Vietnamese"—enough to ask if the rice is ready, not enough to negotiate a taxi fare. I felt a pang of shame every time a local looked at me, expected fluency, and got broken phrases in return.</p>
      <p>But I learned that connection transcends grammar. Sharing a plastic stool on a sidewalk in Hanoi, drinking <em>ca phe sua da</em> with a stranger, we didn't need perfect words. We just needed to share the moment.</p>

      <h3>Must-Visit Spots</h3>
      <p>If you go, do not miss <strong>Hoi An</strong>. Yes, it's touristy, but the lanterns at night are magic. Rent a bike and ride out to the rice paddies. It’s where I finally felt the peace I was looking for.</p>
    `
  },
  {
    id: '3',
    title: "The Imposter Syndrome of Wealth Building",
    category: Category.MEMOIR,
    date: "Jan 15, 2024",
    imageUrl: "https://picsum.photos/seed/wealth/800/600",
    views: 5102,
    excerpt: "Why it feels weird to have money when you grew up with none, and how to overcome the guilt.",
    content: `
      <p>I remember the first time I saw more than $1,000 in my savings account. I didn't feel happy. I felt panicked. I felt like I was holding something that wasn't mine, something that would be taken away at any moment.</p>
      
      <h3>The Scarcity Mindset</h3>
      <p>Growing up low-income wires your brain differently. You learn that money is fleeting. You learn to spend it before it disappears (on repairs, on medical bills, on emergencies). Saving feels dangerous because it implies you believe the future will be okay. And where I’m from, assuming the future will be okay is a luxury.</p>

      <h3>Survivor's Guilt</h3>
      <p>As my net worth grew, so did the distance between me and my family. How do you talk about maxing out your 401k to parents who don't have a retirement fund? How do you explain you spent $2,000 on a vacation when that could cover their rent for two months?</p>
      <p>I realized I was dimming my own light to make others comfortable. But staying broke doesn't help the poor. By building my own stability, I am actually in a better position to help my family when it truly matters.</p>

      <h3>Breaking the Cycle</h3>
      <p>I am learning that wealth isn't just about the number in the bank. It's about the freedom to say "no" to toxic jobs. It's about the ability to buy organic food. It's about rest. Road From Zero wealth building is an act of revolution. We are breaking generational curses, one dollar at a time.</p>
    `
  },
  {
    id: '4',
    title: "Credit Cards 101: Don't Fear the Plastic",
    category: Category.FINANCE,
    date: "Feb 02, 2024",
    imageUrl: "https://picsum.photos/seed/cards/800/600",
    views: 890,
    excerpt: "My parents told me credit cards were evil. Here's why they are actually the best tool for free travel.",
    content: `
      <p>"Don't spend money you don't have." That was the golden rule in my house. And it's good advice. But it led to a fear of credit that almost cost me thousands in free travel.</p>
      
      <h3>Credit is a Tool, Not a Trap</h3>
      <p>The banks want you to fail. They want you to carry a balance and pay 25% interest. That is their business model. But if you are disciplined—if you treat your credit card like a debit card and pay it off in full every single month—you can beat them at their own game.</p>

      <h3>The Strategy</h3>
      <ol>
        <li><strong>Get a card with a sign-up bonus.</strong> My favorite starter is the Chase Sapphire Preferred.</li>
        <li><strong>Put all organic spend on it.</strong> Groceries, gas, insurance. Do NOT buy things you wouldn't buy anyway just to get points.</li>
        <li><strong>Pay it off every Friday.</strong> This keeps your utilization low and ensures you never forget a payment.</li>
        <li><strong>Redeem for travel.</strong> Transfer points to airline partners (like United or Hyatt) for maximum value. Never use points for cash back at 1 cent per point unless you are desperate.</li>
      </ol>

      <p>Last year, I flew roundtrip to Japan for $54 in taxes and fees. The ticket price was $1,400. That is the power of credit cards used responsibly.</p>
    `
  },
  {
    id: '5',
    title: "Studying Abroad as a Pell Grant Recipient",
    category: Category.TRAVEL,
    date: "Mar 10, 2024",
    imageUrl: "https://picsum.photos/seed/abroad/800/600",
    views: 1560,
    excerpt: "How to leverage scholarships like the Gilman to see the world for free.",
    content: `
      <p>I thought studying abroad was for rich kids. I thought it was a "vacation" I couldn't afford. I was wrong. Studying abroad was actually cheaper than staying at my home university.</p>

      <h3>The Benjamin A. Gilman Scholarship</h3>
      <p>If you receive a Federal Pell Grant, you are eligible for the Gilman. They give up to $5,000 for study abroad. I applied, wrote an essay about how international experience would help my career in public health, and got fully funded.</p>

      <h3>Other Funding Sources</h3>
      <ul>
        <li><strong>Departmental Grants:</strong> Ask your major's department head. They often have unused funds for student enrichment.</li>
        <li><strong>Diversity Abroad Scholarships:</strong> Targeted specifically at underrepresented students.</li>
        <li><strong>GoFundMe:</strong> Don't be too proud to ask your community. I raised $500 just by sharing my story on Facebook.</li>
      </ul>

      <p>Living in Spain taught me more than any classroom lecture. It taught me adaptability. It taught me that the American way isn't the only way. Do not let the price tag scare you off before you look at the funding.</p>
    `
  },
  {
    id: '6',
    title: "Salary Negotiation: A Road From Zero Perspective",
    category: Category.FINANCE,
    date: "Mar 20, 2024",
    imageUrl: "https://picsum.photos/seed/salary/800/600",
    views: 890,
    excerpt: "We are taught to be grateful for whatever we get. Here is why you need to ask for more.",
    content: "<p>Content placeholder... We are taught to be grateful for what we have, but in the corporate world, closed mouths don't get fed. Negotiating your first salary can compound to over $500,000 difference by the time you retire.</p>"
  },
  {
    id: '7',
    title: "Solo Travel in your 20s",
    category: Category.TRAVEL,
    date: "Apr 05, 2024",
    imageUrl: "https://picsum.photos/seed/solo/800/600",
    views: 120,
    excerpt: "The ultimate guide to staying safe, making friends, and enjoying your own company.",
    content: "<p>Content placeholder... Solo travel is the ultimate accelerator for personal growth. It forces you to rely on yourself, to solve problems on the fly, and to become comfortable with your own thoughts.</p>"
  },
  {
    id: '8',
    title: "Navigating Corporate Culture",
    category: Category.MEMOIR,
    date: "Apr 15, 2024",
    imageUrl: "https://picsum.photos/seed/office/800/600",
    views: 2300,
    excerpt: "Deciphering the unwritten rules of the white-collar world.",
    content: "<p>Content placeholder... The water cooler talk, the happy hours, the subtle networking. These were all foreign concepts to me. Here is how I learned to navigate the unwritten rules of corporate America without losing my identity.</p>"
  },
  {
    id: '9',
    title: "The Art of the Cheap Flight",
    category: Category.TRAVEL,
    date: "May 01, 2024",
    imageUrl: "https://picsum.photos/seed/flight/800/600",
    views: 4100,
    excerpt: "Using tools like Google Flights and Skyscanner to find mistakes fares.",
    content: "<p>Content placeholder... Flexibility is your best friend. If you can fly on a Tuesday instead of a Friday, you save 30%. If you can fly to a hub city and take a train, you save 50%.</p>"
  },
  {
    id: '10',
    title: "Investing for Beginners: ETFs vs Stocks",
    category: Category.FINANCE,
    date: "May 10, 2024",
    imageUrl: "https://picsum.photos/seed/etf/800/600",
    views: 670,
    excerpt: "Why picking individual stocks is a losing game, and what to do instead.",
    content: `
      <p class="lead">If you’ve ever turned on CNBC or scrolled through Finance Twitter (FinTwit), you’ve probably seen people screaming about "the next Amazon" or how "Crypto is going to the moon." It’s exciting. It’s flashy. And for 99% of beginners, it’s a trap.</p>
      <!-- content truncated for brevity -->
    `
  },
  {
    id: '11',
    title: "My Digital Nomad Setup",
    category: Category.LIFESTYLE,
    date: "May 12, 2024",
    imageUrl: "https://picsum.photos/seed/tech/800/600",
    views: 450,
    excerpt: "The tech I use to work from anywhere in the world.",
    content: "<p>Content placeholder... You don't need a lot of gear. A good laptop, a noise-canceling headset, and a reliable power bank are the trifecta of remote work productivity.</p>"
  }
];

// --- FORUM POSTS ---
export const initialForumPosts: ForumPost[] = [
  {
    id: 'f1',
    title: "Finally paid off my student loans!",
    author: "Sarah J.",
    authorInitial: "S",
    category: "Financial Wins",
    date: "2 hours ago",
    upvotes: 45,
    content: "It took 5 years of aggressive budgeting and side hustling, but I just submitted the final payment of $3,200. I feel like I can finally breathe. For anyone still in the trenches: it is possible. Keep going.",
    comments: [
        { id: 'c1', author: 'Mike T.', content: 'Huge congrats! That is a massive achievement.', date: '1 hour ago' },
        { id: 'c2', author: 'Elena R.', content: 'So inspiring. I have about $15k left. Did you use the avalanche method?', date: '30 mins ago' }
    ]
  },
  {
    id: 'f2',
    title: "Feeling out of place at my corporate job",
    author: "David L.",
    authorInitial: "D",
    category: "Vent/Support",
    date: "5 hours ago",
    upvotes: 28,
    content: "Everyone talks about their ski trips and summer homes in the Hamptons. I'm just trying to send money back to my parents. I feel like an alien in meetings sometimes. Does the imposter syndrome ever go away?",
    comments: [
        { id: 'c3', author: 'Jessica K.', content: 'It gets easier, but you just have to find your people. Look for ERGs (Employee Resource Groups).', date: '4 hours ago' },
        { id: 'c4', author: 'Admin', content: 'You earned your seat at that table just as much as they did. Your perspective is your superpower.', date: '2 hours ago', isAuthor: true }
    ]
  },
  {
    id: 'f3',
    title: "Best travel credit card for study abroad?",
    author: "Amara",
    authorInitial: "A",
    category: "Travel Help",
    date: "1 day ago",
    upvotes: 12,
    content: "I'm heading to London next semester! Super excited but worried about transaction fees. What card should I get? I have a thin credit file (score ~680).",
    comments: [
         { id: 'c5', author: 'TravelHacker', content: 'Capital One Quicksilver or SavorOne for students. No annual fee and no foreign transaction fees.', date: '1 day ago' }
    ]
  },
  {
    id: 'f4',
    title: "First time investing - is $50/month enough?",
    author: "Kevin W.",
    authorInitial: "K",
    category: "Career Advice",
    date: "2 days ago",
    upvotes: 8,
    content: "I just got my first 'real' job and I want to start investing. But after rent and food, I only have about $50 left over. Is it even worth starting with such a small amount, or should I wait until I can contribute more?",
    comments: [
        { id: 'c6', author: 'InvestorJane', content: 'YES! Compound interest needs time more than it needs money right now. Start today.', date: '2 days ago' },
        { id: 'c7', author: 'Tom', content: 'Look into fractional shares on apps like Fidelity or Robinhood.', date: '1 day ago' }
    ]
  },
  {
    id: 'f5',
    title: "Dealing with family pressure to lend money",
    author: "Maria S.",
    authorInitial: "M",
    category: "Vent/Support",
    date: "3 days ago",
    upvotes: 56,
    content: "Since I graduated, my extended family assumes I'm rich. I help where I can, but my uncle just asked for a $5k 'loan' for a business idea. I don't have that kind of liquidity. How do I say no without being the bad guy?",
    comments: []
  },
  {
    id: 'f6',
    title: "Packing for 3 months in SE Asia - help!",
    author: "TravelBug",
    authorInitial: "T",
    category: "Travel Help",
    date: "4 days ago",
    upvotes: 15,
    content: "I'm trying to stick to carry-on only (40L backpack). What are your absolute non-negotiables? And what did you pack that you never used?",
    comments: [
        { id: 'c8', author: 'NomadLife', content: 'Ditch the jeans. Too heavy and they never dry. Bring extra socks.', date: '3 days ago' }
    ]
  },
  {
    id: 'f7',
    title: "Switching careers from Non-profit to Tech?",
    author: "Alex P.",
    authorInitial: "A",
    category: "Career Advice",
    date: "5 days ago",
    upvotes: 21,
    content: "I love my mission-driven work but the pay isn't sustainable for my student loans. Has anyone made the jump to tech sales or customer success? How did you frame your transferrable skills?",
    comments: []
  },
  {
    id: 'f8',
    title: "Just hit $10k in my Emergency Fund!",
    author: "Jasmine",
    authorInitial: "J",
    category: "Financial Wins",
    date: "1 week ago",
    upvotes: 89,
    content: "It took me 3 years of saving every tax refund and bonus, but I finally have 6 months of expenses saved. I slept better last night than I have in years.",
    comments: [
        { id: 'c9', author: 'Sarah J.', content: 'Welcome to the peace of mind club! Congrats!', date: '6 days ago' }
    ]
  }
];
