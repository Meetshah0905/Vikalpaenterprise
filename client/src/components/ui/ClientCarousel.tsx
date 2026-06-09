import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface ClientLogoProps {
  id: number;
  name: string;
}

interface ClientCarouselProps {
  clients: ClientLogoProps[];
}

export default function ClientCarousel({ clients }: ClientCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(1); // 1 for right, -1 for left
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  
  // Calculate the indices of visible clients
  const visibleIndices = [0, 1, 2, 3].map(offset => 
    (currentIndex + offset) % clients.length
  );
  
  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0
    }),
    center: {
      x: 0,
      opacity: 1
    },
    exit: (direction: number) => ({
      x: direction > 0 ? -100 : 100,
      opacity: 0
    })
  };
  
  // Handle automatic sliding
  useEffect(() => {
    const startAutoplay = () => {
      autoPlayRef.current = setInterval(() => {
        goToNext();
      }, 3000);
    };
    
    startAutoplay();
    
    return () => {
      if (autoPlayRef.current) {
        clearInterval(autoPlayRef.current);
      }
    };
  }, [currentIndex]);
  
  const goToNext = () => {
    setDirection(1);
    setCurrentIndex((prevIndex) => (prevIndex + 1) % clients.length);
  };
    
  const goToPrev = () => {
    setDirection(-1);
    setCurrentIndex((prevIndex) => (prevIndex - 1 + clients.length) % clients.length);
  };
  
  const goToSlide = (index: number) => {
    if (autoPlayRef.current) {
      clearInterval(autoPlayRef.current);
    }
    
    // Determine direction based on index change
    setDirection(index > currentIndex ? 1 : -1);
    setCurrentIndex(index);
    
    // Restart autoplay
    autoPlayRef.current = setInterval(() => {
      goToNext();
    }, 3000);
  };
  
  // Get actual visible clients
  const visibleClients = visibleIndices.map(index => clients[index]);
  
  // Different font styles for each client to make them look like logos
  const clientStyles = [
    { fontClass: "font-['Playfair_Display',serif] font-bold tracking-tight", style: { letterSpacing: "-0.03em" } },
    { fontClass: "font-['Montserrat',sans-serif] font-extrabold tracking-wide", style: { letterSpacing: "0.05em" } },
    { fontClass: "font-['Georgia',serif] font-bold italic", style: {} },
    { fontClass: "font-['Roboto_Condensed',sans-serif] font-bold tracking-wide", style: { letterSpacing: "0.04em" } },
    { fontClass: "font-['Arial_Black',sans-serif] font-black", style: {} },
    { fontClass: "font-['Trebuchet_MS',sans-serif] font-bold", style: {} },
    { fontClass: "font-['Times_New_Roman',serif] font-bold uppercase", style: { letterSpacing: "0.1em" } },
    { fontClass: "font-['Verdana',sans-serif] font-extrabold", style: {} }
  ];
  
  return (
    <div className="relative">
      {/* Carousel container */}
      <div className="overflow-hidden relative mb-12 py-8">
        <div className="flex justify-center relative">
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            {visibleClients.map((client, index) => (
              <motion.div
                key={`${client.id}-${index}`}
                custom={direction}
                variants={slideVariants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{
                  x: { type: "spring", stiffness: 300, damping: 30 },
                  opacity: { duration: 0.2 }
                }}
                className="w-64 h-28 mx-5 rounded-lg shadow-md flex items-center justify-center text-center px-4 bg-white border border-neutral-200"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: "0 10px 25px -5px rgba(0, 0, 0, 0.1)"
                }}
              >
                <span 
                  className={`text-xl ${clientStyles[client.id - 1].fontClass} text-neutral-800`}
                  style={clientStyles[client.id - 1].style}
                >
                  {client.name}
                </span>
              </motion.div>
            ))}
          </AnimatePresence>
          </div>
      </div>
      
      {/* Navigation arrows */}
      <button 
        onClick={goToPrev}
        className="absolute top-1/2 left-0 -translate-y-1/2 -translate-x-2 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center z-10 text-neutral-700 hover:bg-[#e7d9c2] transition-colors border border-neutral-200"
        aria-label="Previous"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="15 18 9 12 15 6"></polyline>
        </svg>
      </button>
      
      <button 
        onClick={goToNext}
        className="absolute top-1/2 right-0 -translate-y-1/2 translate-x-2 w-12 h-12 rounded-full bg-white shadow-md flex items-center justify-center z-10 text-neutral-700 hover:bg-[#e7d9c2] transition-colors border border-neutral-200"
        aria-label="Next"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="9 18 15 12 9 6"></polyline>
        </svg>
      </button>
      
      {/* Indicator dots */}
      <div className="flex justify-center mt-2">
        {clients.map((_, index) => (
          <button
            key={index}
            onClick={() => goToSlide(index)}
            className={`w-4 h-4 mx-1.5 transition-all duration-300 ${
              index === currentIndex 
                ? "bg-[#e7d9c2] scale-110" 
                : "bg-neutral-300 opacity-60"
            } rounded-full shadow-sm`}
            aria-label={`Go to slide ${index + 1}`}
          />
        ))}
      </div>
    </div>
  );
}
