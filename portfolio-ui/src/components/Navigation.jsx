import React from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Navigation() {
  const location = useLocation();

  const isActive = (path) => location.pathname === path;

  const linkClass = (actualPath) => 
    isActive(actualPath)
      ? "text-stone-900 dark:text-white border-b border-stone-900 dark:border-stone-50 pb-1 font-medium font-serif text-lg tracking-tight transition-all duration-300 ease-in-out"
      : "text-stone-500 dark:text-stone-400 font-normal font-serif text-lg tracking-tight hover:text-stone-900 dark:hover:text-white transition-all duration-300 ease-in-out";

  return (
    <nav className="sticky top-0 w-full z-50 bg-stone-50/70 backdrop-blur-2xl dark:bg-stone-900/70">
      <div className="max-w-screen-2xl mx-auto flex justify-between items-center px-12 py-8">
        <Link to="/" className="font-serif italic text-2xl font-bold text-stone-900 dark:text-stone-50">
          S.K.
        </Link>
        <div className="hidden md:flex items-center gap-10">
          <Link className={linkClass('/')} to="/">Home</Link>
          <Link className={linkClass('/gallery')} to="/gallery">Projects</Link>
        </div>
        <a href="mailto:sakshamkathuria50@gmail.com" className="bg-primary text-on-primary px-8 py-3 rounded-md font-medium scale-100 active:scale-95 transition-transform hover:bg-primary-dim">
          Get in Touch
        </a>
      </div>
    </nav>
  );
}
