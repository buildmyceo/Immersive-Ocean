import React, { useState } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="relative h-screen w-full overflow-hidden bg-black font-geist">
      {/* Video Background */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className="absolute inset-0 h-full w-full object-cover [object-position:70%_center]"
        src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260622_204221_5339e40b-e73d-4ab0-9c65-79c18c66fd50.mp4"
      />

      {/* Navbar */}
      <nav className="relative z-30 flex items-center justify-between px-6 py-5 md:px-12 lg:px-16">
        <div className="flex items-center">
          <span className="text-lg font-semibold tracking-tight text-white sm:text-xl">
            PaperArt
          </span>
          <div className="hidden md:flex ml-12 space-x-8">
            <a href="#" className="text-sm text-white/80 transition-colors hover:text-white">Start</a>
            <a href="#" className="text-sm text-white/80 transition-colors hover:text-white">Jobs</a>
            <a href="#" className="text-sm text-white/80 transition-colors hover:text-white">Workshop</a>
            <a href="#" className="text-sm text-white/80 transition-colors hover:text-white">Contact Us</a>
          </div>
        </div>
        
        {/* Desktop Button */}
        <button className="hidden md:block rounded-lg bg-white px-5 py-2 text-sm font-medium text-black transition-transform hover:scale-105">
          Let's Chat
        </button>

        {/* Mobile Toggle Button */}
        <button 
          className="relative z-50 flex h-10 w-10 items-center justify-center active:scale-90 md:hidden"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          <Menu 
            className={`absolute h-6 w-6 text-white transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-90 scale-50 opacity-0' : 'rotate-0 scale-100 opacity-100'
            }`} 
          />
          <X 
            className={`absolute h-6 w-6 text-white transition-all duration-300 ${
              mobileMenuOpen ? 'rotate-0 scale-100 opacity-100' : '-rotate-90 scale-50 opacity-0'
            }`} 
          />
        </button>
      </nav>

      {/* Mobile Menu */}
      <div 
        className={`absolute inset-x-0 top-0 z-20 overflow-hidden bg-black/98 backdrop-blur-xl transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          mobileMenuOpen ? 'h-screen opacity-100' : 'h-0 opacity-0 pointer-events-none'
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8">
          <div className={`flex flex-col items-start space-y-6 transition-all delay-100 duration-500 ${
            mobileMenuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-medium text-white/90 hover:text-white">Start</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-medium text-white/90 hover:text-white">Jobs</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-medium text-white/90 hover:text-white">Workshop</a>
            <a href="#" onClick={() => setMobileMenuOpen(false)} className="text-3xl font-medium text-white/90 hover:text-white">Contact Us</a>
            <button onClick={() => setMobileMenuOpen(false)} className="mt-6 rounded-full bg-white px-8 py-3.5 text-base font-medium text-black transition-transform hover:scale-105">
              Let's Chat
            </button>
          </div>
        </div>
      </div>

      {/* Hero Content */}
      <div className="relative z-10 flex h-[calc(100vh-80px)] flex-col justify-between px-6 pb-10 pt-12 sm:pb-12 sm:pt-16 md:px-12 md:pb-16 md:pt-20 lg:px-16">
        {/* Top Section */}
        <div className="max-w-3xl">
          <div className="mb-4 sm:mb-6 animate-[fadeSlideUp_0.8s_ease_0.2s_both]">
            <span className="text-xs text-white/90 sm:text-sm">
              Company & Picture Stories
            </span>
          </div>
          <h1 className="text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl animate-[fadeSlideUp_0.8s_ease_0.4s_both]">
            Building picture <br />
            tales, <br />
            one dot at a time.
          </h1>
        </div>

        {/* Bottom Section */}
        <div>
          <p className="mb-5 max-w-sm text-sm leading-relaxed text-white/60 sm:mb-6 sm:max-w-lg sm:text-base md:text-lg animate-[fadeSlideUp_0.8s_ease_0.7s_both]">
            Making dreams real through skill, movement, and a never-ending search for pretty things.
          </p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-2.5 text-sm font-medium text-black transition-transform hover:scale-105 sm:px-6 sm:py-3 animate-[fadeSlideUp_0.8s_ease_0.9s_both]">
            See Jobs
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;
