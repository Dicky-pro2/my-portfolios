import React, { useState } from 'react';
import { Github, ExternalLink, Code, Search, Calendar, Users, Wrench, Clock } from 'lucide-react';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleCount, setVisibleCount] = useState(6);
  const [selectedProject, setSelectedProject] = useState(null);

  // Your actual projects data
  const projects = [
    {
      id: 1,
      title: "Dandy Construction Company",
      description: "Professional construction company website showcasing services, portfolio, and client testimonials.",
      longDescription: "Developed a comprehensive website for Dandy Construction Company featuring their construction services, project portfolio, client testimonials, and contact information. The site includes a project gallery, service descriptions, and an inquiry form for potential clients.",
      image: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=800&h=600&fit=crop",
      technologies: ["React", "Tailwind CSS", "EmailJS", "Framer Motion", "React Router"],
      category: "Business Website",
      github: "https://github.com/yourusername/dandy-construction",
      live: "https://dandy-construction.com",
      featured: true,
      date: "2024",
      role: "Full Stack Developer",
      duration: "3 months",
      features: [
        "Project portfolio gallery",
        "Service showcase",
        "Contact form with EmailJS integration",
        "Responsive design for all devices",
        "SEO optimized"
      ]
    },
    {
      id: 2,
      title: "Stack'd Burger Website",
      description: "Modern burger restaurant website with online ordering system and menu showcase.",
      longDescription: "Created a vibrant and appetizing website for Stack'd Burger restaurant. Features include an interactive menu with customization options, online ordering system, location finder, and special offers section. The design focuses on showcasing their gourmet burgers and creating an engaging user experience.",
      image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&h=600&fit=crop",
      technologies: ["React", "Tailwind CSS", "Redux Toolkit", "Stripe", "Firebase"],
      category: "E-Commerce",
      github: "https://github.com/yourusername/stackd-burger",
      live: "https://stackd-burger.com",
      featured: true,
      date: "2024",
      role: "Frontend Developer",
      duration: "4 months",
      features: [
        "Online ordering system",
        "Interactive menu builder",
        "Real-time order tracking",
        "Location-based store finder",
        "Loyalty program integration"
      ]
    },
    {
      id: 3,
      title: "ServeCity",
      description: "Service marketplace platform connecting service providers with customers (Under Development).",
      longDescription: "Currently developing ServeCity, a comprehensive service marketplace that connects local service providers with customers. The platform will feature service listings, booking system, provider profiles, reviews, and secure payment processing. Built with scalability and user experience in mind.",
      image: "https://images.unsplash.com/photo-1556740738-b6a63e27c4df?w=800&h=600&fit=crop",
      technologies: ["React", "Node.js", "MongoDB", "Socket.io", "JWT", "Cloudinary"],
      category: "Marketplace",
      github: "https://github.com/yourusername/servecity",
      live: "https://servecity.app",
      featured: true,
      date: "2025",
      role: "Full Stack Developer",
      duration: "In Progress",
      status: "Under Development",
      features: [
        "Service provider profiles",
        "Real-time booking system",
        "Secure payment integration",
        "Review and rating system",
        "Admin dashboard",
        "Chat system between users"
      ]
    },
    {
      id: 4,
      title: "Iron-Fit Gym Website",
      description: "Fitness center website with class schedules, membership plans, and trainer profiles.",
      longDescription: "Designed and developed a dynamic website for Iron-Fit Gym featuring class schedules, membership options, trainer profiles, and fitness resources. The site includes a BMI calculator, workout plans, and an integrated booking system for personal training sessions.",
      image: "https://images.unsplash.com/photo-1534438327276-14e5300c3a48?w=800&h=600&fit=crop",
      technologies: ["React", "Tailwind CSS", "FullCalendar", "Chart.js", "Node.js"],
      category: "Business Website",
      github: "https://github.com/yourusername/iron-fit-gym",
      live: "https://iron-fit-gym.com",
      featured: false,
      date: "2023",
      role: "Frontend Developer",
      duration: "2 months",
      features: [
        "Interactive class schedule",
        "Membership comparison tool",
        "Trainer profiles with booking",
        "BMI and fitness calculators",
        "Virtual tour integration"
      ]
    },
    {
      id: 5,
      title: "Real Estate Company Website",
      description: "Modern real estate platform with property listings, virtual tours, and agent profiles.",
      longDescription: "Built a comprehensive real estate website featuring property listings with advanced search filters, virtual tours, neighborhood information, and agent profiles. Integrated with property management APIs and implemented a mortgage calculator for potential buyers.",
      image: "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop",
      technologies: ["Next.js", "Tailwind CSS", "Mapbox", "Algolia Search", "Strapi CMS"],
      category: "Real Estate",
      github: "https://github.com/yourusername/real-estate-website",
      live: "https://realestate-website.com",
      featured: true,
      date: "2023",
      role: "Full Stack Developer",
      duration: "5 months",
      features: [
        "Advanced property search",
        "Virtual tour integration",
        "Interactive map view",
        "Mortgage calculator",
        "Agent dashboard",
        "Property comparison tool"
      ]
    }
  ];

  const categories = ['All', ...new Set(projects.map(p => p.category))];

  const filteredProjects = projects.filter(project => {
    const matchesCategory = filter === 'All' || project.category === filter;
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.technologies.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  const displayedProjects = filteredProjects.slice(0, visibleCount);
  const hasMore = visibleCount < filteredProjects.length;

  // Project Modal Component
  const ProjectModal = ({ project, onClose }) => {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
        <div className="bg-white dark:bg-gray-900 rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
          <div className="relative">
            <img 
              src={project.image} 
              alt={project.title}
              className="w-full h-64 object-cover rounded-t-2xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 p-2 bg-white dark:bg-gray-800 rounded-full hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
          
          <div className="p-6">
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{project.title}</h3>
                <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Calendar size={16} />
                    {project.date}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users size={16} />
                    {project.role}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock size={16} />
                    {project.duration}
                  </span>
                </div>
              </div>
              <span className="px-3 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium">
                {project.category}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-6">{project.longDescription}</p>

            {project.status && (
              <div className="mb-6 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                <p className="text-yellow-800 dark:text-yellow-200 font-medium">
                  🚧 Status: {project.status}
                </p>
              </div>
            )}

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Key Features</h4>
              <ul className="grid grid-cols-2 gap-2">
                {project.features.map((feature, index) => (
                  <li key={index} className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                    <span className="w-1.5 h-1.5 bg-blue-500 rounded-full"></span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-6">
              <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Technologies Used</h4>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <span
                    key={index}
                    className="inline-flex items-center gap-1 px-3 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-sm rounded-md"
                  >
                    <Code size={14} />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex gap-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white rounded-lg hover:bg-gray-800 dark:hover:bg-gray-600 transition-colors"
              >
                <Github size={18} />
                View Code
              </a>
              <a
                href={project.live}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                <ExternalLink size={18} />
                Live Demo
              </a>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <section id="projects" className="bg-gray-50 dark:bg-gray-800 py-20">
      <div className="section-container">
        <h2 className="section-title">My Projects</h2>
        <p className="text-center text-gray-600 dark:text-gray-300 mb-12 max-w-2xl mx-auto">
          A collection of {projects.length} projects I've built, ranging from business websites to complex web applications.
          {projects.some(p => p.status === "Under Development") && " Some are currently under active development."}
        </p>

        {/* Filters and Search */}
        <div className="mb-12 space-y-4 sm:space-y-0 sm:flex sm:items-center sm:justify-between">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => {
                  setFilter(category);
                  setVisibleCount(6);
                }}
                className={`px-4 py-2 rounded-lg font-medium transition-all cursor-pointer ${
                  filter === category
                    ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/25'
                    : 'bg-white dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setVisibleCount(6);
              }}
              className="w-full sm:w-64 pl-10 pr-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg 
                       focus:ring-2 focus:ring-blue-500 focus:border-transparent 
                       dark:bg-gray-700 dark:text-white transition-all"
            />
          </div>
        </div>

        {/* Projects Stats */}
        <div className="mb-8 text-center">
          <p className="text-gray-600 dark:text-gray-400">
            Showing {displayedProjects.length} of {filteredProjects.length} projects
            {filter !== 'All' && ` in ${filter}`}
          </p>
        </div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayedProjects.map((project) => (
                <div
                  key={project.id}
                  className="group bg-white dark:bg-gray-900 rounded-xl overflow-hidden shadow-lg 
                           hover:shadow-xl transition-all duration-300 hover:-translate-y-1 
                           animate-fade-in"
                >
                  {/* Project Image */}
                  <div className="relative h-48 overflow-hidden bg-gradient-to-br from-blue-500 to-purple-600">
                    <img
                      src={project.image}
                      alt={project.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      loading="lazy"
                    />
                    {project.featured && (
                      <span className="absolute top-3 right-3 px-3 py-1 bg-yellow-400 text-gray-900 
                                     text-xs font-semibold rounded-full shadow-lg">
                        Featured
                      </span>
                    )}
                    {project.status === "Under Development" && (
                      <span className="absolute top-3 left-3 px-3 py-1 bg-orange-500 text-white 
                                     text-xs font-semibold rounded-full shadow-lg flex items-center gap-1">
                        <Wrench size={12} />
                        In Progress
                      </span>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 
                                  group-hover:opacity-100 transition-opacity duration-300" />
                  </div>

                  {/* Project Content */}
                  <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h3 className="text-xl font-bold text-gray-900 dark:text-white group-hover:text-blue-600 
                                     dark:group-hover:text-blue-400 transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">{project.date}</p>
                      </div>
                      <span className="text-xs px-3 py-1 bg-blue-100 dark:bg-blue-900/30 
                                     text-blue-700 dark:text-blue-300 rounded-full font-medium">
                        {project.category}
                      </span>
                    </div>

                    <p className="text-gray-600 dark:text-gray-400 mb-4 line-clamp-3">
                      {project.description}
                    </p>

                    {/* Technologies */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.technologies.slice(0, 3).map((tech, index) => (
                        <span
                          key={index}
                          className="inline-flex items-center gap-1 px-2 py-1 bg-gray-100 dark:bg-gray-800 
                                   text-gray-700 dark:text-gray-300 text-xs rounded-md"
                        >
                          <Code size={12} />
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="px-2 py-1 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 text-xs rounded-md">
                          +{project.technologies.length - 3}
                        </span>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-gray-200 dark:border-gray-700">
                      <button
                        onClick={() => setSelectedProject(project)}
                        className="flex-1 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 
                                 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors text-sm"
                      >
                        Details
                      </button>
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                                 transition-colors text-sm text-center"
                      >
                        Live Demo
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Load More Button */}
            {hasMore && (
              <div className="text-center mt-12">
                <button
                  onClick={() => setVisibleCount(prev => prev + 6)}
                  className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                           transition-all hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer"
                >
                  Load More Projects ({filteredProjects.length - visibleCount} remaining)
                </button>
              </div>
            )}
          </>
        ) : (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔍</div>
            <p className="text-gray-600 dark:text-gray-400 text-lg mb-4">
              No projects found matching your criteria.
            </p>
            <button
              onClick={() => {
                setFilter('All');
                setSearchTerm('');
                setVisibleCount(6);
              }}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 
                       transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}
      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <ProjectModal 
          project={selectedProject} 
          onClose={() => setSelectedProject(null)} 
        />
      )}
    </section>
  );
};

export default Projects;