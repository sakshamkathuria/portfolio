import React from 'react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="w-full py-20 mt-32 bg-stone-100 dark:bg-stone-950">
      <div className="max-w-screen-2xl mx-auto px-12 flex flex-col md:flex-row justify-between items-start gap-12">
        <div className="max-w-md">
          <div className="font-serif italic text-xl text-stone-900 dark:text-stone-50 mb-6">Saksham Kathuria</div>
          <p className="inter text-stone-800 dark:text-stone-200 text-sm leading-relaxed">
            Full Stack Developer (MERN) & Machine Learning enthusiast. Focused on building scalable web applications and developing impactful, data-driven solutions.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col gap-4">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-400 dark:text-stone-600">Explore</span>
            <Link className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-800 dark:text-stone-200 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors duration-500 opacity-100 hover:opacity-70" to="/">Home</Link>
            <Link className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-800 dark:text-stone-200 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors duration-500 opacity-100 hover:opacity-70" to="/gallery">Projects</Link>
          </div>
          <div className="flex flex-col gap-4">
            <span className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-400 dark:text-stone-600">Connect</span>
            <a className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-800 dark:text-stone-200 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors duration-500 opacity-100 hover:opacity-70" href="https://linkedin.com/in/saksham-kathuria-00472431b" target="_blank" rel="noreferrer">LinkedIn</a>
            <a className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-800 dark:text-stone-200 hover:text-emerald-800 dark:hover:text-emerald-400 transition-colors duration-500 opacity-100 hover:opacity-70" href="mailto:sakshamkathuria50@gmail.com">Email</a>
          </div>
        </div>
      </div>
      <div className="max-w-screen-2xl mx-auto px-12 mt-20 pt-12 border-t border-stone-200 dark:border-stone-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <span className="font-sans text-[11px] uppercase tracking-[0.2em] Inter text-stone-400 dark:text-stone-600">© 2025 Saksham Kathuria. Built with MERN & Tailwind.</span>
      </div>
    </footer>
  );
}
