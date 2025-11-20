import React from 'react';
import { motion } from 'framer-motion';

export const SecretOverlay: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center text-center p-4"
    >
      <motion.h1 
        initial={{ scale: 0, rotate: -180 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", duration: 1.5 }}
        className="text-6xl md:text-9xl font-comic-heading text-comic-yellow mb-8 drop-shadow-[0_0_20px_rgba(255,215,0,0.5)]"
      >
        SECRET MODE <br/> UNLOCKED!
      </motion.h1>
      
      <motion.div 
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 1 }}
      >
        <p className="text-white font-comic-body text-2xl mb-8">
          You found the hidden stash! 
          <span className="block mt-2 text-comic-red">Spider-Sense Tingling!</span>
        </p>
        
        <button 
          onClick={onClose}
          className="bg-comic-red text-white font-comic-heading text-2xl px-8 py-3 border-4 border-white transform hover:scale-110 transition-transform"
        >
          ENTER THE MULTIVERSE
        </button>
      </motion.div>
    </motion.div>
  );
};

