import React, { useState, useEffect } from 'react';
import { 
  ChevronRight, 
  Menu, 
  X, 
  CheckCircle2, 
  ArrowRight, 
  Mail, 
  Phone, 
  MapPin, 
  Globe, 
  Shield, 
  BarChart3, 
  Users, 
  Zap, 
  Clock,
  Search,
  Linkedin,
  Twitter,
  Briefcase,
  Target,
  Lightbulb,
  Cpu
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

// --- Components ---

const Navbar = ({ currentPage, setCurrentPage }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About Us' },
    { id: 'services', label: 'Services' },
    { id: 'industries', label: 'Industries' },
    { id: 'why-us', label: 'Why Apexora' },
    { id: 'process', label: 'Process' },
    { id: 'careers', label: 'Careers' },
    { id: 'blog', label: 'Insights' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => setCurrentPage('home')}>
            <div className="w-10 h-10 bg-indigo-600 rounded flex items-center justify-center mr-2">
              <span className="text-white font-bold text-xl">A</span>
            </div>
            <span className={`text-2xl font-bold tracking-tight ${scrolled ? 'text-slate-900' : 'text-slate-900'}`}>
              APEXORA<span className="text-indigo-600">CONSULTING</span>
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex space-x-6 items-center">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => setCurrentPage(link.id)}
                className={`text-sm font-medium transition-colors hover:text-indigo-600 ${
                  currentPage === link.id ? 'text-indigo-600' : 'text-slate-600'
                }`}
              >
                {link.label}
              </button>
            ))}
            <button 
              onClick={() => setCurrentPage('contact')}
              className="bg-indigo-600 text-white px-5 py-2 rounded text-sm font-semibold hover:bg-indigo-700 transition-all"
            >
              Get in Touch
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600">
              {isOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-white border-t border-slate-100 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-2">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => {
                    setCurrentPage(link.id);
                    setIsOpen(false);
                  }}
                  className="block w-full text-left px-3 py-3 text-base font-medium text-slate-600 hover:bg-slate-50 hover:text-indigo-600 rounded-md"
                >
                  {link.label}
                </button>
              ))}
              <button 
                onClick={() => {
                  setCurrentPage('contact');
                  setIsOpen(false);
                }}
                className="w-full mt-4 bg-indigo-600 text-white px-5 py-3 rounded text-center font-semibold"
              >
                Get in Touch
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = ({ setCurrentPage }) => {
  return (
    <footer className="bg-slate-900 text-slate-300 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div>
            <div className="flex items-center mb-6">
              <div className="w-8 h-8 bg-indigo-500 rounded flex items-center justify-center mr-2 text-white font-bold">A</div>
              <span className="text-xl font-bold text-white tracking-tight">APEXORA</span>
            </div>
            <p className="text-slate-400 mb-6 leading-relaxed">
              Strategic Business & Technology Advisory. Delivering clarity, efficiency, and measurable value.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-indigo-400 transition-colors"><Linkedin size={20} /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Twitter size={20} /></a>
              <a href="#" className="hover:text-indigo-400 transition-colors"><Mail size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><button onClick={() => setCurrentPage('about')} className="hover:text-indigo-400 transition-colors">About Us</button></li>
              <li><button onClick={() => setCurrentPage('services')} className="hover:text-indigo-400 transition-colors">Our Services</button></li>
              <li><button onClick={() => setCurrentPage('industries')} className="hover:text-indigo-400 transition-colors">Industries</button></li>
              <li><button onClick={() => setCurrentPage('careers')} className="hover:text-indigo-400 transition-colors">Careers</button></li>
              <li><button onClick={() => setCurrentPage('blog')} className="hover:text-indigo-400 transition-colors">Insights</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin size={18} className="mr-3 text-indigo-400 mt-1 flex-shrink-0" />
                <span>Chennai, India</span>
              </li>
              <li className="flex items-center">
                <Phone size={18} className="mr-3 text-indigo-400 flex-shrink-0" />
                <span>+91 9XXXXXXXXX</span>
              </li>
              <li className="flex items-center">
                <Mail size={18} className="mr-3 text-indigo-400 flex-shrink-0" />
                <span>contact@apexoraconsulting.com</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-6">Stay Connected</h4>
            <p className="text-sm mb-4">Subscribe for the latest strategic insights.</p>
            <form className="flex">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-slate-800 border-none rounded-l px-4 py-2 w-full focus:ring-1 focus:ring-indigo-500 outline-none text-sm"
              />
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-r hover:bg-indigo-700 transition-colors">
                <ArrowRight size={18} />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-sm text-slate-500 mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Apexora Consulting. All rights reserved.
          </p>
          <div className="flex space-x-6 text-sm text-slate-500">
            <button onClick={() => setCurrentPage('privacy')} className="hover:text-slate-300">Privacy Policy</button>
            <button onClick={() => setCurrentPage('contact')} className="hover:text-slate-300">Contact</button>
          </div>
        </div>
        
        <div className="mt-8 pt-4 border-t border-slate-800/50 text-center">
          <p className="text-[12px] uppercase tracking-widest text-slate-500 font-medium">
            Designed & developed by Tarkik
          </p>
        </div>
      </div>
    </footer>
  );
};

