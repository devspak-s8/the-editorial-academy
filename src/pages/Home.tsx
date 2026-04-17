import React from "react";
import { motion } from "motion/react";
import { Link } from "react-router-dom";
import { ArrowRight, Palette, Code, Database, Sparkles, Quote, Globe, Award, BarChart3 } from "lucide-react";
import { TRACKS } from "../constants";

const Hero = () => (
  <section className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center pt-32 pb-24 px-8 md:px-12 lg:px-24 max-w-7xl mx-auto overflow-hidden">
    <motion.div 
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      viewport={{ once: true }}
      className="lg:col-span-7 space-y-10"
    >
      <div className="space-y-6">
        <h1 className="text-5xl md:text-6xl lg:text-7xl leading-[1.1] tracking-tight text-primary">
          Master the Craft.<br />
          <span className="font-editorial-italic">Shape the Digital Frontier.</span>
        </h1>
        <p className="font-sans text-lg text-on-surface-variant max-w-2xl leading-relaxed">
          An elite curriculum designed for those who refuse to settle for ordinary. Elevate your skills from foundational theory to masterful execution in a community of relentless innovators.
        </p>
      </div>
      <div className="flex flex-col sm:flex-row gap-4">
        <Link 
          to="/tracks" 
          className="bg-primary text-white px-8 py-4 rounded-md font-medium text-center hover:scale-[1.02] transition-transform duration-200 shadow-sm"
        >
          Explore Tracks
        </Link>
        <Link 
          to="/curriculum/uiux" 
          className="border border-outline-variant/30 text-secondary bg-white px-8 py-4 rounded-md font-medium text-center hover:bg-surface-dim transition-colors duration-200"
        >
          View Curriculum
        </Link>
      </div>
    </motion.div>
    <motion.div 
      initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
      whileInView={{ opacity: 1, scale: 1, rotate: 2 }}
      transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
      viewport={{ once: true }}
      className="lg:col-span-5 relative"
    >
      <div className="aspect-[4/5] rounded-xl overflow-hidden bg-surface-dim relative shadow-[0_20px_40px_rgba(26,27,32,0.1)] transition-transform duration-500 hover:rotate-0 group">
        <img 
          src="https://picsum.photos/seed/editorial/800/1000" 
          alt="Students collaborating" 
          className="w-full h-full object-cover mix-blend-multiply opacity-95 group-hover:scale-105 transition-transform duration-700"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-primary/40 via-transparent to-transparent"></div>
      </div>
    </motion.div>
  </section>
);

const Disciplines = () => (
  <section className="space-y-16 py-24 px-8 md:px-12 lg:px-24 max-w-7xl mx-auto" id="tracks">
    <div className="flex flex-col md:flex-row justify-between items-end gap-6 mb-16 px-4">
      <div className="max-w-2xl">
        <h2 className="text-4xl text-primary mb-4 tracking-tight">Academic Departments</h2>
        <p className="text-on-surface-variant text-lg">Curated paths for specialized mastery. Choose your domain of impact.</p>
      </div>
      <Link to="/tracks" className="text-secondary font-bold flex items-center gap-2 group whitespace-nowrap">
        View all tracks <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
      </Link>
    </div>

    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
      {/* Featured UI/UX */}
      <motion.div 
        whileHover={{ y: -8 }}
        className="group bg-white p-10 rounded-2xl transition-all duration-500 border border-outline-variant/15 flex flex-col justify-between shadow-sm hover:shadow-xl sm:col-span-2 lg:col-span-1"
      >
        <div className="space-y-6">
          <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors">
            <Palette size={28} />
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl text-primary font-bold">UI/UX Design</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              Engineering intuitive, emotionally resonant digital experiences rooted in psychological principles.
            </p>
          </div>
        </div>
        <Link to="/curriculum/uiux" className="mt-12 text-secondary font-bold inline-flex items-center gap-2 group/link">
          Explore Track <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Engineering Card */}
      <motion.div 
        whileHover={{ y: -8 }}
        className="group bg-primary text-white p-10 rounded-2xl transition-all duration-500 flex flex-col justify-between shadow-sm hover:shadow-xl"
      >
        <div className="space-y-6">
          <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center text-secondary">
            <Code size={28} />
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl font-bold">Engineering</h3>
            <p className="text-white/60 leading-relaxed text-sm">
              From pixel-perfect frontends to distributed backend architectures. Build the machines of tomorrow.
            </p>
          </div>
        </div>
        <Link to="/curriculum/frontend" className="mt-12 text-secondary font-bold inline-flex items-center gap-2 group/link">
          View Engineering Tracks <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </motion.div>

      {/* Data Card */}
      <motion.div 
        whileHover={{ y: -8 }}
        className="group bg-surface-dim p-10 rounded-2xl transition-all duration-500 border border-outline-variant/15 flex flex-col justify-between shadow-sm hover:shadow-xl"
      >
        <div className="space-y-6">
          <div className="w-14 h-14 bg-primary/5 rounded-2xl flex items-center justify-center text-primary">
            <BarChart3 size={28} />
          </div>
          <div className="space-y-4">
            <h3 className="text-3xl text-primary font-bold">Data Science</h3>
            <p className="text-on-surface-variant leading-relaxed text-sm">
              Uncover insights using statistical modeling and advanced machine learning protocols.
            </p>
          </div>
        </div>
        <Link to="/curriculum/datascience" className="mt-12 text-secondary font-bold inline-flex items-center gap-2 group/link">
          Explore Data <ArrowRight size={18} className="group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </motion.div>
    </div>
  </section>
);

