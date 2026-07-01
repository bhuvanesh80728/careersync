import React, { useEffect } from 'react';

export default function LandingPage({ onNavigate }) {
  useEffect(() => {
    // Simple scroll observer for animations
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    // Select all sections in the main tag to animate
    const sections = document.querySelectorAll('section');
    sections.forEach(section => {
      section.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(section);
    });

    return () => {
      sections.forEach(section => {
        observer.unobserve(section);
      });
    };
  }, []);

  return (
    <div className="text-on-surface antialiased overflow-x-hidden min-h-screen flex flex-col bg-background">
      {/* TopNavBar */}
      <header className="bg-surface sticky top-0 z-50 border-b border-outline-variant">
        <div className="flex justify-between items-center w-full px-margin-desktop max-w-container-max mx-auto h-16">
          <div className="flex items-center gap-8">
            <span className="text-headline-md font-headline-md font-bold text-primary cursor-pointer" onClick={() => onNavigate('landing')}>
              CareerSync
            </span>
            <nav className="hidden md:flex gap-6 items-center">
              <a className="text-secondary font-bold border-b-2 border-secondary h-16 flex items-center nav-item-transition" href="#jobs">Jobs</a>
              <a className="text-on-surface-variant font-medium hover:text-secondary nav-item-transition" href="#companies">Companies</a>
              <a className="text-on-surface-variant font-medium hover:text-secondary nav-item-transition" href="#advice">Career Advice</a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate('login')}
              className="px-5 py-2 text-label-md font-label-md text-on-surface-variant hover:text-primary transition-colors"
            >
              Log In
            </button>
            <button 
              onClick={() => onNavigate('register')}
              className="px-6 py-2 bg-primary text-on-primary text-label-md font-label-md rounded-lg hover:opacity-90 transition-opacity shadow-sm"
            >
              Sign Up
            </button>
          </div>
        </div>
      </header>

      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative py-20 lg:py-32 overflow-hidden">
          <div className="max-w-container-max mx-auto px-margin-desktop relative z-10">
            <div className="max-w-3xl">
              <h1 className="text-display font-display text-primary mb-6 leading-tight">
                Navigate your next <br /><span className="text-secondary">career milestone</span>.
              </h1>
              <p className="text-body-lg font-body-lg text-on-surface-variant mb-10 max-w-xl">
                Connect with industry-leading companies and find roles that align with your expertise and aspirations. Precision matching for modern professionals.
              </p>
              {/* Search Bento Bar */}
              <div className="bg-surface-container-lowest p-2 rounded-xl border border-outline-variant shadow-xl flex flex-col md:flex-row items-stretch gap-2">
                <div className="flex-grow flex items-center px-4 py-3 gap-3 border-b md:border-b-0 md:border-r border-outline-variant focus-within:bg-secondary-fixed/10 transition-colors">
                  <span className="material-symbols-outlined text-outline">work</span>
                  <input className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none" placeholder="Job title, keywords, or company" type="text" />
                </div>
                <div className="flex-grow flex items-center px-4 py-3 gap-3 focus-within:bg-secondary-fixed/10 transition-colors">
                  <span className="material-symbols-outlined text-outline">location_on</span>
                  <input className="w-full bg-transparent border-none focus:ring-0 text-body-md font-body-md text-on-surface focus:outline-none" placeholder="City or remote" type="text" />
                </div>
                <button 
                  onClick={() => onNavigate('login')}
                  className="bg-secondary text-on-secondary px-8 py-3 rounded-lg font-label-md text-label-md hover:bg-on-secondary-fixed-variant transition-colors flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined text-[20px]">search</span>
                  Find Jobs
                </button>
              </div>
              <div className="mt-8 flex gap-4 items-center">
                <p className="text-label-sm font-label-sm text-outline uppercase tracking-wider">Popular:</p>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-label-sm font-label-sm cursor-pointer hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all border border-outline-variant">UI/UX Designer</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-label-sm font-label-sm cursor-pointer hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all border border-outline-variant">DevOps Engineer</span>
                  <span className="px-3 py-1 bg-surface-container text-on-surface-variant rounded-full text-label-sm font-label-sm cursor-pointer hover:bg-secondary-fixed hover:text-on-secondary-fixed transition-all border border-outline-variant">Product Manager</span>
                </div>
              </div>
            </div>
          </div>
          {/* Floating Asset */}
          <div className="hidden xl:block absolute right-[-5%] top-1/2 -translate-y-1/2 w-1/3 aspect-square rounded-full bg-secondary-fixed/20 blur-3xl"></div>
        </section>

        {/* Featured Job Categories */}
        <section id="jobs" className="py-20 bg-surface">
          <div className="max-w-container-max mx-auto px-margin-desktop">
            <div className="flex justify-between items-end mb-12">
              <div>
                <h2 className="text-headline-lg font-headline-lg text-primary mb-2">Explore Categories</h2>
                <p className="text-body-md font-body-md text-on-surface-variant">Find the specific niche where your skills shine brightest.</p>
              </div>
              <span className="text-secondary font-label-md text-label-md flex items-center gap-1 hover:gap-2 transition-all cursor-pointer" onClick={() => onNavigate('login')}>
                View all categories <span className="material-symbols-outlined">arrow_forward</span>
              </span>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {/* Category 1 */}
              <div onClick={() => onNavigate('login')} className="group bg-surface-container-lowest border border-outline-variant p-6 rounded-xl hover:border-secondary transition-all hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-secondary-fixed flex items-center justify-center rounded-lg mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary">code</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Development</h3>
                <p className="text-body-sm font-body-sm text-on-surface-variant mb-4">4,200+ Open Roles</p>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">React</span>
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Go</span>
                </div>
              </div>
              {/* Category 2 */}
              <div onClick={() => onNavigate('login')} className="group bg-surface-container-lowest border border-outline-variant p-6 rounded-xl hover:border-secondary transition-all hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-secondary-fixed flex items-center justify-center rounded-lg mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary">palette</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Design</h3>
                <p className="text-body-sm font-body-sm text-on-surface-variant mb-4">1,850+ Open Roles</p>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Figma</span>
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Motion</span>
                </div>
              </div>
              {/* Category 3 */}
              <div onClick={() => onNavigate('login')} className="group bg-surface-container-lowest border border-outline-variant p-6 rounded-xl hover:border-secondary transition-all hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-secondary-fixed flex items-center justify-center rounded-lg mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary">trending_up</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Marketing</h3>
                <p className="text-body-sm font-body-sm text-on-surface-variant mb-4">2,300+ Open Roles</p>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">SEO</span>
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Content</span>
                </div>
              </div>
              {/* Category 4 */}
              <div onClick={() => onNavigate('login')} className="group bg-surface-container-lowest border border-outline-variant p-6 rounded-xl hover:border-secondary transition-all hover:shadow-lg cursor-pointer">
                <div className="w-12 h-12 bg-secondary-fixed flex items-center justify-center rounded-lg mb-6 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-secondary">account_balance</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary mb-2">Finance</h3>
                <p className="text-body-sm font-body-sm text-on-surface-variant mb-4">980+ Open Roles</p>
                <div className="flex gap-2">
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Audit</span>
                  <span className="px-2 py-0.5 bg-surface-container-high rounded text-label-sm font-label-sm">Analysis</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-24 max-w-container-max mx-auto px-margin-desktop">
          <h2 className="text-headline-lg font-headline-lg text-primary text-center mb-16">Why professionals trust CareerSync</h2>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Main Feature */}
            <div className="lg:col-span-7 bg-primary-container rounded-2xl p-10 flex flex-col justify-end min-h-[300px] lg:min-h-[400px] relative overflow-hidden text-white group">
              <div className="absolute inset-0 bg-cover bg-center opacity-40 group-hover:scale-105 transition-transform duration-700" style={{ backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAL7WrNEQydHqJ7JNN0a6QhuwzYqhh6zdREkFqJBaQ0Dq_BtezXVjsN4mb3xjRAs5DB73oYI7xrY4_ZkvCbe3DuUTNcPgj-PAA60bKPyHyG1ASGWrCBQ6_qM7pYscyq3mokPh9HN2aBAGg4WgSEKu3KEO5zKPZMLoJ3TwDGpKj-vSILYGwegCfYqs6bd6wyhOpO7_qw5s19AUDWpZMS3lDWfmyyZV23YxyqfL1dEaU1qOOoiRMtYnPJXQSzqk2eEavE2654PtpR1uFr')" }}></div>
              <div className="relative z-10">
                <h3 className="text-headline-lg font-headline-lg mb-4 text-white">Advanced AI Matching</h3>
                <p className="text-body-lg font-body-lg text-on-primary-container max-w-md">Our proprietary algorithms go beyond keywords, understanding the nuances of your experience and the specific cultural fit of employers.</p>
              </div>
            </div>
            {/* Right column sub features */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              {/* Sub Feature 1 */}
              <div className="bg-white border border-outline-variant rounded-2xl p-8 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">verified_user</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary">Verified Employers</h3>
                <p className="text-body-md font-body-md text-on-surface-variant">Every company on our platform undergoes a rigorous vetting process to ensure legitimate, high-quality opportunities for our candidates.</p>
              </div>
              {/* Sub Feature 2 */}
              <div className="bg-white border border-outline-variant rounded-2xl p-8 flex flex-col gap-4">
                <div className="w-10 h-10 rounded-full bg-secondary-container/10 flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary">bar_chart</span>
                </div>
                <h3 className="text-headline-md font-headline-md text-primary">Market Insights</h3>
                <p className="text-body-md font-body-md text-on-surface-variant">Access real-time salary data, industry trends, and skill gap analysis to stay ahead in your career development.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Dual Split CTA */}
        <section className="py-20 bg-surface-container-lowest border-y border-outline-variant">
          <div className="max-w-container-max mx-auto px-margin-desktop grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="bg-secondary p-12 rounded-3xl text-on-secondary relative overflow-hidden group shadow-2xl">
              <div className="relative z-10">
                <span className="text-label-md font-label-md uppercase tracking-widest opacity-80 mb-4 block">Job Seekers</span>
                <h2 className="text-headline-lg font-headline-lg mb-6 text-white">Ready to take the next big step?</h2>
                <p className="text-body-lg font-body-lg mb-8 opacity-90 text-white">Join thousands of professionals who have found their dream roles through CareerSync.</p>
                <button 
                  onClick={() => onNavigate('register')}
                  className="px-8 py-4 bg-white text-secondary font-bold rounded-lg hover:bg-secondary-fixed transition-colors"
                >
                  Find a Job
                </button>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-20 transform group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>person_search</span>
              </div>
            </div>
            <div className="bg-primary p-12 rounded-3xl text-on-primary relative overflow-hidden group shadow-2xl">
              <div className="relative z-10">
                <span className="text-label-md font-label-md uppercase tracking-widest opacity-80 mb-4 block">Employers</span>
                <h2 className="text-headline-lg font-headline-lg mb-6 text-white">Attract elite talent to your team.</h2>
                <p className="text-body-lg font-body-lg mb-8 opacity-90 text-white">Post your open positions and reach a highly qualified audience of industry professionals.</p>
                <button 
                  onClick={() => onNavigate('register')}
                  className="px-8 py-4 bg-secondary text-white font-bold rounded-lg hover:bg-on-secondary-fixed-variant transition-colors"
                >
                  Post a Job
                </button>
              </div>
              <div className="absolute -right-10 -bottom-10 opacity-20 transform group-hover:scale-110 transition-transform duration-500">
                <span className="material-symbols-outlined text-[200px]" style={{ fontVariationSettings: "'FILL' 1" }}>business</span>
              </div>
            </div>
          </div>
        </section>

        {/* Grayscale partner section */}
        <section className="py-16 grayscale opacity-40 hover:grayscale-0 hover:opacity-80 transition-all duration-700">
          <div className="max-w-container-max mx-auto px-margin-desktop flex flex-wrap justify-between items-center gap-8">
            <span className="text-headline-md font-bold text-primary italic">TechCorp</span>
            <span className="text-headline-md font-bold text-primary italic">GlobalNexus</span>
            <span className="text-headline-md font-bold text-primary italic">InnoFlow</span>
            <span className="text-headline-md font-bold text-primary italic">SummitHiring</span>
            <span className="text-headline-md font-bold text-primary italic">QuantumLogic</span>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-low border-t border-outline-variant py-12 mt-auto">
        <div className="max-w-container-max mx-auto px-margin-desktop">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
            <div className="max-w-xs">
              <span className="text-headline-sm font-headline-sm font-bold text-primary mb-4 block cursor-pointer" onClick={() => onNavigate('landing')}>
                CareerSync
              </span>
              <p className="text-body-sm font-body-sm text-on-surface-variant">Empowering professionals and companies through intelligent career synchronization and talent acquisition.</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-12">
              <div>
                <h4 className="text-label-md font-label-md text-primary mb-4">Company</h4>
                <ul className="flex flex-col gap-2">
                  <li><a className="text-body-sm font-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#about">About Us</a></li>
                  <li><a className="text-body-sm font-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#contact">Contact</a></li>
                  <li><a className="text-body-sm font-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#help">Help Center</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-label-md font-label-md text-primary mb-4">Legal</h4>
                <ul className="flex flex-col gap-2">
                  <li><a className="text-body-sm font-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#privacy">Privacy Policy</a></li>
                  <li><a className="text-body-sm font-body-sm text-on-surface-variant hover:text-secondary transition-colors" href="#terms">Terms of Service</a></li>
                </ul>
              </div>
              <div>
                <h4 className="text-label-md font-label-md text-primary mb-4">Connect</h4>
                <div className="flex gap-4">
                  <a className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center hover:bg-secondary-fixed transition-all" href="#social1">
                    <span className="material-symbols-outlined text-[18px]">share</span>
                  </a>
                  <a className="w-8 h-8 rounded-full bg-surface-container flex items-center justify-center hover:bg-secondary-fixed transition-all" href="#social2">
                    <span className="material-symbols-outlined text-[18px]">public</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
          <div className="pt-8 border-t border-outline-variant flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-label-sm font-label-sm text-on-surface-variant">© 2024 CareerSync Inc. All rights reserved.</p>
            <div className="flex gap-6">
              <span className="text-label-sm font-label-sm text-on-surface-variant">English (US)</span>
              <span className="text-label-sm font-label-sm text-on-surface-variant">Status: Online</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
