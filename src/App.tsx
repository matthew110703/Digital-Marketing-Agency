import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import WhatsAppChat from './components/WhatsAppChat';
import GoogleAnalytics from './components/GoogleAnalytics';
import Home from './pages/Home';
import About from './pages/About';
import Services from './pages/Services';
import Portfolio from './pages/Portfolio';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import BlogPost1 from './pages/blogs/BlogPost1';
import BlogPost2 from './pages/blogs/BlogPost2';
import BlogPost3 from './pages/blogs/BlogPost3';

function App() {
  return (
    <Router>
      <GoogleAnalytics />
      <div className="min-h-screen bg-white flex flex-col">
        <Header />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/services" element={<Services />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog/digital-marketing-trends-2025" element={<BlogPost1 />} />
            <Route path="/blog/seo-strategies-success" element={<BlogPost2 />} />
            <Route path="/blog/social-media-roi-guide" element={<BlogPost3 />} />
          </Routes>
        </main>
        <Footer />
        <WhatsAppChat />
      </div>
    </Router>
  );
}

export default App;