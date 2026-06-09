import { Link, useLocation } from "wouter";

const Footer = () => {
  const [location] = useLocation();

  // Function to handle logo click - navigate to home and scroll to top
  const handleLogoClick = (e: React.MouseEvent) => {
    if (location === "/home") {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <footer className="bg-black text-white">
      {/* Top curved edge */}
      <div className="h-20 bg-white relative">
        <div className="absolute bottom-0 left-0 w-full h-20 bg-black rounded-tl-[50%] rounded-tr-[50%]"></div>
      </div>
      
      <div className="container mx-auto px-4 pt-16 pb-10">
        {/* Footer logo and info */}
        <div className="flex flex-col md:flex-row justify-between mb-20">
          <div className="mb-10 md:mb-0 md:w-1/3">
            <Link href="/home" className="inline-flex items-center mb-8" onClick={handleLogoClick}>
              <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center mr-3">
                <img src="/media/logo.png" alt="Vikalpa Enterprise Logo" className="w-8 h-8 object-contain" />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-2xl font-bold text-white">VIKALPA ENTERPRISE</span>
              </div>
            </Link>
            
            <p className="text-gray-400 mb-8 text-sm leading-relaxed max-w-full md:max-w-md md:mb-6 break-words whitespace-normal">
              Premium label manufacturing for brands <br /> that value quality
              and craftsmanship. <br />
              We craft timeless, elegant labels that enhance your product's perceived value.
            </p>
            
            {/* Social Media Icons - Temporarily Commented Out
            <div className="flex space-x-5">
              <a href="#" className="w-10 h-10 rounded-full bg-[#1c1c1c] flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-1.667c0-.955.192-1.333 1.115-1.333h2.885v-5h-3.808c-3.596 0-5.192 1.583-5.192 4.615v3.385z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1c1c1c] flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1c1c1c] flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-[#1c1c1c] flex items-center justify-center text-gray-400 hover:bg-white hover:text-black transition-all duration-300">
                <svg xmlns="http://www.w3.org/2000/svg" className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>
            </div>
            */}
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:w-2/3">
          <div>
              <h5 className="text-xs uppercase tracking-[2px] text-white font-medium mb-8">Services</h5>
              <ul className="space-y-4">
                <li><Link href="/woven-labels" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Woven Labels</Link></li>
                <li><Link href="/printing-labels" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Printing Labels</Link></li>
                {/* <li><Link href="/contact" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Custom Design</Link></li> */}
                {/* <li><Link href="/contact" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Consultation</Link></li> */}
            </ul>
          </div>
          
          <div>
              <h5 className="text-xs uppercase tracking-[2px] text-white font-medium mb-8">Quick Links</h5>
              <ul className="space-y-4">
                <li><Link href="/home" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block" onClick={location === "/home" ? (e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); } : undefined}>Home</Link></li>
                <li><Link href="/about" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">About Us</Link></li>
                <li><Link href="/contact" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Contact</Link></li>
                {/* <li><Link href="/about" className="text-gray-400 text-sm hover:text-white transition-all duration-300 block">Terms & Conditions</Link></li> */}
            </ul>
          </div>
          
          <div>
              <h5 className="text-xs uppercase tracking-[2px] text-white font-medium mb-8">Contact Info</h5>
              <ul className="space-y-4">
                <li className="flex text-gray-400 text-sm">
                  <span className="text-white mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </span>
                  <span>13, Gautam Vihar Society,<br />Ground Floor, Opposite Kirtisagar Flats,<br />Usmanpura, Ahmedabad – 380013, Gujarat, India</span>
                </li>
                <li className="flex text-gray-400 text-sm">
                  <span className="text-white mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </span>
                  <span>+91 98989 59159</span>
                </li>
                <li className="flex text-gray-400 text-sm">
                  <span className="text-white mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
                  <span>vikalpa_inc@yahoo.co.in</span>
                  
                </li>
                <li className="flex text-gray-400 text-sm">
                  <span className="text-white mr-3">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </span>
          
                  <span>Ketanshah@vikalpaenterprise.in</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
        
        {/* Newsletter section */}
        <div className="border-t border-gray-800 pt-10 pb-5">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h5 className="text-xs uppercase tracking-[2px] text-white font-medium mb-3">Subscribe to Newsletter</h5>
              <p className="text-gray-400 text-sm">Stay updated with our latest products and offers</p>
            </div>
            
            <div className="w-full md:w-auto">
              <form className="flex">
                <input 
                type="email"
                  placeholder="Your email address" 
                  className="bg-[#1c1c1c] border-none px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-white transition-all flex-grow md:w-64 rounded-l-sm"
                required
              />
                <button 
                type="submit" 
                  className="bg-white hover:bg-gray-200 text-black font-medium px-5 py-3 rounded-r-sm transition-all uppercase text-xs tracking-wider"
                >
                  Subscribe
                </button>
            </form>
            </div>
          </div>
        </div>
        
        {/* Copyright */}
        <div className="border-t border-gray-800 mt-5 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} Vikalpa Enterprise. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
