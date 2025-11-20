import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';

export const Header: React.FC = () => {
  const location = useLocation();
  
  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/archive', label: 'Archive' },
    { path: '/about', label: 'About' },
  ];

  return (
    <header className="sticky top-0 z-50 w-full px-4 py-4">
      <div className="max-w-7xl mx-auto bg-white border-3 border-comic-black shadow-comic-hard flex justify-between items-center px-6 py-3 relative overflow-hidden">
        {/* Logo */}
        <Link to="/" className="group relative z-10">
           <h1 className="text-4xl font-comic-heading text-comic-black uppercase transform -rotate-2 group-hover:rotate-0 transition-transform">
             Comic<span className="text-comic-red">Blog</span>
           </h1>
           <div className="absolute -top-4 -left-4 w-16 h-16 bg-comic-yellow rounded-full -z-10 opacity-50 group-hover:scale-125 transition-transform" />
        </Link>

        {/* Nav */}
        <nav className="flex gap-6">
          {navItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className="relative group"
            >
              <span className={clsx(
                "font-comic-heading text-xl uppercase tracking-wide relative z-10 transition-colors",
                location.pathname === item.path ? "text-comic-red" : "text-comic-black group-hover:text-comic-blue"
              )}>
                {item.label}
              </span>
              {location.pathname === item.path && (
                <motion.div 
                  layoutId="underline"
                  className="absolute -bottom-1 left-0 right-0 h-1 bg-comic-black rotate-1"
                />
              )}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
};

