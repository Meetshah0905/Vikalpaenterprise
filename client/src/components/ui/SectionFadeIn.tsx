import { useRef, ReactNode } from 'react';
import useIntersectionObserver from '@/hooks/useIntersectionObserver';

interface SectionFadeInProps {
  children: ReactNode;
  threshold?: number;
}

export default function SectionFadeIn({ children, threshold = 0.1 }: SectionFadeInProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useIntersectionObserver(ref, { threshold });
  
  return (
    <div 
      ref={ref}
      className={`opacity-0 transform translate-y-5 transition-all duration-700 ease-out ${
        isInView ? 'opacity-100 translate-y-0' : ''
      }`}
    >
      {children}
    </div>
  );
}
