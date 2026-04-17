import React from "react";
import { Link } from "react-router-dom";

export const Footer = () => (
  <footer className="py-24 px-8 md:px-12 lg:px-24 max-w-7xl mx-auto border-t border-outline-variant/10">
    <div className="flex flex-col md:flex-row justify-between items-start gap-12">
      <div className="space-y-4">
        <Link to="/" className="font-serif italic font-bold text-primary text-2xl tracking-tight block">The Editorial Academy</Link>
        <p className="text-on-surface-variant text-sm max-w-xs">
          Curating the next generation of digital masters through rigorous study and mentorship.
        </p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Academy</h4>
          <ul className="space-y-2 text-sm text-on-surface-variant">
            <li><Link to="/#tracks" className="hover:text-secondary transition-colors">Tracks</Link></li>
            <li><Link to="/curriculum/uiux" className="hover:text-secondary transition-colors">Curriculum</Link></li>
            <li><Link to="/#mentors" className="hover:text-secondary transition-colors">Mentors</Link></li>
          </ul>
        </div>
        <div className="space-y-4">
          <h4 className="text-xs font-bold uppercase tracking-widest text-primary">Community</h4>
          <ul className="space-y-2 text-sm text-on-surface-variant">
            <li><Link to="/#community" className="hover:text-secondary transition-colors">Events</Link></li>
            <li><Link to="/#library" className="hover:text-secondary transition-colors">Library</Link></li>
          </ul>
        </div>
      </div>
    </div>
    <div className="mt-24 pt-8 border-t border-outline-variant/10 flex flex-col md:flex-row justify-between gap-4 text-xs text-on-surface-variant/60">
      <p>© 2026 The Editorial Academy. All rights reserved.</p>
      <div className="flex gap-6">
        <a href="#" className="hover:text-secondary transition-colors">Privacy Policy</a>
        <a href="#" className="hover:text-secondary transition-colors">Terms of Service</a>
      </div>
    </div>
  </footer>
);
