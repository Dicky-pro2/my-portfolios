import React from 'react';
import { User, Award, Briefcase, Coffee, Code, Zap, Target, Heart } from 'lucide-react';

const About = () => {
  const stats = [
    { icon: Briefcase, label: 'Projects Completed', value: '10+' },
    { icon: Coffee, label: 'Cups of Coffee', value: '1000+' },
    { icon: Award, label: 'Years Experience', value: '3+' },
    { icon: User, label: 'Happy Clients', value: '25+' },
  ];

  const highlights = [
    { icon: Code, title: 'Clean Code', description: 'Writing maintainable and scalable code' },
    { icon: Zap, title: 'Fast Performance', description: 'Optimizing for speed and efficiency' },
    { icon: Target, title: 'Problem Solver', description: 'Finding elegant solutions to complex problems' },
    { icon: Heart, title: 'Passionate', description: 'Love what I do and always learning' },
  ];

  return (
    <section id="about" className="bg-white dark:bg-gray-900">
      <div className="section-container">
        <h2 className="section-title dark:text-white">About Me</h2>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="animate-fade-in">
            <h3 className="text-2xl font-semibold mb-4 dark:text-white">
              Passionate Developer & Problem Solver
            </h3>
            
            <div className="space-y-4 text-gray-600 dark:text-gray-300">
              <p>
                Hello! I'm Simon Dickson, a full-stack developer based in Nigeria with over 3 years 
                of experience building web applications. I specialize in React, Node.js, and 
                cloud architecture, creating solutions that are both powerful and user-friendly.
              </p>
              
              {/*<p>
                My journey in tech started when I built my first website at 15. Since then, 
                I've worked with startups and enterprises alike, helping them bring their 
                ideas to life through clean, efficient code and modern best practices.
              </p> */}
              
              <p>
                When I'm not coding, you can find me contributing to open-source projects, 
                writing technical articles, or exploring new technologies. I believe in 
                continuous learning and sharing knowledge with the developer community.
              </p>
            </div>

            {/* Highlights Grid */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {highlights.map((item, index) => (
                <div key={index} className="flex items-start gap-3 p-3">
                  <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg">
                    <item.icon className="text-blue-600 dark:text-blue-400" size={20} />
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 dark:text-white">{item.title}</h4>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{item.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          
          {/* Right Column - Stats and Image */}
          <div className="animate-slide-up">
            {/* Profile Image */}
            <div className="relative mb-8">
              <div className="aspect-square rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 p-1">
                <div className="w-full h-full rounded-2xl bg-gray-200 dark:bg-gray-700 overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&h=600&fit=crop"
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              {/* Decorative Elements */}
              <div className="absolute -top-4 -left-4 w-24 h-24 bg-blue-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -bottom-4 -right-4 w-32 h-32 bg-purple-500/10 rounded-full blur-2xl"></div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              {stats.map((stat, index) => (
                <div 
                  key={index} 
                  className="text-center p-6 bg-gray-50 dark:bg-gray-800 rounded-xl 
                           hover:shadow-lg transition-shadow"
                >
                  <stat.icon className="mx-auto mb-3 text-blue-600 dark:text-blue-400" size={28} />
                  <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;