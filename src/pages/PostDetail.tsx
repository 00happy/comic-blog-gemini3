import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { MOCK_POSTS } from '../utils/mockData';
import { ComicButton } from '../components/ui/ComicButton';
import { motion } from 'framer-motion';

export const PostDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const post = MOCK_POSTS.find(p => p.id === id);

  if (!post) {
    return <div className="text-center py-20 font-comic-heading text-4xl">POST MISSING IN ACTION!</div>;
  }

  return (
    <motion.article 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-4xl mx-auto"
    >
      {/* Hero Image Frame */}
      <div className="border-5 border-comic-black shadow-comic-hard-lg p-2 bg-white mb-8 transform -rotate-1">
        <img 
          src={post.image} 
          alt={post.title} 
          className="w-full h-96 object-cover border-3 border-comic-black grayscale hover:grayscale-0 transition-all duration-500"
        />
      </div>

      {/* Header */}
      <header className="mb-8 text-center">
        <div className="inline-block bg-comic-yellow border-3 border-comic-black px-4 py-1 font-comic-heading text-xl mb-4 transform rotate-2">
          {post.category}
        </div>
        <h1 className="text-5xl md:text-7xl font-comic-heading text-comic-black mb-4 drop-shadow-[3px_3px_0_#fff]">
          {post.title}
        </h1>
        <div className="flex justify-center gap-4 font-comic-body text-gray-600 font-bold">
          <span>{post.date}</span>
          <span>•</span>
          <span>{post.author}</span>
        </div>
      </header>

      {/* Content Body */}
      <div className="bg-white border-3 border-comic-black shadow-comic-hard p-8 md:p-12 font-comic-body text-xl leading-relaxed relative">
        
        {/* Decorative corner text */}
        <span className="absolute -top-6 -left-6 text-6xl font-comic-heading text-comic-red transform -rotate-12 drop-shadow-[2px_2px_0_#000]">
          POW!
        </span>

        <p className="mb-6 first-letter:text-7xl first-letter:font-comic-heading first-letter:mr-3 first-letter:float-left first-letter:text-comic-blue">
          {post.excerpt}
          Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
        </p>
        
        <p className="mb-6">
          Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
        </p>
        
        <blockquote className="border-l-5 border-comic-yellow pl-6 italic my-8 text-2xl font-bold text-comic-black bg-gray-50 py-4 pr-4">
          "With great power comes great responsibility... and cleaner code!"
        </blockquote>
        
        <p>
          Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore veritatis et quasi architecto beatae vitae dicta sunt explicabo.
        </p>
      </div>

      {/* Back Button */}
      <div className="mt-12 text-center">
        <Link to="/">
          <ComicButton variant="accent">
            &larr; BACK TO BASE
          </ComicButton>
        </Link>
      </div>
    </motion.article>
  );
};

