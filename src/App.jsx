import { lazy, Suspense, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import VideoBackground from './components/VideoBackground';

import Landing from './pages/Landing';
import About from './pages/About';
import Projects from './pages/Projects';
import Skills from './pages/Skills';
import Contact from './pages/Contact';
import Resume from './pages/Resume';
import Blog, { posts } from './pages/Blog';
import projects from './data/projects';

const BlogAdmin = lazy(() => import('./pages/BlogAdmin'));
const SITE_URL = 'https://devabdulsite.netlify.app';

function getPageMetadata(pathname) {
  const path = decodeURIComponent(pathname).replace(/\/+$/, '') || '/';
  const projectMatch = path.match(/^\/projects\/([^/]+)$/);
  const blogMatch = path.match(/^\/blog\/([^/]+)$/);

  if (path === '/') {
    return {
      title: 'Abdul D. Dev | Abdulgafar Abdurrasheed · Full-Stack Developer',
      description: 'Abdulgafar Abdurrasheed (Abdul D. Dev) is a Computer Science student at the University of Ibadan and a full-stack developer in Nigeria, building software with React and Rust.',
    };
  }

  if (path === '/about') {
    return {
      title: 'About Abdul D. Dev | Abdulgafar Abdurrasheed',
      description: 'Meet Abdulgafar Abdurrasheed, a University of Ibadan Computer Science student, full-stack developer, and Rust builder based in Nigeria.',
    };
  }

  if (path === '/projects') {
    return {
      title: 'Software Projects | Abdul D. Dev',
      description: 'Explore software projects by Abdulgafar Abdurrasheed, including Rust services, React apps, visual programming tools, and simulations.',
    };
  }

  if (projectMatch) {
    const project = projects.find((item) => item.slug === projectMatch[1]);
    if (project) {
      return {
        title: `${project.name} | Software Project by Abdul D. Dev`,
        description: project.summary,
      };
    }
  }

  if (path === '/skills') {
    return {
      title: 'Development Skills | React, Rust & Full-Stack | Abdul D. Dev',
      description: 'Technologies and engineering work by Abdulgafar Abdurrasheed: Rust, React, TypeScript, backend services, databases, and interactive software.',
    };
  }

  if (path === '/contact') {
    return {
      title: 'Contact Abdul D. Dev | Abdulgafar Abdurrasheed',
      description: 'Contact Abdulgafar Abdurrasheed about software development, collaboration, open source, and projects.',
    };
  }

  if (path === '/resume') {
    return {
      title: 'Resume | Abdul D. Dev — Abdulgafar Abdurrasheed',
      description: 'Work experience and education for Abdulgafar Abdurrasheed (Abdul D. Dev), a Computer Science student and software developer in Nigeria.',
    };
  }

  if (path === '/blog') {
    return {
      title: 'Writing & Devlogs | Abdul D. Dev',
      description: 'Articles and personal stories about software, Rust, student life, leadership, and building with Hack Club.',
    };
  }

  if (blogMatch) {
    const post = posts.find((item) => item.metadata.slug === blogMatch[1]);
    if (post) {
      return {
        title: `${post.metadata.title} | Abdul D. Dev`,
        description: post.metadata.excerpt,
      };
    }
  }

  if (path === '/blog/admin') {
    return {
      title: 'Blog Editor | Abdul D. Dev',
      description: 'Private blog writing editor.',
      noIndex: true,
    };
  }

  return {
    title: 'Page Not Found | Abdul D. Dev',
    description: 'This page could not be found on Abdul D. Dev’s portfolio.',
    noIndex: true,
  };
}

function updateMeta(selector, attribute, value) {
  const element = document.querySelector(selector);
  if (element) element.setAttribute(attribute, value);
}

function App() {
  const location = useLocation();
  const pageMetadata = getPageMetadata(location.pathname);

  useEffect(() => {
    const canonicalUrl = new URL(location.pathname, SITE_URL).toString();
    document.title = pageMetadata.title;
    updateMeta('meta[name="description"]', 'content', pageMetadata.description);
    updateMeta('meta[property="og:title"]', 'content', pageMetadata.title);
    updateMeta('meta[property="og:description"]', 'content', pageMetadata.description);
    updateMeta('meta[property="og:url"]', 'content', canonicalUrl);
    updateMeta('meta[name="twitter:title"]', 'content', pageMetadata.title);
    updateMeta('meta[name="twitter:description"]', 'content', pageMetadata.description);
    updateMeta('meta[name="robots"]', 'content', pageMetadata.noIndex ? 'noindex, nofollow' : 'index, follow');

    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.href = canonicalUrl;
  }, [location.pathname, pageMetadata.title, pageMetadata.description, pageMetadata.noIndex]);

  return (
    <div className="App">
      <VideoBackground currentPage={location.pathname} />

      <div className="site-overlay fixed inset-0 bg-black/55 z-[1] pointer-events-none" />

      <Navbar />

      <div
        className="portfolio-content
          relative z-10
          ml-[200px] min-h-screen
          p-6 md:p-10
          max-md:ml-0 max-md:pb-20
        "
      >
        <div className="site-page-panel w-full max-w-6xl mx-auto bg-black/60 backdrop-blur-sm border border-white/10 p-6 md:p-10 min-h-[90vh]">
          <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/about" element={<About />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/projects/:slug" element={<Projects />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/blog" element={<Blog />} />
            <Route
              path="/blog/admin"
              element={(
                <Suspense fallback={<p className="text-sm text-neutral-400">Loading editor…</p>}>
                  <BlogAdmin />
                </Suspense>
              )}
            />
            <Route path="/blog/:slug" element={<Blog />} />
          </Routes>
        </div>
      </div>
    </div>
  );
}

export default App;
