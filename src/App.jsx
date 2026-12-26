import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';
import './App.css';

function App() {
  const pages = {
    '/': Hero,
    '/about': About,
    '/skills': Skills,
    '/projects': Projects,
    '/education': Education,
    '/contact': Contact,
  };

  const [path, setPath] = useState(window.location.pathname);
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('portfolio-theme') || 'light';
  });

  useEffect(() => {
    const handlePopState = () => setPath(window.location.pathname);

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const navigate = (nextPath) => {
    window.history.pushState({}, '', nextPath);
    setPath(nextPath);
  };

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const CurrentPage = pages[path] || pages['/'];

  return (
    <>
      <Navbar
        onNavigate={navigate}
        currentPath={path}
        theme={theme}
        onToggleTheme={toggleTheme}
      />
      <main className="page-main"><CurrentPage onNavigate={navigate} /></main>
      <Footer />
    </>
  );
}

export default App;
