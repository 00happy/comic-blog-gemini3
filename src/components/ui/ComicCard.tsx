import React from 'react';
import { motion } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

interface ComicCardProps {
  children: React.ReactNode;
  className?: string;
  title?: string;
  imageUrl?: string;
  delay?: number;
}

export const ComicCard: React.FC<ComicCardProps> = ({ 
  children, 
  className, 
  title, 
  imageUrl,
  delay = 0 
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50, rotate: Math.random() * 4 - 2 }}
      whileInView={{ opacity: 1, y: 0, rotate: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay, type: "spring", stiffness: 100 }}
      whileHover={{ scale: 1.02, rotate: 1, zIndex: 10 }}
      className={twMerge(
        'bg-white border-3 border-comic-black shadow-comic-hard flex flex-col overflow-hidden',
        className
      )}
    >
      {imageUrl && (
        <div className="relative h-48 overflow-hidden border-b-3 border-comic-black group">
          <img 
            src={imageUrl} 
            alt={title} 
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-comic-black/20 opacity-0 group-hover:opacity-100 transition-opacity" />
        </div>
      )}
      
      <div className="p-4 flex-1 flex flex-col">
        {title && (
          <h3 className="text-2xl font-comic-heading mb-2 leading-none">
            {title}
          </h3>
        )}
        <div className="font-comic-body text-lg flex-1">
          {children}
        </div>
      </div>
    </motion.div>
  );
};

