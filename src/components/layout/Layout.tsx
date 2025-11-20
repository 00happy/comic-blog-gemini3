import React, { useEffect, useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Footer } from './Footer';
import { useKonamiCode } from '../../hooks/useKonamiCode';
import { SecretOverlay } from '../comic/SecretOverlay';
import { AnimatePresence } from 'framer-motion';

export const Layout: React.FC = () => {
  const konamiTriggered = useKonamiCode();
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    if (konamiTriggered) {
      setShowSecret(true);
    }
  }, [konamiTriggered]);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Header />
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 py-8 relative z-10">
         <Outlet />
      </main>
      <Footer />
      
      {/* Decorative background elements */}
      <div className="fixed bottom-10 left-10 w-20 h-20 bg-comic-yellow rounded-full mix-blend-multiply opacity-20 pointer-events-none animate-float blur-xl" />
      <div className="fixed top-20 right-10 w-32 h-32 bg-comic-blue rounded-full mix-blend-multiply opacity-20 pointer-events-none animate-float blur-xl delay-1000" />
      
      <AnimatePresence>
        {showSecret && <SecretOverlay onClose={() => setShowSecret(false)} />}
      </AnimatePresence>
    </div>
  );
};