const Mentors = () => (
  <section className="bg-primary text-white py-32 px-8 md:px-12 lg:px-24" id="mentors">
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
        <div className="space-y-8">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">The Faculty</span>
          <h2 className="text-5xl md:text-6xl font-serif italic leading-tight">Guided by the World's Finest.</h2>
          <p className="text-white/70 text-lg leading-relaxed max-w-xl">
            Our mentors are not just teachers; they are industry veterans who have shaped products at companies like Airbnb, Stripe, and Apple. You gain more than just knowledge—you gain a perspective.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div className="space-y-2">
              <h4 className="text-3xl font-bold">1:1</h4>
              <p className="text-sm text-white/50">Direct Mentorship</p>
            </div>
            <div className="space-y-2">
              <h4 className="text-3xl font-bold">15+</h4>
              <p className="text-sm text-white/50">Industry Partners</p>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-6">
          {[
            { name: "Sarah Jenkins", role: "Design, Apple", img: "https://picsum.photos/seed/sarah/400/500" },
            { name: "Marcus Thorne", role: "Eng, Stripe", img: "https://picsum.photos/seed/marcus/400/500" },
            { name: "Elena Rossi", role: "Brand, Nike", img: "https://picsum.photos/seed/elena/400/500" },
            { name: "David Chen", role: "Backend, Netflix", img: "https://picsum.photos/seed/david/400/500" }
          ].map((mentor, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="space-y-4 group"
            >
              <div className="aspect-[3/4] rounded-lg overflow-hidden relative">
                <img 
                  src={mentor.img} 
                  alt={mentor.name} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-primary/20 group-hover:bg-transparent transition-colors"></div>
              </div>
              <div>
                <h4 className="font-bold text-lg">{mentor.name}</h4>
                <p className="text-xs text-white/40 uppercase tracking-widest">{mentor.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

const Testimonials = () => (
  <section className="py-32 px-8 md:px-12 lg:px-24 max-w-7xl mx-auto">
    <div className="text-center space-y-4 mb-20">
      <h2 className="text-4xl text-primary font-bold">Alumni Success</h2>
      <p className="text-on-surface-variant">Real stories from our global student community.</p>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
      {[
        { 
          quote: "The Editorial Academy didn't just teach me code; it taught me how to think like a product owner. My portfolio went from 'junior' to 'senior' in months.",
          author: "James Wilson",
          role: "UX Engineer at Vercel"
        },
        { 
          quote: "The focus on aesthetics and rigor is unique. Every lesson felt like a masterclass in clean architecture and premium design.",
          author: "Soji Balogun",
          role: "Product Designer at Paystack"
        },
        { 
          quote: "I found my tribe here. The community is high-signal, high-output. I landed my dream role via a mentor recommendation.",
          author: "Maya Patel",
          role: "Frontend Lead at Shopify"
        }
      ].map((t, i) => (
        <div key={i} className="space-y-6 relative p-8 bg-surface-dim rounded-2xl transition-transform hover:-rotate-1">
          <Quote className="text-secondary opacity-10 absolute -top-4 -left-4" size={64} />
          <p className="text-on-surface-variant italic leading-relaxed">"{t.quote}"</p>
          <div className="pt-4 border-t border-outline-variant/20">
            <p className="font-bold text-primary">{t.author}</p>
            <p className="text-xs text-on-surface-variant/60">{t.role}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

const CTA = () => (
  <section className="px-8 md:px-12 lg:px-24 pb-32">
    <div className="max-w-7xl mx-auto bg-surface-dim rounded-[2rem] p-12 md:p-24 text-center space-y-12 relative overflow-hidden">
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-secondary/5 rounded-full blur-3xl"></div>
      <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-primary/5 rounded-full blur-3xl"></div>
      
      <div className="relative z-10 space-y-6 max-w-2xl mx-auto">
        <h2 className="text-5xl md:text-6xl text-primary leading-tight">Ready to begin your <span className="font-editorial-italic">scholarly journey?</span></h2>
        <p className="text-on-surface-variant text-lg">Applications for the Summer 2026 cohort are now open. Secure your place.</p>
      </div>
      
      <div className="flex flex-col sm:flex-row justify-center gap-6 relative z-10">
        <button className="bg-primary text-white px-10 py-5 rounded-full font-bold hover:scale-105 transition-transform shadow-xl">
          Apply to Academy
        </button>
        <button className="bg-white text-primary border border-outline-variant/30 px-10 py-5 rounded-full font-bold hover:bg-surface-dim transition-colors">
          Download Prospectus
        </button>
      </div>
      
      <div className="pt-12 flex flex-wrap justify-center gap-8 opacity-40">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Globe size={14} /> Global Alumni</div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Award size={14} /> ISO Certified</div>
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest"><Sparkles size={14} /> Merit Scholarships</div>
      </div>
    </div>
  </section>
);

export const Home = () => {
  return (
    <div className="min-h-screen">
      <Hero />
      <Disciplines />
      <Mentors />
      <Testimonials />
      <CTA />
    </div>
  );
};
