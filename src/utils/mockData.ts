export interface Post {
  id: string;
  title: string;
  excerpt: string;
  category: string;
  image: string;
  date: string;
  author: string;
}

export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    title: 'THE AMAZING SPIDER-WEB DESIGN',
    excerpt: 'How to build sticky navigations that capture your users like a fly in a web!',
    category: 'Tech',
    image: 'https://picsum.photos/seed/spider/800/600',
    date: 'NOV 20, 2025',
    author: 'Peter P.'
  },
  {
    id: '2',
    title: 'KAPOW! HANDLING ERRORS GRACEFULLY',
    excerpt: 'Don\'t let your app crash and burn. Learn the art of error boundaries.',
    category: 'Guide',
    image: 'https://picsum.photos/seed/crash/800/600',
    date: 'NOV 18, 2025',
    author: 'Bruce B.'
  },
  {
    id: '3',
    title: 'CSS GRID: THE MULTIVERSE OF LAYOUTS',
    excerpt: 'Exploring infinite dimensions of layout possibilities with Grid and Flexbox.',
    category: 'CSS',
    image: 'https://picsum.photos/seed/grid/800/600',
    date: 'NOV 15, 2025',
    author: 'Strange Dr.'
  },
  {
    id: '4',
    title: 'REACT HOOKS: WITH GREAT POWER...',
    excerpt: 'Comes great responsibility. avoiding infinite loops in useEffect.',
    category: 'React',
    image: 'https://picsum.photos/seed/hooks/800/600',
    date: 'NOV 10, 2025',
    author: 'Tony S.'
  },
  {
    id: '5',
    title: 'OPTIMIZING PERFORMANCE FOR SUPER SPEED',
    excerpt: 'Make your site load faster than a speeding bullet.',
    category: 'Performance',
    image: 'https://picsum.photos/seed/speed/800/600',
    date: 'NOV 05, 2025',
    author: 'Barry A.'
  },
  {
    id: '6',
    title: 'THE DARK KNIGHT MODE',
    excerpt: 'Implementing a system-aware dark mode that Gotham deserves.',
    category: 'UI/UX',
    image: 'https://picsum.photos/seed/bat/800/600',
    date: 'OCT 31, 2025',
    author: 'Alfred P.'
  }
];

