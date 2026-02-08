import React, { useState, useEffect, useRef } from 'react';

const Projects = () => {
  const [visibleProjects, setVisibleProjects] = useState([]);
  const sectionRef = useRef(null);

  const projects = [
    {
      title: 'Project Alpha',
      description: 'A minimalist e-commerce platform built with React and Node.js',
      tags: ['React', 'Node.js', 'MongoDB'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop',
    },
    {
      title: 'Project Beta',
      description: 'Real-time collaboration tool with WebSocket integration',
      tags: ['TypeScript', 'WebSocket', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?w=800&h=600&fit=crop',
    },
    {
      title: 'Project Gamma',
      description: 'AI-powered content management system',
      tags: ['Next.js', 'OpenAI', 'Tailwind'],
      image: 'https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=800&h=600&fit=crop',
    },
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            projects.forEach((_, index) => {
              setTimeout(() => {
                setVisibleProjects((prev) => [...new Set([...prev, index])]);
              }, index * 200);
            });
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
    <section id="projects" ref={sectionRef} className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2 className="text-5xl font-light tracking-tight mb-4">
            Projects
          </h2>
          <div className="w-16 h-px bg-neutral-900" />
        </div>

        <div className="space-y-24">
          {projects.map((project, index) => (
            <div
              key={index}
              className={`grid md:grid-cols-2 gap-12 items-center transform transition-all duration-1000 ${
                visibleProjects.includes(index)
                  ? 'translate-y-0 opacity-100'
                  : 'translate-y-12 opacity-0'
              } ${index % 2 !== 0 ? 'md:grid-flow-dense' : ''}`}
            >
              {/* Image */}
              <div
                className={`relative overflow-hidden aspect-[4/3] group ${
                  index % 2 !== 0 ? 'md:col-start-2' : ''
                }`}
              >
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-neutral-900/0 group-hover:bg-neutral-900/10 transition-all duration-700" />
              </div>

              {/* Content */}
              <div className="space-y-6">
                <div>
                  <span className="text-sm text-neutral-500 tracking-widest uppercase">
                    0{index + 1}
                  </span>
                  <h3 className="text-3xl font-light tracking-tight mt-2">
                    {project.title}
                  </h3>
                </div>

                <p className="text-neutral-600 leading-relaxed">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-3">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs tracking-wider uppercase px-4 py-2 border border-neutral-300 text-neutral-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <a
                  href="#"
                  className="inline-flex items-center gap-2 text-sm uppercase tracking-widest hover:gap-4 transition-all duration-300 group"
                >
                  View Project
                  <svg
                    className="w-4 h-4 transform group-hover:translate-x-1 transition-transform duration-300"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M17 8l4 4m0 0l-4 4m4-4H3"
                    />
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;