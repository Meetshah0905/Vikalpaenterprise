import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [location] = useLocation();

  // Initialize as scrolled on component mount to ensure visibility
  useEffect(() => {
    setScrolled(window.scrollY > 50);
    
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when location changes
  useEffect(() => {
      setMobileMenuOpen(false);
  }, [location]);

  // Function to handle logo click - navigate to home and scroll to top
  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === "/home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-8 backdrop-blur-sm",
      scrolled 
        ? "py-3 bg-white/95 shadow-md" 
        : "py-5 bg-black/80"
    )}>
      <nav className="container mx-auto flex items-center justify-between">
        <div className="flex items-center">
          <Link href="/home" className="flex items-center" onClick={handleLogoClick}>
            {/* Logo */}
            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-3">
              <img src="/media/logo.png" alt="Vikalpa Enterprise Logo" className="w-8 h-8 object-contain" />
            </div>
            <div className="flex flex-col">
              <span className={`font-display text-xl md:text-2xl font-bold ${scrolled ? 'text-[#121212]' : 'text-white'}`}>
                VIKALPA ENTERPRISE
              </span>
            </div>
          </Link>
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex items-center">
          <div className="flex items-center space-x-10">
            <Link href="/home" className={`uppercase text-xs tracking-widest font-medium transition-colors duration-300 hover:text-gray-400 relative ${scrolled ? 'text-[#121212]' : 'text-white nav-link'}`} onClick={location === "/home" ? (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } : undefined}>
              Home
              {scrolled && <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-black opacity-0 hover:w-full hover:opacity-100 transition-all duration-300"></span>}
            </Link>
            <Link href="/about" className={`uppercase text-xs tracking-widest font-medium transition-colors duration-300 hover:text-gray-400 relative ${scrolled ? 'text-[#121212]' : 'text-white nav-link'}`}>
              About
              {scrolled && <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-black opacity-0 hover:w-full hover:opacity-100 transition-all duration-300"></span>}
            </Link>
            <Link href="/woven-labels" className={`uppercase text-xs tracking-widest font-medium transition-colors duration-300 hover:text-gray-400 relative ${scrolled ? 'text-[#121212]' : 'text-white nav-link'}`}>
              Woven Labels
              {scrolled && <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-black opacity-0 hover:w-full hover:opacity-100 transition-all duration-300"></span>}
            </Link>
            <Link href="/printing-labels" className={`uppercase text-xs tracking-widest font-medium transition-colors duration-300 hover:text-gray-400 relative ${scrolled ? 'text-[#121212]' : 'text-white nav-link'}`}>
              Printing Labels
              {scrolled && <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-black opacity-0 hover:w-full hover:opacity-100 transition-all duration-300"></span>}
            </Link>
            <Link href="/contact" className={`uppercase text-xs tracking-widest font-medium transition-colors duration-300 hover:text-gray-400 relative ${scrolled ? 'text-[#121212]' : 'text-white nav-link'}`}>
              Contact
              {scrolled && <span className="absolute bottom-[-2px] left-0 w-0 h-[2px] bg-black opacity-0 hover:w-full hover:opacity-100 transition-all duration-300"></span>}
            </Link>
          </div>
          
          {/* Contact Button */}
          <Link href="/get-in-touch?product=General%20Inquiry" className="ml-10">
            <button className={`${scrolled ? 'bg-black hover:bg-gray-800' : 'bg-white hover:bg-gray-200 text-black'} text-xs uppercase font-medium tracking-widest px-5 py-2.5 transition-colors duration-300 rounded-sm ${scrolled ? 'text-white' : ''}`}>
              GET A QUOTE
            </button>
          </Link>
        </div>
        
        {/* Mobile Menu Button */}
        <div className="md:hidden">
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`focus:outline-none transition-colors ${scrolled ? 'text-[#121212]' : 'text-white'}`}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            )}
          </button>
        </div>
      </nav>
      
      {/* Mobile Menu */}
      <div className={cn(
        "md:hidden bg-white/95 backdrop-blur-sm border-t border-gray-100 transition-all duration-500 overflow-hidden shadow-lg",
        mobileMenuOpen ? "max-h-[300px] py-4 px-4" : "max-h-0 py-0 px-4"
      )}>
        <div className="flex flex-col space-y-4">
          <Link href="/home" className="text-[#121212] hover:text-gray-600 uppercase text-xs tracking-widest font-medium py-2 transition-colors" onClick={location === "/home" ? (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } : undefined}>Home</Link>
          <Link href="/about" className="text-[#121212] hover:text-gray-600 uppercase text-xs tracking-widest font-medium py-2 transition-colors">About</Link>
          <Link href="/woven-labels" className="text-[#121212] hover:text-gray-600 uppercase text-xs tracking-widest font-medium py-2 transition-colors">Woven Labels</Link>
          <Link href="/printing-labels" className="text-[#121212] hover:text-gray-600 uppercase text-xs tracking-widest font-medium py-2 transition-colors">Printing Labels</Link>
          <Link href="/contact" className="text-[#121212] hover:text-gray-600 uppercase text-xs tracking-widest font-medium py-2 transition-colors">Contact</Link>
          
          <Link href="/get-in-touch?product=General%20Inquiry" className="pt-4">
            <button className="w-full bg-black text-white text-xs uppercase font-medium tracking-widest px-5 py-3 hover:bg-gray-800 transition-colors duration-300 rounded-sm">
              GET A QUOTE
            </button>
          </Link>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
