import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { useEffect, useRef, useState } from "react";
import './heroSection.css'; // Import animations CSS

export default function HeroSection() {
  const [backgroundPosition, setBackgroundPosition] = useState({ x: 0, y: 0 });
  const heroImages = [
    "/media/imghero1.png",
    "/media/imghero2.png",
    "/media/imghero3.jpg",
    "/media/imghero4.jpg",
    "/media/imghero5.jpg",
  ];
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [nextImageIndex, setNextImageIndex] = useState(1);
  const [animationState, setAnimationState] = useState('idle'); // 'idle', 'transitioning'
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const displayDuration = 4000; // ms
  
  // Dynamic background effect when moving the mouse
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const x = (e.clientX / window.innerWidth) * 15;
      const y = (e.clientY / window.innerHeight) * 15;
      setBackgroundPosition({ x, y });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
    };
  }, []);

  // Image rotation effect
  useEffect(() => {
    function rotateImages() {
      setAnimationState('transitioning');
      
      // After animation completes, update currentImage and reset
      const timer = setTimeout(() => {
        setCurrentImageIndex(nextImageIndex);
        setNextImageIndex((nextImageIndex + 1) % heroImages.length);
        setAnimationState('idle');
      }, 1200); // match duration with CSS
      
      return timer;
    }
    
    // Set up the interval
    intervalRef.current = setInterval(() => {
      rotateImages();
    }, displayDuration);
    
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [nextImageIndex, heroImages.length]);

  // Smooth scroll handler
  const handleScrollToProcess = (e: React.MouseEvent) => {
    e.preventDefault();
    const section = document.getElementById("process");
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <SectionFadeIn>
      <section id="hero" className="relative text-white min-h-screen bg-black flex items-center">
        {/* Background images with cross-fade */}
        <div className="absolute inset-[-10px] z-0 h-[calc(100%+20px)] w-[calc(100%+20px)] blur-[3px] bg-black">
          {/* Current image */}
          <div 
            className={`absolute inset-0 bg-cover bg-center ${animationState === 'transitioning' ? 'hero-image-transition-out' : 'hero-image-idle'}`}
            style={{
              backgroundImage: `url(${heroImages[currentImageIndex]})`,
              zIndex: 10,
              transform: `translate(${-backgroundPosition.x}px, ${-backgroundPosition.y}px) scale(1.15)`,
              opacity: animationState === 'idle' ? 1 : undefined,
            }}
          >
            <div className="absolute inset-0 bg-black opacity-70"></div>
          </div>
          
          {/* Next image */}
          <div
            className={`absolute inset-0 bg-cover bg-center ${animationState === 'transitioning' ? 'hero-image-transition-in' : ''}`}
            style={{ 
              backgroundImage: `url(${heroImages[nextImageIndex]})`,
              zIndex: 20,
              transform: `translate(${-backgroundPosition.x}px, ${-backgroundPosition.y}px) scale(1.15)`,
              opacity: animationState === 'idle' ? 0 : undefined,
            }}
          >
            <div className="absolute inset-0 bg-black opacity-70"></div>
          </div>
        </div>
        
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 lg:py-32">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-16">
            <div className="w-full lg:w-1/2 text-center lg:text-left">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                Premium Labels for<br className="hidden sm:block" /> Exceptional Brands
              </h1>
              <p className="text-lg sm:text-xl mb-8 text-neutral-300 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                Vikalpa Enterprise specializes in creating high-quality woven and printed labels that enhance your brand identity and leave a lasting impression.
              </p>
              <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                <Button 
                  className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg min-w-[180px]"
                  onClick={handleScrollToProcess}
                >
                  Explore Our Process
                </Button>
                <Button 
                  className="bg-transparent text-white border border-white hover:bg-white hover:text-black font-medium py-3 px-6 rounded-md transition duration-300 min-w-[180px]"
                  variant="outline"
                  asChild
                >
                  <Link href="/get-in-touch?product=General%20Inquiry">
                    Get in Touch
                  </Link>
                </Button>
              </div>
            </div>
            <div className="w-full lg:w-1/2 max-w-2xl lg:max-w-none">
              <div className="bg-white/10 backdrop-blur-sm p-4 rounded-lg shadow-2xl border-2 border-gray-300 relative overflow-hidden mx-auto lg:ml-auto aspect-[4/3] w-full max-w-[500px]">
                {/* Current image */}
                <div
                  className={`absolute inset-0 rounded-lg ${animationState === 'transitioning' ? 'hero-image-transition-out' : 'hero-image-idle'}`}
                  style={{ 
                    zIndex: 10,
                    opacity: animationState === 'idle' ? 1 : undefined,
                  }}
                >
                  <img
                    src={heroImages[currentImageIndex]}
                    alt="Premium fabric labels"
                    className="rounded-lg w-full h-full object-cover"
                  />
                </div>
                
                {/* Next image */}
                <div
                  className={`absolute inset-0 rounded-lg ${animationState === 'transitioning' ? 'hero-image-transition-in' : ''}`}
                  style={{ 
                    zIndex: 20,
                    opacity: animationState === 'idle' ? 0 : undefined,
                  }}
                >
                  <img
                    src={heroImages[nextImageIndex]}
                    alt="Premium fabric labels" 
                    className="rounded-lg w-full h-full object-cover"
                  />
                </div>
                
                {/* For layout, add a spacer */}
                <div className="invisible">
                  <img src={heroImages[0]} alt="spacer" className="rounded-lg w-full h-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
