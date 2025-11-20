import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Layout } from './components/layout/Layout';
import { Home } from './pages/Home';
import { PostDetail } from './pages/PostDetail';

// Placeholders
const Archive = () => <div className="text-4xl font-comic-heading text-center py-20">ARCHIVE LOCKED! (Coming Soon)</div>;
const About = () => <div className="text-4xl font-comic-heading text-center py-20">SECRET IDENTITY REVEALED SOON!</div>;

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="archive" element={<Archive />} />
          <Route path="about" element={<About />} />
          <Route path="post/:id" element={<PostDetail />} />
          {/* 404 */}
          <Route path="*" element={<div className="text-4xl text-center py-20">404: PAGE LOST IN THE MULTIVERSE</div>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
