import React from 'react';
import { Link } from 'react-router-dom';

export default function Gallery() {
  return (
    <main className="max-w-screen-2xl mx-auto px-12 pt-24">
      {/* Hero Section */}
      <section className="mb-32">
        <div className="max-w-3xl">
          <h1 className="font-headline text-6xl md:text-8xl italic tracking-tight text-on-surface mb-8">
            Project Archives
          </h1>
          <p className="font-body text-xl text-on-surface-variant leading-relaxed max-w-2xl">
            A deep dive into my work encompassing web applications, system architectures, and machine learning models.
          </p>
        </div>
      </section>

      {/* Project Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-y-32 gap-x-12">
        
        {/* Project 1 (Large Asymmetric) */}
        <a href="https://mess-mate-liard.vercel.app/" target="_blank" rel="noreferrer" className="lg:col-span-8 group block">
          <div className="relative overflow-hidden rounded-xl bg-surface-container-low mb-6 aspect-[16/10]">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
              alt="Mess Management App Interface Placeholder" 
              src="/Screenshot 2026-04-21 181117.png" 
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">Full Stack • MERN</span>
            <h3 className="font-headline text-3xl italic">MessMate Platform</h3>
            <p className="font-body text-on-surface-variant max-w-md">Developed a full-stack mess management application handling student billing, role-based JWT authentication, and an administrative tracking dashboard.</p>
          </div>
        </a>

        {/* Project 2 (Smaller Sidebar) */}
        <div className="lg:col-span-4 lg:mt-24 group block">
          <div className="relative overflow-hidden rounded-xl bg-surface-container-low mb-6 aspect-square">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
              alt="Machine learning abstract placeholder" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuC7s5vmSjVyOIxoIf_T10UfkzYwycoapJD77j16UNrMxGeEGYYn1hBLCB8_6fzMZJncw_1z-SU7Zqn5YeLJFVilieBG3Lu-eDLQbmz8fhW0Nmcte23ULsI1htFDNhji3kkFSCgYyvh43A91GWZMu3C2LUgp8iKJUCGid5E_eCeg_EnTcB90YyH4i5zlwZS-gqvULoB-ov9zw36D-l6C91st7UY9kfquIi73oGUQvx6zTRT8tgia1kC9l-P8UCdrQGrkjP5FS_q-9MJd" 
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          </div>
          <div className="flex flex-col gap-2">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">Machine Learning • Python</span>
            <h3 className="font-headline text-3xl italic">Spam Email Classifier</h3>
            <p className="font-body text-on-surface-variant">Built an NLP classification system to detect spam via Scikit-learn, exposed through a FastAPI backend for real-time predictions.</p>
          </div>
        </div>

        {/* Project 3 (Centered / Full) */}
        <a href="https://carzilla-u6ho.onrender.com/" target="_blank" rel="noreferrer" className="lg:col-start-3 lg:col-span-8 group block">
          <div className="relative overflow-hidden rounded-xl bg-surface-container-low mb-6 aspect-[21/9]">
            <img 
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105" 
              alt="Car platform dashboard placeholder" 
              src="/Screenshot 2026-04-21 181724.png" 
            />
            <div className="absolute inset-0 bg-primary/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>
          </div>
          <div className="flex flex-col gap-2 items-center text-center">
            <span className="font-label text-[10px] uppercase tracking-[0.2em] text-outline">System Design • API Integration</span>
            <h3 className="font-headline text-4xl italic">CarZilla: Car Rental System</h3>
            <p className="font-body text-on-surface-variant max-w-lg">A full-stack rental platform allowing users to securely book vehicles, enriched with automated SendGrid email alerts and comprehensive administrative controls.</p>
          </div>
        </a>
      </section>

      {/* CTA Section */}
      <section className="mt-48 py-32 text-center border-t border-outline-variant/15">
        <h2 className="font-headline text-5xl md:text-7xl italic mb-12">Start a conversation.</h2>
        <a className="inline-flex items-center gap-4 group" href="mailto:sakshamkathuria50@gmail.com">
          <span className="font-body text-xl border-b border-on-surface pb-1 transition-all group-hover:pr-4">Contact Me</span>
          <span className="material-symbols-outlined text-3xl transition-transform group-hover:translate-x-2">arrow_forward</span>
        </a>
      </section>
    </main>
  );
}
