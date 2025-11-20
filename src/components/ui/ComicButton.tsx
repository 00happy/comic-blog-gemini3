import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { twMerge } from 'tailwind-merge';

interface ComicButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'accent';
  children: React.ReactNode;
}

export const ComicButton: React.FC<ComicButtonProps> = ({ 
  className, 
  variant = 'primary', 
  children, 
  ...props 
}) => {
  const variants = {
    primary: 'bg-comic-yellow hover:bg-yellow-300',
    secondary: 'bg-comic-red text-white hover:bg-red-500',
    accent: 'bg-comic-blue text-white hover:bg-blue-400',
  };

  return (
    <motion.button
      className={twMerge(
        'px-6 py-2 font-comic-heading text-xl uppercase tracking-widest',
        'border-3 border-comic-black shadow-comic-hard relative overflow-hidden',
        variants[variant],
        className
      )}
      whileHover={{ scale: 1.05, rotate: -2 }}
      whileTap={{ scale: 0.95, x: 4, y: 4, boxShadow: '2px 2px 0px 0px #111111' }}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      {/* Shine effect */}
      <div className="absolute top-0 left-0 w-full h-full bg-white opacity-0 hover:opacity-10 transition-opacity pointer-events-none" />
    </motion.button>
  );
};
