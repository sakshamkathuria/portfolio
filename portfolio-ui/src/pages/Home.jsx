import React from 'react';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main>
      {/* Hero Section */}
      <section className="max-w-screen-2xl mx-auto px-12 pt-32 pb-48 grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
        <div className="md:col-span-8 lg:col-span-7">
          <span className="label-md uppercase tracking-[0.2em] text-outline mb-4 block inter text-sm">Full Stack Developer</span>
          <h1 className="newsreader text-6xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight text-on-surface mb-6 italic break-words">
            Saksham Kathuria.
          </h1>
          <p className="inter text-xl md:text-2xl font-light leading-relaxed text-on-surface max-w-xl">
            A results-driven software engineer translating business challenges into robust, scalable MERN stack web applications and data-driven Machine Learning solutions.
          </p>
          <div className="mt-8 flex items-center gap-8">
            <Link to="/gallery" className="group flex items-center gap-3 text-lg font-medium">
              View Projects
              <span className="material-symbols-outlined transition-transform group-hover:translate-x-2">arrow_right_alt</span>
            </Link>
          </div>
        </div>
        <div className="md:col-span-4 lg:col-span-5 relative">
          <div className="aspect-[3/4] rounded-xl overflow-hidden shadow-2xl shadow-on-surface/5">
            {/* Keeping the abstract studio placeholder image or replacing it. Will keep it for aesthetic. */}
            <img 
              alt="Editorial Architecture" 
              className="w-full h-full object-cover" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuDGpYUixffZBXxbhTF9tPXgP3KBTq-6Xf2xSUQWB9dpKz-Cd92IDNxZMFTk0OIMxgvSSodclqSDLoyL4LrpBeM3y52MSy6PGrjYy50-vMrrrNnXP3LQEg8tGrDnoYeyDWQmY2pJtbmTRKupcyJO1wzd9b1jiuQHuE1NuBG_n_iMK9PvdUXTwEz2jq2_bUUWqmtoo9GYtYWyFW2-4-_ndDY-F2vf-cyeBNNlGYTX-eLHCFS40c-KXR4XwiciSN2MLmbthO4SZopLG99Z" 
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-surface-container-low py-32 md:py-48">
        <div className="max-w-screen-2xl mx-auto px-12 grid grid-cols-1 md:grid-cols-12 gap-24">
          <div className="md:col-span-5 order-2 md:order-1">
            <div className="aspect-square rounded-xl overflow-hidden grayscale">
              <img 
                alt="Professional Portrait Placeholder" 
                className="w-full h-full object-cover" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBG7MX0IBb10Tnk-c6Pks6k6djDW8ChO5xvQ3HTrIkDOMIJx4_S8RpKCdhWkUBRNpuFpW39NtnQRGJoPMtzSty3y5NN_MLnxhp2YoNqGZWg5SQpYNgpPKyzxzoUybIhMcX7hv2Dyhh2nX29AtkOg_1ZognNfPvg2t9AcUyrfFnpcl96XkELmLHFAJDlE_hrzZQVlXdm1oKL8TVgkFCUzD3ywBZqoCyITnpJBsAWVPEmNg8qPnD-ExqEVIvM9P50NMmr7p3v2Mmt25HD" 
              />
            </div>
          </div>
          <div className="md:col-span-7 flex flex-col justify-center order-1 md:order-2 bg-surface-container-lowest p-8 md:p-14 rounded-2xl border border-outline-variant/20 shadow-[0_8px_30px_rgb(0,0,0,0.04)]">
            <h2 className="newsreader text-4xl md:text-5xl font-light mb-8">Building artifacts of digital elegance, one line of code at a time.</h2>
            <div className="space-y-6 inter text-lg leading-relaxed text-on-surface-variant max-w-2xl">
              <p>
                As a Computer Science graduate from Chitkara University with hands-on experience in MERN stack development, I am passionate about bridging the gap between intuitive frontends and powerful backend systems.
              </p>
              <p>
                My expertise lies in building complete products from the ground up, whether it's handling real-time bookings on CarZilla or managing user authentication and dashboards for MessMate. I bring a strong foundational knowledge of Data Structures and Algorithms, having consistently sharpened my problem-solving skills across 400+ challenges.
              </p>
            </div>
            <div className="mt-12 grid grid-cols-2 gap-8 border-t border-outline-variant/20 pt-10">
              <div>
                <span className="block inter text-[10px] uppercase tracking-[0.2em] text-outline mb-2">Philosophy</span>
                <p className="newsreader text-xl">Continuous Innovation</p>
              </div>
              <div>
                <span className="block inter text-[10px] uppercase tracking-[0.2em] text-outline mb-2">Location</span>
                <p className="newsreader text-xl">Haryana, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Bento Grid */}
      <section className="max-w-screen-2xl mx-auto px-12 py-32 md:py-48">
        <div className="flex flex-col md:flex-row justify-between items-end mb-24 gap-8">
          <div>
            <h2 className="newsreader text-5xl md:text-6xl font-light italic">Featured Projects</h2>
            <p className="inter text-on-surface-variant mt-4">A showcase of full-stack excellence.</p>
          </div>
          <div className="inter text-sm uppercase tracking-[0.2em] text-outline">
            MERN Stack | Python ML
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 md:gap-12">
          {/* Project 1 (Large) */}
          <Link to="https://mess-mate-liard.vercel.app/" className="md:col-span-8 group cursor-pointer block">
            <div className="aspect-[16/9] rounded-xl overflow-hidden bg-surface-container mb-6 relative">
              <img 
                alt="Mess Management System" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="/Screenshot 2026-04-21 181117.png"
              />
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="newsreader text-2xl font-medium">MessMate</h3>
                <p className="inter text-on-surface-variant text-sm mt-1">Full-stack Mess Management Application</p>
              </div>
              <span className="material-symbols-outlined text-outline">north_east</span>
            </div>
          </Link>

          {/* Project 2 (Tall) */}
          <Link to="https://carzilla-u6ho.onrender.com/" className="md:col-span-4 group cursor-pointer block">
            <div className="aspect-[3/4] rounded-xl overflow-hidden bg-surface-container mb-6">
              <img 
                alt="Car Rental Platform" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="/Screenshot 2026-04-21 181724.png" 
              />
            </div>
            <div>
              <h3 className="newsreader text-2xl font-medium">CarZilla</h3>
              <p className="inter text-on-surface-variant text-sm mt-1">MERN Stack Car Rental System</p>
            </div>
          </Link>

          {/* Project 3 (Small) */}
          <Link to="/gallery" className="md:col-span-4 group cursor-pointer block">
            <div className="aspect-square rounded-xl overflow-hidden bg-surface-container mb-6">
              <img 
                alt="Spam Email Classifier" 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDBJHRHSuWLsSidevOH18EfgVBkH-eatUhV90WPmXoGTyBwGeOh0d1mp_q43PEUlE4tz5EfffqbrZzSJaHn3GEBbm_Mi253rYHLxkmx8RwcUUXNqy8nnUHt2LPmR7bcBd73tDB8QomrpUlQAO6aKAVqWJyR_HogsZLeHYcTiAQIwOth6nFwxYd_py86QUKwwNNu60XXQGaG7c4728VcThjNpCkudZeCi0ZGXl1jQUcOMmQJcdr-TeJHxk3GWLlB-tF5zTDdeVdyHfVW" 
              />
            </div>
            <div>
              <h3 className="newsreader text-2xl font-medium">Spam Email Classifier</h3>
              <p className="inter text-on-surface-variant text-sm mt-1">Python, NLP, FastAPI</p>
            </div>
          </Link>

          {/* Project 4 (Wide) */}
          <div className="md:col-span-8 group block">
            <div className="aspect-[16/9] md:aspect-[21/9] rounded-xl overflow-hidden bg-surface-container mb-6 flex flex-col justify-center items-center text-center px-8 border border-outline-variant/20">
                <span className="material-symbols-outlined text-6xl text-primary mb-4">code_blocks</span>
                <h3 className="newsreader text-4xl font-medium mb-2">400+ Problem Solving</h3>
                <p className="inter text-on-surface-variant text-lg max-w-lg">
                  Proficient in Data Structures & Algorithms, having successfully navigated complex problems across platforms like LeetCode and GFG.
                </p>
            </div>
            <div className="flex justify-between items-start">
              <div>
                <h3 className="newsreader text-2xl font-medium">Algorithm Mastery</h3>
                <p className="inter text-on-surface-variant text-sm mt-1">Java & Core CS Principles</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Journal/CTA Section */}
      {/* <section className="max-w-screen-2xl mx-auto px-12 pb-32">
        <div className="bg-primary-container rounded-xl p-16 md:p-32 flex flex-col items-center text-center">
          <span className="inter text-[10px] uppercase tracking-[0.4em] text-on-primary-container mb-8">Ready to collaborate?</span>
          <h2 className="newsreader text-5xl md:text-7xl font-light leading-tight text-on-primary-container mb-12">Let's craft the next <br/>digital solution.</h2>
          <a href="mailto:sakshamkathuria50@gmail.com" className="bg-primary text-on-primary px-12 py-5 rounded-full inter font-medium text-lg hover:bg-primary-dim transition-colors shadow-xl shadow-primary/20">
            Get in Touch
          </a>
        </div>
      </section> */}
    </main>
  );
}
