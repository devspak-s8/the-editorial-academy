import React from "react";
import { Link, useLocation } from "react-router-dom";
import { Bell, History } from "lucide-react";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const { pathname } = useLocation();

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isHome = pathname === "/";

  return (
    <nav 
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl shadow-md h-16" 
          : "bg-white/80 backdrop-blur-xl shadow-sm h-20"
      }`}
    >
      <div className="flex justify-between items-center px-8 md:px-12 lg:px-24 h-full max-w-7xl mx-auto">
        <div className="flex items-center gap-12">
          <Link 
            to="/" 
            className={`font-serif italic font-bold text-primary tracking-tight transition-all duration-300 ${
              isScrolled ? "text-xl lg:text-2xl" : "text-2xl lg:text-3xl"
            }`}
          >
            The Editorial Academy
          </Link>
          <div className="hidden md:flex items-center gap-8">
            <Link to="/tracks" className="text-on-surface-variant hover:text-secondary text-sm font-medium">Tracks</Link>
            <Link to="/curriculum/uiux" className="text-on-surface-variant hover:text-secondary text-sm font-medium">Curriculum</Link>
            <Link to="/#mentors" className="text-on-surface-variant hover:text-secondary text-sm font-medium">Mentors</Link>
          </div>
        </div>
        <div className="flex items-center gap-6">
          <button className="text-on-surface-variant hover:text-secondary transition-transform hover:scale-110 active:scale-90">
            <Bell size={isScrolled ? 18 : 20} />
          </button>
          <button className="text-on-surface-variant hover:text-secondary transition-transform hover:scale-110 active:scale-90">
            <History size={isScrolled ? 18 : 20} />
          </button>
        </div>
      </div>
    </nav>
  );
};
