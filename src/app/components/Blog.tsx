import { motion } from "motion/react";
import { Search, ChevronRight } from "lucide-react";
import { Seo } from "./Seo";

export function Blog() {
  const posts = [
    {
      id: 1,
      title: "The Meaning Behind Different Flowers in Bouquets",
      category: "Floral Guide",
      date: "June 15, 2026",
      image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?w=800&q=80",
      excerpt: "Discover the secret language of flowers. From the passion of red roses to the purity of white lilies, learn how to send the perfect message through your custom floral arrangements."
    },
    {
      id: 2,
      title: "How to Care for Your Resin Art Pieces",
      category: "Care Guide",
      date: "May 28, 2026",
      image: "https://images.unsplash.com/photo-1601593346740-925612772716?w=800&q=80",
      excerpt: "Resin art is durable, but to keep its pristine, glass-like shine for years to come, there are a few important steps you should follow. Avoid direct sunlight and harsh chemicals."
    },
    {
      id: 3,
      title: "Behind the Scenes: Crafting the Bridal Suite Collection",
      category: "Studio Diary",
      date: "May 10, 2026",
      image: "https://images.unsplash.com/photo-1544457070-4cd773b4d71e?w=800&q=80",
      excerpt: "Take an exclusive peek into our Mumbai studio as our lead artisan Zoe Smith designs the latest Bridal Suite collection. It's all about preserving wedding memories."
    },
    {
      id: 4,
      title: "5 Unique Ways to Display Your Custom Resin Phone Case",
      category: "Style",
      date: "April 22, 2026",
      image: "https://images.unsplash.com/photo-1590736969955-71cc94801759?w=800&q=80",
      excerpt: "Your phone is always with you, making your phone case the ultimate accessory. Here's how to match your bespoke floral resin case with your everyday aesthetic."
    }
  ];

  return (
    <div className="pt-24 pb-20 px-4 md:px-8 max-w-7xl mx-auto min-h-screen bg-[#fdf8f4]">
      <Seo
        title="Blog | Craftzone"
        description="Craft guides, care tips, and stories from the makers behind Craftzone's handmade floral, resin and crochet pieces."
        path="/blog"
      />
      {/* Header */}
      <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
        <div>
          <h1 style={{ fontFamily: "'Playfair Display', serif" }} className="text-4xl md:text-5xl text-[#3b2a2a] mb-4">
            The Journal
          </h1>
          <p className="text-[#9a7e7e]">Stories, guides, and inspiration from the Craftzone studio.</p>
        </div>
        
        <div className="relative w-full md:w-72">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-[#c9a8b0]" />
          <input
            placeholder="Search articles..."
            className="w-full pl-12 pr-4 py-3 bg-white rounded-full border border-[rgba(180,140,140,0.2)] text-[#3b2a2a] placeholder:text-[#c9a8b0] outline-none focus:border-[#c47e8c] transition-colors"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap gap-3 mb-12 border-b border-[rgba(180,140,140,0.15)] pb-6">
        {["All", "Floral Guide", "Care Guide", "Studio Diary", "Style", "News"].map((cat, i) => (
          <button key={i} className={`px-5 py-2 rounded-full text-sm transition-colors ${i === 0 ? "bg-[#c47e8c] text-white" : "bg-white text-[#9a7e7e] hover:bg-[#f9dde5]/50 hover:text-[#c47e8c] border border-[rgba(180,140,140,0.15)]"}`}>
            {cat}
          </button>
        ))}
      </div>

      {/* Featured Post */}
      <div className="mb-16">
        <div className="bg-white rounded-[2rem] border border-[rgba(180,140,140,0.15)] overflow-hidden group cursor-pointer flex flex-col lg:flex-row">
          <div className="lg:w-3/5 overflow-hidden">
            <img src={posts[0].image} alt="Featured" className="w-full h-full object-cover aspect-video lg:aspect-auto group-hover:scale-105 transition-transform duration-700" />
          </div>
          <div className="lg:w-2/5 p-8 lg:p-12 flex flex-col justify-center">
            <div className="flex items-center gap-4 mb-4 text-xs font-bold uppercase tracking-wider">
              <span className="text-[#c47e8c]">{posts[0].category}</span>
              <span className="text-[#c9a8b0]">{posts[0].date}</span>
            </div>
            <h2 style={{ fontFamily: "'Playfair Display', serif" }} className="text-3xl lg:text-4xl text-[#3b2a2a] mb-6 leading-tight group-hover:text-[#c47e8c] transition-colors">
              {posts[0].title}
            </h2>
            <p className="text-[#9a7e7e] leading-relaxed mb-8">
              {posts[0].excerpt}
            </p>
            <button className="flex items-center gap-2 text-[#3b2a2a] font-bold uppercase tracking-wider text-sm group-hover:text-[#c47e8c] transition-colors w-fit">
              Read Article <ChevronRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>

      {/* Grid Posts */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {posts.slice(1).map((post) => (
          <div key={post.id} className="bg-white rounded-[2rem] border border-[rgba(180,140,140,0.15)] overflow-hidden group cursor-pointer flex flex-col h-full">
            <div className="overflow-hidden aspect-[4/3]">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 flex flex-col flex-1">
              <div className="flex items-center justify-between mb-4 text-xs font-bold uppercase tracking-wider">
                <span className="text-[#c47e8c]">{post.category}</span>
                <span className="text-[#c9a8b0]">{post.date}</span>
              </div>
              <h3 style={{ fontFamily: "'Playfair Display', serif" }} className="text-2xl text-[#3b2a2a] mb-4 group-hover:text-[#c47e8c] transition-colors">
                {post.title}
              </h3>
              <p className="text-[#9a7e7e] text-sm leading-relaxed mb-6 flex-1">
                {post.excerpt}
              </p>
              <button className="flex items-center gap-2 text-[#c47e8c] font-bold uppercase tracking-wider text-xs">
                Read More <ChevronRight size={14} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center">
        <button className="px-8 py-3 bg-white border border-[#c47e8c] text-[#c47e8c] rounded-full font-medium hover:bg-[#c47e8c] hover:text-white transition-colors shadow-sm">
          Load More Articles
        </button>
      </div>

    </div>
  );
}
