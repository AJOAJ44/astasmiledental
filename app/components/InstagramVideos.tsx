'use client';

import { useState, useEffect } from 'react';

interface PostItem {
  id: string;
  url: string;
  image: string;
  title: string;
  views: string;
  isVideo?: boolean;
}

const posts: PostItem[] = [
  {
    id: '1',
    url: 'https://www.instagram.com/p/DWjgcWqDONh/',
    image: 'https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&h=750&fit=crop',
    title: 'Smile Transformation',
    views: '2.5K'
  },
  {
    id: '2',
    url: 'https://www.instagram.com/p/DWjgcWqDONh/',
    image: 'https://images.unsplash.com/photo-1629909613654-28e377c37b09?w=600&h=750&fit=crop',
    title: 'Before & After',
    views: '1.8K',
    isVideo: true
  },
  {
    id: '3',
    url: 'https://www.instagram.com/p/DWo3tT4jWJZ/',
    image: 'https://images.unsplash.com/photo-1598256989800-fe5f95da9787?w=600&h=750&fit=crop',
    title: 'Patient Review',
    views: '3.2K'
  }
];

export default function InstagramVideos() {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % posts.length);
    }, 6000);
    
    return () => clearInterval(interval);
  }, []);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % posts.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + posts.length) % posts.length);
  };

  return (
    <section className="py-12 md:py-20 lg:py-24 bg-gradient-to-b from-white to-surface overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8 md:mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-secondary-container/20 backdrop-blur-md border border-secondary-container/30 text-secondary font-label-sm rounded-full mb-4 sm:mb-6">
            <span className="w-2 h-2 bg-secondary-container rounded-full animate-pulse"></span>
            OUR INSTAGRAM
          </span>
          <h2 className="font-h2 text-2xl sm:text-3xl md:text-4xl lg:text-h2 text-primary mb-4">
            Follow Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-secondary to-[#11edff]">Journey</span>
          </h2>
          <a 
            href="https://www.instagram.com/asta_smile" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 sm:gap-2 text-secondary font-button text-sm sm:text-base hover:underline"
          >
            @asta_smile
            <span className="material-symbols-outlined text-sm">open_in_new</span>
          </a>
        </div>

        <div className="relative w-full max-w-sm sm:max-w-md md:max-w-lg lg:max-w-xl mx-auto">
          <div className="relative w-full" style={{ paddingBottom: '125%' }}>
            <div className="absolute inset-0 rounded-2xl sm:rounded-3xl overflow-hidden shadow-xl sm:shadow-2xl bg-primary">
              {posts.map((post, index) => (
                <a
                  key={post.id}
                  href={post.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`absolute inset-0 transition-all duration-500 group ${
                    index === currentIndex 
                      ? 'opacity-100 scale-100 z-10' 
                      : 'opacity-0 scale-95 z-0'
                  }`}
                >
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover"
                  />
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                  <div className="absolute inset-0 flex items-center justify-center bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div className="w-16 h-16 sm:w-20 sm:h-20 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform">
                      <span className="material-symbols-outlined text-4xl sm:text-5xl text-[#E1306C]">play_arrow</span>
                    </div>
                  </div>

                  <div className="absolute bottom-3 sm:bottom-4 left-3 sm:left-4 right-3 sm:right-4">
                    <div className="flex items-center gap-2 bg-black/50 backdrop-blur-sm px-3 py-1.5 sm:px-4 sm:py-2 rounded-full w-fit">
                      <span className="material-symbols-outlined text-white text-sm">visibility</span>
                      <span className="text-white text-xs sm:text-sm font-medium">{post.views} views</span>
                    </div>
                  </div>

                  <div className="absolute top-3 sm:top-4 right-3 sm:right-4">
                    <div className="flex items-center gap-1.5 sm:gap-2 bg-gradient-to-r from-purple-600 to-pink-500 px-3 py-1.5 sm:px-4 sm:py-2 rounded-full">
                      <span className="material-symbols-outlined text-white text-xs" data-weight="fill">album</span>
                      <span className="text-white text-xs sm:text-sm font-medium">Reel</span>
                    </div>
                  </div>

                  <div className="absolute top-3 sm:top-4 left-3 sm:left-4">
                    <div className="flex items-center gap-2 bg-white/90 backdrop-blur-sm px-2 py-1.5 sm:px-3 sm:py-2 rounded-full">
                      <span className="material-symbols-outlined text-[#E1306C] text-sm" data-weight="fill">favorite</span>
                      <span className="text-primary text-xs sm:text-sm font-medium">Watch on Instagram</span>
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </div>

          <button 
            onClick={handlePrev}
            className="absolute left-2 sm:left-3 md:left-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all z-20 group"
          >
            <span className="material-symbols-outlined text-primary text-lg sm:text-xl group-hover:-translate-x-0.5 transition-transform">chevron_left</span>
          </button>
          
          <button 
            onClick={handleNext}
            className="absolute right-2 sm:right-3 md:right-4 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 bg-white/90 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-all z-20 group"
          >
            <span className="material-symbols-outlined text-primary text-lg sm:text-xl group-hover:translate-x-0.5 transition-transform">chevron_right</span>
          </button>

          <div className="flex justify-center gap-2 sm:gap-3 mt-4 sm:mt-6">
            {posts.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 sm:h-3 rounded-full transition-all duration-300 ${
                  index === currentIndex 
                    ? 'bg-secondary w-6 sm:w-8' 
                    : 'bg-slate-300 hover:bg-slate-400 w-2 sm:w-3'
                }`}
              />
            ))}
          </div>
        </div>

        <p className="text-center text-on-surface-variant text-sm mt-6 flex items-center justify-center gap-2">
          <span className="material-symbols-outlined text-sm">info</span>
          Tap to watch on Instagram
        </p>
      </div>
    </section>
  );
}