import React from 'react';

const Navbar = ({ scrolled }) => {
  const navLinks = ['Projects', 'Skills', 'Contact'];

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-neutral-50/80 backdrop-blur-md border-b border-neutral-200'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-6 py-6 flex justify-between items-center">
        
        <a
          href="#"
          className="text-lg tracking-tight font-light hover:opacity-60 transition-opacity duration-300"
        >
          @levinjstn
        </a>

        <ul className="flex gap-8 items-center">
          {navLinks.map((link, index) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase()}`}
                className="text-sm tracking-wide uppercase opacity-60 hover:opacity-100 transition-opacity duration-300 relative group"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-neutral-900 transition-all duration-300 group-hover:w-full" />
              </a>
            </li>
          ))}
        </ul>
        
      </div>
    </nav>
  );
};

export default Navbar;