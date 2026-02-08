import React, { useState, useEffect, useRef } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { 
  faReact, 
  faNodeJs, 
  faPhp,
  faGitAlt,
  faFigma,
  faAws,
  faLaravel,
  faJs
} from '@fortawesome/free-brands-svg-icons';
import { 
  SiTypescript, 
  SiTailwindcss, 
  SiMongodb, 
  SiNextdotjs, 
  SiPostgresql, 
  SiExpress
} from 'react-icons/si';

const Skills = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef(null);

  const technologies = [
    { name: 'React', icon: faReact, type: 'fa', color: '#61DAFB' },
    { name: 'TypeScript', icon: SiTypescript, type: 'si', color: '#3178C6' },
    { name: 'Node.js', icon: faNodeJs, type: 'fa', color: '#339933' },
    { name: 'Tailwind CSS', icon: SiTailwindcss, type: 'si', color: '#06B6D4' },
    { name: 'MongoDB', icon: SiMongodb, type: 'si', color: '#47A248' },
    { name: 'Next.js', icon: SiNextdotjs, type: 'si', color: '#000000' },
    { name: 'PostgreSQL', icon: SiPostgresql, type: 'si', color: '#4169E1' },
    { name: 'Express', icon: SiExpress, type: 'si', color: '#000000' },
    { name: 'Git', icon: faGitAlt, type: 'fa', color: '#F05032' },
    { name: 'Figma', icon: faFigma, type: 'fa', color: '#F24E1E' },
    { name: 'AWS', icon: faAws, type: 'fa', color: '#FF9900' },
    { name: 'PHP', icon: faPhp, type: 'fa', color: '#777BB4' },
    { name: 'Laravel', icon: faLaravel, type: 'fa', color: '#FF2D20' },
    { name: 'JavaScript', icon: faJs, type: 'fa', color: '#F7DF1E' },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible(true);
          }
        });
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="skills" ref={sectionRef} className="py-32 px-6 overflow-hidden">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2
            className={`text-5xl font-light tracking-tight mb-4 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Tech Stack
          </h2>
          <div
            className={`w-16 h-px bg-neutral-900 transform transition-all duration-1000 delay-100 ${
              isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
            }`}
            style={{ transformOrigin: 'left' }}
          />
        </div>

        {/* Marquee */}
        <div className="relative group">
          <div className="flex overflow-hidden">
            <div className="flex animate-marquee group-hover:paused whitespace-nowrap">
              {technologies.map((tech, index) => (
                <div
                  key={`first-${index}`}
                  className="mx-6 px-6 py-5 border border-neutral-200 rounded-lg inline-flex items-center gap-3 justify-center hover:border-neutral-300 hover:shadow-lg hover:bg-white transition-all duration-300 cursor-pointer group/card"
                >
                  {tech.type === 'fa' ? (
                    <FontAwesomeIcon 
                      icon={tech.icon} 
                      className="text-2xl transition-transform duration-300 group-hover/card:scale-110"
                      style={{ color: tech.color }}
                    />
                  ) : (
                    <tech.icon 
                      className="text-2xl transition-transform duration-300 group-hover/card:scale-110" 
                      style={{ color: tech.color }}
                    />
                  )}
                  <span className="text-sm tracking-widest uppercase text-neutral-500 group-hover/card:text-neutral-900 transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
            {/* Duplicate for seamless loop */}
            <div className="flex animate-marquee group-hover:paused whitespace-nowrap" aria-hidden="true">
              {technologies.map((tech, index) => (
                <div
                  key={`second-${index}`}
                  className="mx-6 px-6 py-5 border border-neutral-200 rounded-lg inline-flex items-center gap-3 justify-center hover:border-neutral-300 hover:shadow-lg hover:bg-white transition-all duration-300 cursor-pointer group/card"
                >
                  {tech.type === 'fa' ? (
                    <FontAwesomeIcon 
                      icon={tech.icon} 
                      className="text-2xl transition-transform duration-300 group-hover/card:scale-110"
                      style={{ color: tech.color }}
                    />
                  ) : (
                    <tech.icon 
                      className="text-2xl transition-transform duration-300 group-hover/card:scale-110" 
                      style={{ color: tech.color }}
                    />
                  )}
                  <span className="text-sm tracking-widest uppercase text-neutral-500 group-hover/card:text-neutral-900 transition-colors duration-300">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;