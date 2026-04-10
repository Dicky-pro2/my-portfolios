import React from 'react';
import { Github, Linkedin, Mail, ArrowDown, FileText } from 'lucide-react';

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 via-white to-orange-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      <div className="section-container text-center">
        <div className="animate-slide-up">
          {/* Avatar or Profile Image */}
          <div className="mb-8 flex justify-center">
            <div className="relative">
              <div className="w-32 h-32 rounded-full bg-gradient-to-r from-orange-500 to-white p-1">
                <div className="w-full h-full rounded-full bg-white dark:bg-gray-800 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&h=200&fit=crop"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="absolute -bottom-2 -right-2 bg-green-500 w-6 h-6 rounded-full border-4 border-white dark:border-gray-800"></div>
            </div>
          </div>

          {/* Main Heading */}
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            <span className="bg-gradient-to-r from-orange-600 to-white bg-clip-text text-transparent">
              Hi, I'm Simon Dickson (Wimstack)
            </span>
          </h1>
          
          {/* Subtitle */}
          <p className="text-xl sm:text-2xl text-gray-600 dark:text-gray-300 mb-4 max-w-3xl mx-auto">
            Full Stack Developer
          </p>
          
          {/* Description */}
          <p className="text-lg text-gray-500 dark:text-gray-400 mb-8 max-w-2xl mx-auto">
            Crafting beautiful and functional web experiences with modern technologies.
            Specialized in React, Node.js, and cloud architecture.
          </p>
          
          {/* Social Links */}
          <div className="flex justify-center space-x-6 mb-12">
            <a
              href="https://github.com/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-gray-800 dark:bg-gray-700 text-white rounded-full hover:scale-110 transition-transform hover:shadow-lg"
              aria-label="GitHub"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/yourusername"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform hover:shadow-lg"
              aria-label="LinkedIn"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:your.email@example.com"
              className="p-3 bg-red-500 text-white rounded-full hover:scale-110 transition-transform hover:shadow-lg"
              aria-label="Email"
            >
              <Mail size={24} />
            </a>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a
              href="#projects"
              className="group px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg 
                       hover:from-blue-700 hover:to-purple-700 transition-all hover:shadow-lg inline-flex 
                       items-center justify-center gap-2"
            >
              View My Work
              <ArrowDown size={20} className="group-hover:translate-y-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-3 border-2 border-gray-300 dark:border-gray-600 rounded-lg 
                       hover:border-blue-600 dark:hover:border-blue-400 transition-colors"
            >
              Get In Touch
            </a>
            <a
              href="/resume.pdf"
              target="_blank"
              className="px-8 py-3 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 
                       rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors 
                       inline-flex items-center justify-center gap-2"
            >
              <FileText size={20} />
              Resume
            </a>
          </div>

          {/* Tech Stack */}
          <div className="mt-16">
            <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">Tech Stack</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['React', 'Node.js', 'TypeScript', 'Python', 'MongoDB', 'AWS'].map((tech) => (
                <span
                  key={tech}
                  className="px-4 py-2 bg-white dark:bg-gray-800 rounded-full text-sm font-medium 
                           text-gray-700 dark:text-gray-300 shadow-sm"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;