// --- Page Content ---

const HomePage = ({ setCurrentPage }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
    {/* Hero Section */}
    <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 bg-slate-50 overflow-hidden">
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-indigo-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-72 h-72 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30 animate-blob animation-delay-2000"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="lg:grid lg:grid-cols-2 lg:gap-12 items-center">
          <div>
            <motion.span 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              className="inline-block px-3 py-1 bg-indigo-50 text-indigo-700 rounded-full text-xs font-bold uppercase tracking-wider mb-6"
            >
              Strategic Business & Technology Advisory
            </motion.span>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-4xl lg:text-6xl font-extrabold text-slate-900 leading-tight mb-6"
            >
              Driving Smarter Business Decisions Through <span className="text-indigo-600">Strategy & Technology</span>
            </motion.h1>
            <motion.p 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-lg text-slate-600 mb-8 leading-relaxed"
            >
              Apexora Consulting helps growing organizations streamline operations, improve digital presence, and make data-driven decisions with confidence.
            </motion.p>
            <motion.div 
              initial={{ y: 20, opacity: 0 }} 
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4"
            >
              <button 
                onClick={() => setCurrentPage('contact')}
                className="bg-indigo-600 text-white px-8 py-4 rounded font-bold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center justify-center"
              >
                Get in Touch <ChevronRight className="ml-2" size={20} />
              </button>
              <button 
                onClick={() => setCurrentPage('services')}
                className="bg-white text-slate-900 border border-slate-200 px-8 py-4 rounded font-bold hover:bg-slate-50 transition-all flex items-center justify-center"
              >
                Our Services
              </button>
            </motion.div>
          </div>
          <div className="hidden lg:block relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="rounded-2xl overflow-hidden shadow-2xl"
            >
              <div className="w-full h-[500px] bg-slate-200 flex items-center justify-center">
                <img 
                  src="https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&q=80&w=1200" 
                  alt="Consulting Meeting" 
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>

    {/* Snapshot / Overview Section */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-indigo-600 font-bold uppercase tracking-widest text-sm mb-4">Who We Are</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6">Partners in Growth & Transformation</h3>
          <p className="text-lg text-slate-600 leading-relaxed">
            Apexora Consulting is a multidisciplinary advisory firm offering strategic, operational, and technology-focused consulting services. With a practical, outcome-driven approach, we partner with organizations to solve complex challenges and unlock sustainable growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { icon: <Target size={32}/>, title: 'Strategy & Advisory', desc: 'Defining clear strategic direction and aligning business goals with execution plans.' },
            { icon: <Cpu size={32}/>, title: 'Digital Transformation', desc: 'Helping businesses adopt modern tools to improve efficiency and customer experience.' },
            { icon: <BarChart3 size={32}/>, title: 'Process Optimization', desc: 'Analyzing workflows to reduce inefficiencies and improve operational performance.' }
          ].map((item, idx) => (
            <div key={idx} className="p-8 rounded-xl border border-slate-100 hover:border-indigo-100 hover:shadow-lg transition-all group text-center md:text-left">
              <div className="text-indigo-600 mb-6 group-hover:scale-110 transition-transform duration-300 inline-block">{item.icon}</div>
              <h4 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h4>
              <p className="text-slate-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Services Overview List */}
    <section className="py-24 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-end mb-12">
           <div>
             <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Our Services</h2>
             <p className="text-slate-600 max-w-xl">Comprehensive solutions for modern business challenges.</p>
           </div>
           <button onClick={() => setCurrentPage('services')} className="hidden md:flex text-indigo-600 font-bold items-center hover:underline">
             View All Services <ArrowRight size={20} className="ml-2"/>
           </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            { title: 'Business Strategy', desc: 'Market analysis, business planning, and growth strategy.' },
            { title: 'Digital Transformation', desc: 'Website advisory, process digitization, and tech roadmaps.' },
            { title: 'Process Optimization', desc: 'Workflow analysis and operational performance improvement.' },
            { title: 'Technology Consulting', desc: 'Guidance on selecting and implementing the right tech solutions.' }
          ].map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-lg shadow-sm text-left hover:shadow-md transition-all border border-slate-100">
              <div className="w-12 h-12 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 mb-6">
                <CheckCircle2 size={24} />
              </div>
              <h4 className="text-lg font-bold text-slate-900 mb-2">{service.title}</h4>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{service.desc}</p>
            </div>
          ))}
        </div>
        <div className="mt-8 text-center md:hidden">
          <button onClick={() => setCurrentPage('services')} className="text-indigo-600 font-bold inline-flex items-center hover:underline">
             View All Services <ArrowRight size={20} className="ml-2"/>
           </button>
        </div>
      </div>
    </section>

    {/* CTA Section */}
    <section className="py-20 bg-indigo-600">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to take the next step?</h2>
        <p className="text-xl text-indigo-100 mb-10 max-w-2xl mx-auto">Talk to our consultants today to start your journey towards clearer strategy and better technology.</p>
        <button 
          onClick={() => setCurrentPage('contact')}
          className="bg-white text-indigo-600 px-10 py-4 rounded-full font-bold hover:bg-slate-100 transition-all text-lg shadow-xl"
        >
          Talk to Our Consultants
        </button>
      </div>
    </section>
  </motion.div>
);

const AboutPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-24">
        <div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-8 leading-tight">Clarity, Efficiency, and <span className="text-indigo-600">Measurable Value.</span></h1>
          <p className="text-lg text-slate-600 mb-6 leading-relaxed">
            Apexora Consulting is a professional services firm focused on delivering results to organizations navigating growth and transformation. We believe that strong strategy combined with the right technology can significantly improve how businesses operate and compete.
          </p>
          <div className="bg-indigo-50 p-6 rounded-xl border-l-4 border-indigo-600">
            <h3 className="font-bold text-indigo-900 mb-2">Our Mission</h3>
            <p className="text-indigo-700">To empower organizations with practical strategies and digital solutions that drive long-term success.</p>
          </div>
        </div>
        <div className="bg-slate-100 rounded-2xl h-[400px] flex items-center justify-center overflow-hidden shadow-inner">
           <img 
              src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1200" 
              alt="Team collaborating" 
              className="w-full h-full object-cover grayscale"
           />
        </div>
      </div>

      <div className="bg-white rounded-2xl p-10 shadow-lg border border-slate-100">
        <h2 className="text-3xl font-bold text-center text-slate-900 mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {[
            { title: 'Integrity', desc: 'Honest, transparent advisory in every interaction.' },
            { title: 'Client-First', desc: 'Your success is the only metric that matters to us.' },
            { title: 'Clarity', desc: 'Simplifying complexity to drive actionable decisions.' },
            { title: 'Improvement', desc: 'Continuous learning and evolution for us and our clients.' }
          ].map((val, i) => (
            <div key={i} className="text-center">
              <div className="w-16 h-1 bg-indigo-600 mx-auto mb-4 rounded-full"></div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{val.title}</h3>
              <p className="text-slate-600">{val.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const ServicesPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center max-w-3xl mx-auto mb-20">
        <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-6">Our Services</h1>
        <p className="text-xl text-slate-600">Practical solutions designed for execution and impact.</p>
      </div>

      <div className="space-y-12">
        {[
          { 
            title: 'Business Strategy & Advisory', 
            icon: <Target size={40}/>,
            desc: 'We assist organizations in defining clear strategic direction, identifying growth opportunities, and aligning business goals with execution plans.',
            points: ['Market analysis', 'Business planning', 'Growth strategy']
          },
          { 
            title: 'Digital Transformation', 
            icon: <Globe size={40}/>,
            desc: 'We help businesses adopt modern digital tools and processes to improve efficiency, customer experience, and scalability.',
            points: ['Website & digital presence advisory', 'Process digitization', 'Technology roadmap planning']
          },
          { 
            title: 'Process Optimization', 
            icon: <Clock size={40}/>,
            desc: 'Our consultants analyze existing workflows and identify opportunities to reduce inefficiencies and improve operational performance.',
            points: ['Workflow analysis', 'Efficiency improvement', 'Operational performance']
          },
          { 
            title: 'Technology Consulting', 
            icon: <Cpu size={40}/>,
            desc: 'We provide guidance on selecting, implementing, and managing technology solutions that support business objectives.',
            points: ['Software selection', 'Implementation support', 'Tech management']
          }
        ].map((service, i) => (
          <div key={i} className="bg-white border border-slate-100 rounded-2xl p-8 md:p-12 shadow-sm hover:shadow-md transition-shadow flex flex-col md:flex-row gap-8 items-start">
            <div className="bg-indigo-50 p-6 rounded-2xl text-indigo-600">
              {service.icon}
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-bold text-slate-900 mb-4">{service.title}</h3>
              <p className="text-slate-600 mb-6">{service.desc}</p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {service.points.map((p, j) => (
                  <div key={j} className="flex items-center text-slate-800 font-medium text-sm bg-slate-50 px-3 py-2 rounded-lg">
                    <CheckCircle2 size={16} className="text-indigo-600 mr-2 flex-shrink-0" />
                    {p}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const IndustriesPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-4xl font-extrabold text-slate-900 mb-6 text-center">Industries & Solutions</h1>
      <p className="text-xl text-slate-600 mb-16 text-center max-w-2xl mx-auto">
        Our industry-agnostic approach allows us to adapt best practices to each client’s unique context.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[
          'Professional Services',
          'Technology & IT',
          'Manufacturing',
          'Education & Training',
          'Startups & SMEs'
        ].map((ind, i) => (
          <div key={i} className="bg-slate-50 p-10 rounded-xl hover:bg-white border border-transparent hover:border-indigo-100 hover:shadow-lg transition-all text-center">
            <Briefcase size={32} className="mx-auto text-indigo-600 mb-4"/>
            <h3 className="text-xl font-bold text-slate-900">{ind}</h3>
          </div>
        ))}
        {/* Placeholder for visual balance */}
        <div className="bg-indigo-600 p-10 rounded-xl text-center text-white flex flex-col justify-center items-center">
          <h3 className="text-xl font-bold mb-2">Your Industry</h3>
          <p className="text-indigo-100 text-sm">We adapt to your context.</p>
        </div>
      </div>
    </div>
  </motion.div>
);

const WhyUsPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24 bg-white">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row gap-16 items-center">
        <div className="lg:w-1/2">
          <h1 className="text-4xl font-extrabold text-slate-900 mb-8">Why Choose <span className="text-indigo-600">Apexora</span>?</h1>
          <div className="space-y-8">
            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">1</div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Practical & Result-Oriented</h3>
                <p className="text-slate-600">We focus on solutions that are realistic, implementable, and aligned with business realities.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">2</div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Experienced Consultants</h3>
                <p className="text-slate-600">Our team brings hands-on experience across strategy, operations, and technology domains.</p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="bg-indigo-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold flex-shrink-0">3</div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 mb-2">Collaborative Approach</h3>
                <p className="text-slate-600">We work closely with internal teams to ensure alignment, transparent communication, and smooth implementation.</p>
              </div>
            </div>
          </div>
        </div>
        <div className="lg:w-1/2 grid grid-cols-2 gap-4">
          <div className="space-y-4">
            <div className="bg-slate-100 h-48 rounded-xl"></div>
            <div className="bg-indigo-50 h-64 rounded-xl"></div>
          </div>
          <div className="space-y-4 pt-8">
            <div className="bg-indigo-600 h-64 rounded-xl shadow-lg"></div>
            <div className="bg-slate-100 h-48 rounded-xl"></div>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const ProcessPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-20">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Our Process</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">A structured approach to delivering excellence.</p>
      </div>

      <div className="relative">
        <div className="hidden lg:block absolute top-1/2 left-0 w-full h-1 bg-indigo-100 -translate-y-1/2 z-0"></div>
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 relative z-10">
          {[
            { step: '01', title: 'Discovery', desc: 'Understanding business objectives, challenges, and current state.' },
            { step: '02', title: 'Analysis', desc: 'Identifying gaps, opportunities, and improvement areas.' },
            { step: '03', title: 'Strategy', desc: 'Designing tailored solutions and actionable plans.' },
            { step: '04', title: 'Execution', desc: 'Assisting with implementation and change management support.' }
          ].map((item, i) => (
            <div key={i} className="bg-white p-8 rounded-xl border border-slate-100 shadow-sm text-center">
              <span className="text-5xl font-black text-indigo-50 mb-4 block leading-none">{item.step}</span>
              <h3 className="text-xl font-bold text-slate-900 mb-4">{item.title}</h3>
              <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </motion.div>
);

const CareersPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="mb-20 text-center">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Join Our Team</h1>
        <p className="text-xl text-slate-600 max-w-2xl mx-auto">We are always looking for motivated individuals who are passionate about consulting, problem-solving, and continuous learning.</p>
      </div>

      <div className="max-w-4xl mx-auto bg-indigo-600 text-white rounded-2xl shadow-xl overflow-hidden">
        <div className="p-12 text-center">
          <h2 className="text-3xl font-bold mb-6">We are open to:</h2>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {['Consultants', 'Analysts', 'Interns'].map((role, i) => (
              <span key={i} className="bg-white/10 px-6 py-2 rounded-full text-lg font-medium backdrop-blur-sm border border-white/20">
                {role}
              </span>
            ))}
          </div>
          <div className="bg-white/10 p-8 rounded-xl inline-block max-w-xl">
             <p className="text-indigo-100 text-lg mb-2">Send your resume to:</p>
             <a href="mailto:careers@apexoraconsulting.com" className="text-2xl font-bold text-white hover:underline">
               careers@apexoraconsulting.com
             </a>
          </div>
        </div>
      </div>
    </div>
  </motion.div>
);

const BlogPage = () => (
  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-extrabold text-slate-900 mb-4">Latest Insights</h1>
        <p className="text-xl text-slate-600">Perspectives on business, technology, and growth.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
        {[
          { 
            cat: 'Digital', 
            title: 'Navigating Digital Transformation for SMEs', 
            excerpt: 'How small and medium enterprises can leverage technology to compete with giants.'
          },
          { 
            cat: 'Strategy', 
            title: 'Why Strategy Execution Matters More Than Planning', 
            excerpt: 'A great plan is worthless without the operational discipline to see it through.'
          },
          { 
            cat: 'Operations', 
            title: 'Building Scalable Processes for Growing Businesses', 
            excerpt: 'The fundamental workflows you need to establish before scaling up.'
          }
        ].map((post, i) => (
          <div key={i} className="flex flex-col group cursor-pointer">
            <div className="bg-slate-200 h-64 rounded-xl mb-6 overflow-hidden">
               <div className="w-full h-full bg-slate-300 group-hover:scale-105 transition-transform duration-500"></div>
            </div>
            <span className="text-indigo-600 font-bold text-xs uppercase tracking-widest mb-2">{post.cat}</span>
            <h3 className="text-xl font-bold text-slate-900 mb-4 group-hover:text-indigo-600 transition-colors">{post.title}</h3>
            <p className="text-slate-600 text-sm mb-4 flex-grow leading-relaxed">{post.excerpt}</p>
          </div>
        ))}
      </div>
    </div>
  </motion.div>
);

const ContactPage = () => {
  const [submitted, setSubmitted] = useState(false);

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="pt-32 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <div>
            <h1 className="text-4xl font-extrabold text-slate-900 mb-6">Let's Talk</h1>
            <p className="text-xl text-slate-600 mb-12">Have a question or want to explore how we can help your business? Reach out to us.</p>
            
            <div className="space-y-8">
              <div className="flex items-start">
                <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600 mr-4"><MapPin size={24}/></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Office Location</h4>
                  <p className="text-slate-600">Chennai, India</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600 mr-4"><Mail size={24}/></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Email</h4>
                  <p className="text-slate-600">contact@apexoraconsulting.com</p>
                </div>
              </div>
              <div className="flex items-start">
                <div className="bg-indigo-50 p-3 rounded-lg text-indigo-600 mr-4"><Phone size={24}/></div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1">Phone</h4>
                  <p className="text-slate-600">+91 9XXXXXXXXX</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white p-10 rounded-2xl shadow-xl border border-slate-50">
            {submitted ? (
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                  <CheckCircle2 size={32} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">Message Sent</h3>
                <p className="text-slate-600">Thank you for reaching out. We will get back to you shortly.</p>
                <button onClick={() => setSubmitted(false)} className="mt-8 text-indigo-600 font-bold">Send another message</button>
              </div>
            ) : (
              <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true); }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Name</label>
                    <input type="text" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Your Name" />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 mb-2">Email</label>
                    <input type="email" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="email@company.com" />
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Company</label>
                  <input type="text" className="w-full px-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="Company Name" />
                </div>
                <div className="mb-8">
                  <label className="block text-sm font-bold text-slate-700 mb-2">Message</label>
                  <textarea rows="4" required className="w-full px-4 py-3 bg-slate-50 border-none rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none" placeholder="How can we help?"></textarea>
                </div>
                <button type="submit" className="w-full bg-indigo-600 text-white py-4 rounded-lg font-bold hover:bg-indigo-700 transition-colors shadow-lg shadow-indigo-100">
                  Submit
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
};

const PrivacyPolicy = () => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="pt-32 pb-24">
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold mb-8">Privacy Policy</h1>
      <div className="prose prose-slate max-w-none text-slate-600 space-y-6">
        <p>Apexora Consulting respects your privacy. Any information submitted through this website will be used solely for communication purposes and will not be shared with third parties.</p>
      </div>
    </div>
  </motion.div>
);

// --- Main Application ---

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');

  // Smooth scroll to top on page change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPage]);

  const renderPage = () => {
    switch(currentPage) {
      case 'home': return <HomePage setCurrentPage={setCurrentPage} />;
      case 'about': return <AboutPage />;
      case 'services': return <ServicesPage />;
      case 'industries': return <IndustriesPage />;
      case 'why-us': return <WhyUsPage />;
      case 'process': return <ProcessPage />;
      case 'careers': return <CareersPage />;
      case 'blog': return <BlogPage />;
      case 'contact': return <ContactPage />;
      case 'privacy': return <PrivacyPolicy />;
      default: return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
      <Navbar currentPage={currentPage} setCurrentPage={setCurrentPage} />
      
      <main>
        {renderPage()}
      </main>

      <Footer setCurrentPage={setCurrentPage} />
      
      {/* Visual background patterns */}
      <div className="fixed inset-0 pointer-events-none z-[-1] opacity-20 overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:32px_32px]"></div>
      </div>
    </div>
  );
}