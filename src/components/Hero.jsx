import React, { useEffect, useState } from 'react';
import profileImage from '../assets/levin-dp.jpg';

const Hero = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section id="home" className="min-h-screen flex items-center justify-center px-6 pt-20">
      <div className="max-w-6xl w-full grid md:grid-cols-2 gap-16 items-center">
        {/* Text Content */}
        <div className="space-y-8">
          <div className="overflow-hidden">
            <h1
              className={`text-6xl md:text-7xl font-light leading-tight tracking-tight transform transition-all duration-1000 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
                Hi, I'm Levin
            </h1>
          </div>

          <div className="overflow-hidden">
            <p
              className={`text-lg text-neutral-600 leading-relaxed max-w-md transform transition-all duration-1000 delay-200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              Aspiring full-stack developer passionate about building clean, scalable, and user-focused web applications.
            </p>
          </div>

          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <a
              href="#projects"
              className="inline-block border border-neutral-900 px-8 py-3 text-sm uppercase tracking-widest hover:bg-neutral-900 hover:text-neutral-50 transition-all duration-300"
            >
              View Work
            </a>
          </div>
        </div>

        {/* Image */}
        <div className="relative">
          <div
            className={`relative aspect-[3/4] overflow-hidden transform transition-all duration-1000 delay-300 ${
              isVisible ? 'translate-x-0 opacity-100' : 'translate-x-8 opacity-0'
            }`}
          >
            <div className="absolute inset-0 bg-neutral-200">
              {/* Replace with your image */} 
              <img
                src={profileImage}
                alt="Profile"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            
            {/* Decorative border element */}
            <div className="absolute -bottom-4 -right-4 w-full h-full border border-neutral-300 -z-10" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;