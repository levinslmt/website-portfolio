import React, { useState, useEffect, useRef } from 'react';

const Contacts = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const sectionRef = useRef(null);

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Add your form submission logic here
    console.log('Form submitted:', formData);
  };

  const contactInfo = [
    {
      label: 'Email',
      value: 'levinjustin.salamat@gmail.com',
      href: 'mailto:levinjustin.salamat@gmail.com',
    },
    {
      label: 'LinkedIn',
      value: 'linkedin.com/in/levinslmt',
      href: 'https://linkedin.com/in/yourname',
    },
    {
      label: 'GitHub',
      value: 'github.com/levinslmt',
      href: 'https://github.com/levinslmt',
    },
  ];

  return (
    <section id="contact" ref={sectionRef} className="py-32 px-6 bg-neutral-100">
      <div className="max-w-6xl mx-auto">
        <div className="mb-20">
          <h2
            className={`text-5xl font-light tracking-tight mb-4 transform transition-all duration-1000 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            Get In Touch
          </h2>
          <div
            className={`w-16 h-px bg-neutral-900 transform transition-all duration-1000 delay-100 ${
              isVisible ? 'scale-x-100 opacity-100' : 'scale-x-0 opacity-0'
            }`}
            style={{ transformOrigin: 'left' }}
          />
        </div>

        <div className="grid md:grid-cols-2 gap-16">
          {/* Contact Information */}
          <div className="space-y-12">
            <p
              className={`text-lg text-neutral-600 leading-relaxed transform transition-all duration-1000 delay-200 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              I'm always interested in hearing about new projects and
              opportunities. Whether you have a question or just want to say
              hi, feel free to reach out.
            </p>

            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <div
                  key={info.label}
                  className={`transform transition-all duration-1000 ${
                    isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
                  }`}
                  style={{ transitionDelay: `${300 + index * 100}ms` }}
                >
                  <div className="text-xs tracking-widest uppercase text-neutral-500 mb-2">
                    {info.label}
                  </div>
                  <a
                    href={info.href}
                    className="text-neutral-900 hover:opacity-60 transition-opacity duration-300 inline-block group"
                    target={info.label !== 'Email' ? '_blank' : undefined}
                    rel={info.label !== 'Email' ? 'noopener noreferrer' : undefined}
                  >
                    {info.value}
                    <span className="block h-px bg-neutral-900 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 mt-1" />
                  </a>
                </div>
              ))}
            </div>

            {/* Social Links */}
            <div
              className={`flex gap-6 pt-8 transform transition-all duration-1000 delay-700 ${
                isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              {['Twitter', 'Instagram', 'Dribbble'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="text-sm tracking-wider uppercase text-neutral-500 hover:text-neutral-900 transition-colors duration-300"
                >
                  {social}
                </a>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div
            className={`transform transition-all duration-1000 delay-400 ${
              isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label
                  htmlFor="name"
                  className="block text-xs tracking-widest uppercase text-neutral-500 mb-3"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent border-b border-neutral-300 focus:border-neutral-900 outline-none transition-colors duration-300 text-neutral-900"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-xs tracking-widest uppercase text-neutral-500 mb-3"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-0 py-3 bg-transparent border-b border-neutral-300 focus:border-neutral-900 outline-none transition-colors duration-300 text-neutral-900"
                  placeholder="john@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-xs tracking-widest uppercase text-neutral-500 mb-3"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-0 py-3 bg-transparent border-b border-neutral-300 focus:border-neutral-900 outline-none transition-colors duration-300 resize-none text-neutral-900"
                  placeholder="Your message here..."
                />
              </div>

              <button
                type="submit"
                className="w-full border border-neutral-900 px-8 py-4 text-sm uppercase tracking-widest hover:bg-neutral-900 hover:text-neutral-50 transition-all duration-300 mt-8"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        {/* Footer */}
        <div
          className={`mt-32 pt-12 border-t border-neutral-200 flex flex-col md:flex-row justify-between items-center gap-6 transform transition-all duration-1000 delay-800 ${
            isVisible ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
          }`}
        >
          <p className="text-sm text-neutral-500">
            © {new Date().getFullYear()} @levinjstn. All rights reserved.
          </p>
          <p className="text-sm text-neutral-500">
            Designed & Built with React + Tailwind
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contacts;