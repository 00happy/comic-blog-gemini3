import React from 'react';
import { ComicCard } from '../components/ui/ComicCard';
import { ComicButton } from '../components/ui/ComicButton';
import { MOCK_POSTS } from '../utils/mockData';
import { motion } from 'framer-motion';

export const Home: React.FC = () => {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative py-12 text-center">
        <motion.h1 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', bounce: 0.5 }}
          className="text-6xl md:text-8xl font-comic-heading mb-6 text-comic-black drop-shadow-[4px_4px_0_#fff]"
        >
          WELCOME TO THE <br/>
          <span className="text-comic-red bg-white px-4 border-3 border-comic-black inline-block transform -rotate-2 shadow-comic-hard">
            COMIC VERSE
          </span>
        </motion.h1>
        <p className="text-2xl font-comic-body max-w-2xl mx-auto mb-8">
          Coding adventures, epic tutorials, and legendary bugs squashed daily!
        </p>
      </section>

      {/* Posts Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {MOCK_POSTS.map((post, index) => (
          <ComicCard 
            key={post.id} 
            title={post.title} 
            imageUrl={post.image}
            delay={index * 0.1}
            className="h-full"
          >
            <div className="flex justify-between items-center text-sm text-gray-500 mb-3 font-bold">
               <span className="bg-comic-yellow px-2 py-1 border-2 border-comic-black text-black text-xs uppercase tracking-wider transform -rotate-1">
                 {post.category}
               </span>
               <span>{post.date}</span>
            </div>
            <p className="mb-6 line-clamp-3">{post.excerpt}</p>
            
            <div className="mt-auto pt-4 border-t-2 border-dashed border-gray-300 flex justify-between items-center">
              <span className="text-sm font-bold text-comic-blue">By {post.author}</span>
              <ComicButton variant="primary" className="text-sm px-4 py-1">
                Read!
              </ComicButton>
            </div>
          </ComicCard>
        ))}
      </section>

      {/* Pagination / Load More */}
      <div className="flex justify-center py-12">
        <ComicButton variant="secondary" className="text-2xl px-12 py-4 animate-float">
           LOAD MORE ADVENTURES!
        </ComicButton>
      </div>
    </div>
  );
};

