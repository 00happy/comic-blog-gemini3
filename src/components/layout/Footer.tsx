import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="mt-20 py-10 bg-comic-black text-white border-t-5 border-comic-black">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h2 className="text-3xl font-comic-heading text-comic-yellow mb-2">THANKS FOR READING!</h2>
          <p className="font-comic-body text-gray-400">© {new Date().getFullYear()} ComicBlog. No Rights Reserved.</p>
        </div>
        
        <div className="flex gap-4">
          {/* Social placeholders */}
          {['Twitter', 'GitHub', 'RSS'].map((social) => (
             <a key={social} href="#" className="font-comic-heading text-xl hover:text-comic-yellow hover:underline transform hover:-rotate-3 transition-all">
               {social}
             </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

