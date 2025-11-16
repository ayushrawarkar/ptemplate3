'use client'
import { useState, useEffect } from 'react';

export default function CreativePortfolio() {
  const [activeSection, setActiveSection] = useState('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentSlide, setCurrentSlide] = useState(0);

  // Personal Information - UPDATE THESE
  const personalInfo = {
    name: "Emma Wilson",
    title: "Creative Designer & Visual Storyteller",
    location: "Brooklyn, New York",
    email: "emma@creative-works.com",
    phone: "+1 (555) 123-7890",
    bio: "I'm a passionate creative professional who transforms ideas into compelling visual narratives. With a background in design and storytelling, I create experiences that resonate and inspire.",
    tagline: "Crafting stories through design and imagination",
    specialties: ["Brand Identity", "Visual Design", "Art Direction", "Creative Strategy"]
  };

  // Creative Works - UPDATE WITH YOUR WORK
  const creativeWorks = [
    {
      id: 1,
      title: "Urban Bloom Branding",
      description: "Complete brand identity for a sustainable fashion startup",
      category: "branding",
      image: "/api/placeholder/600/400",
      year: "2024",
      client: "Urban Bloom Co.",
      tags: ["Logo Design", "Brand Guidelines", "Packaging"]
    },
    {
      id: 2,
      title: "Narrative Photography Series",
      description: "Visual storytelling through urban landscape photography",
      category: "photography",
      image: "/api/placeholder/600/400",
      year: "2024",
      client: "Personal Project",
      tags: ["Photography", "Storytelling", "Urban"]
    },
    {
      id: 3,
      title: "Digital Art Collection",
      description: "Series of digital illustrations exploring human connection",
      category: "art",
      image: "/api/placeholder/600/400",
      year: "2023",
      client: "Art Gallery Exhibition",
      tags: ["Digital Art", "Illustration", "Exhibition"]
    },
    {
      id: 4,
      title: "Editorial Design",
      description: "Layout and design for independent magazine publication",
      category: "design",
      image: "/api/placeholder/600/400",
      year: "2023",
      client: "Canvas Magazine",
      tags: ["Editorial", "Layout", "Typography"]
    },
    {
      id: 5,
      title: "Motion Graphics Reel",
      description: "Animated sequences for brand campaigns and social media",
      category: "motion",
      image: "/api/placeholder/600/400",
      year: "2023",
      client: "Various Brands",
      tags: ["Animation", "Motion Design", "Social Media"]
    },
    {
      id: 6,
      title: "Packaging Design System",
      description: "Sustainable packaging solutions for eco-friendly products",
      category: "design",
      image: "/api/placeholder/600/400",
      year: "2022",
      client: "GreenLife Products",
      tags: ["Packaging", "Sustainability", "3D Mockups"]
    }
  ];

  // Creative Services
  const services = [
    {
      icon: "🎨",
      title: "Brand Identity",
      description: "Creating memorable brand systems that tell your unique story",
      color: "from-amber-500 to-orange-500",
      projects: ["Logo Design", "Brand Guidelines", "Visual Identity"]
    },
    {
      icon: "📸",
      title: "Visual Storytelling",
      description: "Crafting compelling narratives through photography and design",
      color: "from-rose-500 to-pink-500",
      projects: ["Photo Series", "Editorial", "Content Creation"]
    },
    {
      icon: "✏️",
      title: "Art Direction",
      description: "Guiding creative vision from concept to final execution",
      color: "from-violet-500 to-purple-500",
      projects: ["Creative Strategy", "Visual Direction", "Campaigns"]
    },
    {
      icon: "🔄",
      title: "Digital Design",
      description: "Designing engaging digital experiences and interfaces",
      color: "from-cyan-500 to-blue-500",
      projects: ["UI Design", "Web Design", "Digital Platforms"]
    }
  ];

  // Creative Process
  const process = [
    {
      step: "01",
      title: "Discover",
      description: "Understanding your vision, goals, and audience through research and conversation",
      icon: "🔍"
    },
    {
      step: "02",
      title: "Define",
      description: "Developing creative concepts and strategies that align with your objectives",
      icon: "💡"
    },
    {
      step: "03",
      title: "Design",
      description: "Bringing ideas to life through sketches, mockups, and visual exploration",
      icon: "🎨"
    },
    {
      step: "04",
      title: "Deliver",
      description: "Refining and perfecting the final work for launch and implementation",
      icon: "🚀"
    }
  ];

  // Testimonials
  const testimonials = [
    {
      name: "Sophia Martinez",
      role: "Creative Director at Bloom Agency",
      content: "Emma has an incredible eye for detail and a unique ability to translate abstract concepts into stunning visual narratives.",
      project: "Brand Campaign"
    },
    {
      name: "James Chen",
      role: "Founder of Urban Bloom Co.",
      content: "Working with Emma transformed our brand. She understood our vision and brought it to life in ways we never imagined.",
      project: "Brand Identity"
    },
    {
      name: "Rachel Kim",
      role: "Editor at Canvas Magazine",
      content: "Emma's editorial designs are both beautiful and functional. She knows how to make content shine.",
      project: "Editorial Design"
    }
  ];

  // Creative Stats
  const stats = [
    { number: "50+", label: "Projects Completed", icon: "🖼️" },
    { number: "25+", label: "Happy Clients", icon: "😊" },
    { number: "4+", label: "Years Creating", icon: "⭐" },
    { number: "15+", label: "Collaborations", icon: "🤝" }
  ];

  // Social Links
  const socialLinks = [
    { name: "Behance", url: "#", icon: "🎨" },
    { name: "Instagram", url: "#", icon: "📸" },
    { name: "LinkedIn", url: "#", icon: "💼" },
    { name: "Dribbble", url: "#", icon: "✨" }
  ];

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'work', 'services', 'process', 'about', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-800 font-sans">
      {/* Minimal Header */}
      <header className="fixed top-0 w-full bg-white/90 backdrop-blur-md z-50 border-b border-gray-200">
        <nav className="container mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div className="text-xl font-light tracking-wider">
              EMMA WILSON
            </div>
            
            {/* Desktop Navigation */}
            <div className="hidden md:flex space-x-8">
              {['home', 'work', 'services', 'process', 'about', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className={`text-sm tracking-wider transition-all duration-300 ${
                    activeSection === section
                      ? 'text-amber-600 font-medium'
                      : 'text-gray-600 hover:text-gray-900'
                  }`}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <button 
              className="md:hidden text-gray-600"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMenuOpen && (
            <div className="md:hidden mt-4 space-y-2 bg-white p-4 rounded-lg border border-gray-200">
              {['home', 'work', 'services', 'process', 'about', 'contact'].map((section) => (
                <a
                  key={section}
                  href={`#${section}`}
                  className="block py-2 px-4 text-gray-600 hover:text-amber-600 hover:bg-amber-50 rounded transition-colors text-sm"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {section.charAt(0).toUpperCase() + section.slice(1)}
                </a>
              ))}
            </div>
          )}
        </nav>
      </header>

      {/* Hero Section */}
      <section id="home" className="min-h-screen flex items-center justify-center pt-20 pb-16">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center">
            {/* Profile Image */}
            <div className="w-32 h-32 mx-auto mb-8 bg-gradient-to-br from-amber-200 to-orange-200 rounded-full flex items-center justify-center overflow-hidden border-4 border-white shadow-lg">
              <div className="text-center text-amber-600">
                <div className="text-4xl">👩‍🎨</div>
                <div className="text-xs mt-1">Your Photo</div>
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-light tracking-tight mb-6 text-gray-800">
              {personalInfo.name}
            </h1>
            
            <p className="text-xl md:text-2xl text-amber-600 mb-8 font-light tracking-wide">
              {personalInfo.title}
            </p>

            <p className="text-lg text-gray-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              {personalInfo.tagline}
            </p>

            {/* Specialties */}
            <div className="flex flex-wrap justify-center gap-3 mb-12">
              {personalInfo.specialties.map((specialty, index) => (
                <span 
                  key={index}
                  className="px-4 py-2 bg-amber-50 text-amber-700 rounded-full text-sm border border-amber-200"
                >
                  {specialty}
                </span>
              ))}
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <a 
                href="#work" 
                className="bg-amber-600 text-white px-8 py-3 rounded-full hover:bg-amber-700 transition-colors font-medium text-sm tracking-wide flex items-center justify-center gap-2"
              >
                View My Work
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </a>
              
              <a 
                href="#contact" 
                className="border border-gray-300 text-gray-700 px-8 py-3 rounded-full hover:border-amber-600 hover:text-amber-600 transition-colors font-medium text-sm tracking-wide flex items-center justify-center gap-2"
              >
                Get In Touch
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
              </a>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-2xl mx-auto">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-2xl md:text-3xl font-light text-gray-800 mb-1">{stat.number}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                  <div className="text-amber-500 mt-1">{stat.icon}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Creative Work Section */}
      <section id="work" className="py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-gray-800">Creative Work</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">A selection of projects that showcase my creative journey and design philosophy</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {creativeWorks.map((work) => (
              <div 
                key={work.id}
                className="group bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-lg transition-all duration-500"
              >
                {/* Work Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-amber-100 to-orange-100 relative overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center text-amber-600">
                    <div className="text-center">
                      <div className="text-4xl mb-2">🖼️</div>
                      <div className="text-sm">Project Image</div>
                    </div>
                  </div>
                  
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-500 flex items-end">
                    <div className="p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="text-sm">{work.client} • {work.year}</div>
                    </div>
                  </div>
                </div>

                {/* Work Content */}
                <div className="p-6">
                  <h3 className="text-xl font-light mb-2 text-gray-800 group-hover:text-amber-600 transition-colors">
                    {work.title}
                  </h3>
                  <p className="text-gray-600 text-sm mb-4 leading-relaxed">
                    {work.description}
                  </p>
                  
                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {work.tags.map((tag, index) => (
                      <span 
                        key={index}
                        className="px-2 py-1 bg-gray-100 text-gray-600 text-xs rounded"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-gray-800">Creative Services</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">Comprehensive creative solutions tailored to bring your vision to life</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {services.map((service, index) => (
              <div 
                key={index}
                className="group text-center p-8 rounded-lg hover:bg-gray-50 transition-all duration-500"
              >
                <div className={`w-16 h-16 mx-auto mb-6 rounded-full bg-gradient-to-r ${service.color} flex items-center justify-center text-white text-2xl transform group-hover:scale-110 transition-transform duration-300`}>
                  {service.icon}
                </div>
                <h3 className="text-xl font-light mb-4 text-gray-800">{service.title}</h3>
                <p className="text-gray-600 text-sm mb-6 leading-relaxed">
                  {service.description}
                </p>
                <ul className="space-y-2">
                  {service.projects.map((project, projectIndex) => (
                    <li key={projectIndex} className="text-gray-500 text-sm">
                      {project}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Creative Process */}
      <section id="process" className="py-20 bg-amber-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4 text-gray-800">Creative Process</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">My approach to transforming ideas into impactful creative work</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-6xl mx-auto">
            {process.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="w-20 h-20 mx-auto mb-6 bg-white rounded-full flex items-center justify-center text-amber-600 text-2xl shadow-sm group-hover:shadow-md transition-shadow duration-300">
                  {step.icon}
                </div>
                <div className="text-amber-400 text-sm font-medium mb-2 tracking-wide">
                  {step.step}
                </div>
                <h3 className="text-xl font-light mb-4 text-gray-800">{step.title}</h3>
                <p className="text-gray-600 text-sm leading-relaxed">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="grid lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-light mb-6 text-gray-800">About Me</h2>
                <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                  {personalInfo.bio}
                </p>
                <p className="text-gray-600 leading-relaxed">
                  My journey in the creative world began with a passion for visual storytelling and has evolved into a career dedicated to crafting meaningful experiences. I believe in the power of design to communicate, connect, and inspire.
                </p>
                
                <div className="flex gap-4 mt-8">
                  {socialLinks.map((social, index) => (
                    <a
                      key={index}
                      href={social.url}
                      className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-600 hover:bg-amber-100 hover:text-amber-600 transition-colors"
                      title={social.name}
                    >
                      {social.icon}
                    </a>
                  ))}
                </div>
              </div>
              
              <div className="space-y-6">
                {[
                  { icon: "📧", title: "Email", value: personalInfo.email },
                  { icon: "📱", title: "Phone", value: personalInfo.phone },
                  { icon: "📍", title: "Location", value: personalInfo.location },
                  { icon: "💼", title: "Availability", value: "Available for projects" }
                ].map((item, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                    <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                      {item.icon}
                    </div>
                    <div>
                      <div className="font-medium text-gray-800">{item.title}</div>
                      <div className="text-gray-600 text-sm">{item.value}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-900 text-white">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-light mb-4">Kind Words</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">What clients and collaborators say about working together</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative h-64">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className={`absolute inset-0 transition-opacity duration-500 ${
                    index === currentSlide ? 'opacity-100' : 'opacity-0'
                  }`}
                >
                  <div className="text-center">
                    <div className="text-4xl mb-6">"</div>
                    <p className="text-xl text-gray-300 mb-8 leading-relaxed max-w-2xl mx-auto">
                      {testimonial.content}
                    </p>
                    <div className="font-light text-lg">{testimonial.name}</div>
                    <div className="text-amber-400 text-sm">{testimonial.role}</div>
                    <div className="text-gray-500 text-sm mt-2">{testimonial.project}</div>
                  </div>
                </div>
              ))}
            </div>

            {/* Carousel Dots */}
            <div className="flex justify-center gap-2 mt-8">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${
                    index === currentSlide ? 'bg-amber-400' : 'bg-gray-600'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl md:text-4xl font-light mb-4 text-gray-800">Start a Conversation</h2>
              <p className="text-gray-600 max-w-2xl mx-auto">Let's discuss your next creative project and bring your ideas to life</p>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {/* Contact Info */}
              <div>
                <h3 className="text-2xl font-light mb-6 text-gray-800">Get In Touch</h3>
                <p className="text-gray-600 mb-8 leading-relaxed">
                  I'm always excited to explore new creative opportunities and collaborate on meaningful projects. Whether you have a specific vision or need guidance, let's start the conversation.
                </p>

                <div className="space-y-6">
                  {[
                    { icon: "📧", title: "Email", value: personalInfo.email, action: "Send message" },
                    { icon: "📱", title: "Phone", value: personalInfo.phone, action: "Call me" },
                    { icon: "💼", title: "LinkedIn", value: "linkedin.com/in/emma", action: "Connect" }
                  ].map((contact, index) => (
                    <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-lg">
                      <div className="w-12 h-12 bg-amber-100 rounded-lg flex items-center justify-center text-amber-600">
                        {contact.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-gray-800">{contact.title}</div>
                        <div className="text-gray-600 text-sm">{contact.value}</div>
                      </div>
                      <button className="text-amber-600 hover:text-amber-700 text-sm font-medium">
                        {contact.action}
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Contact Form */}
              <div className="bg-gray-50 rounded-lg p-8">
                <form className="space-y-6">
                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-800">Name</label>
                      <input 
                        type="text" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                        placeholder="Your name"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2 text-gray-800">Email</label>
                      <input 
                        type="email" 
                        className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors"
                        placeholder="your.email@example.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">Project Type</label>
                    <select className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors">
                      <option value="">Select project type</option>
                      <option value="branding">Brand Identity</option>
                      <option value="design">Visual Design</option>
                      <option value="art">Art Direction</option>
                      <option value="consultation">Creative Consultation</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium mb-2 text-gray-800">Message</label>
                    <textarea 
                      rows="5"
                      className="w-full bg-white border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:border-amber-500 transition-colors resize-none"
                      placeholder="Tell me about your project and creative vision..."
                    ></textarea>
                  </div>
                  
                  <button 
                    type="submit"
                    className="w-full bg-amber-600 text-white py-4 rounded-lg hover:bg-amber-700 transition-colors font-medium"
                  >
                    Send Message
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <div className="text-xl font-light mb-2">EMMA WILSON</div>
              <p className="text-gray-400 text-sm">Creative Designer & Visual Storyteller</p>
            </div>
            
            <div className="flex gap-6 text-sm text-gray-400">
              {socialLinks.map((social) => (
                <a 
                  key={social.name}
                  href={social.url} 
                  className="hover:text-white transition-colors"
                >
                  {social.name}
                </a>
              ))}
            </div>
          </div>
          
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400 text-sm">
            <p>&copy; {new Date().getFullYear()} Emma Wilson. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}