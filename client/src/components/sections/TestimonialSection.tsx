import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function TestimonialSection() {
  return (
    <SectionFadeIn>
      <section className="py-20 bg-black">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl flex flex-col md:flex-row items-center gap-12">
          {/* Left: Large Text */}
          <AnimatedElement variant="fadeInLeft" delay={0.1} className="flex-1 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              viewport={{ once: true }}
              className="mb-2 text-xs uppercase tracking-widest text-gray-400 font-semibold"
            >
              Our Happy Clients
            </motion.div>
            <div className="leading-none">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-6xl md:text-7xl font-bold text-white font-['Playfair_Display',serif]"
              >
                LUXURY
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-6xl md:text-7xl font-bold font-['Playfair_Display',serif]" 
                style={{WebkitTextStroke: '1px #60a5fa', color: 'transparent'}}
              >
                CUSTOM
              </motion.div>
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="text-6xl md:text-7xl font-bold text-white font-['Playfair_Display',serif]"
              >
                LABELS
              </motion.div>
            </div>
          </AnimatedElement>

          {/* Right: Testimonial Card */}
          <AnimatedElement variant="fadeInRight" delay={0.3} className="flex-1 flex flex-col items-start">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
              className="bg-neutral-900 shadow-xl rounded-lg p-8 mb-6 w-full max-w-xl relative"
            >
              <span className="absolute top-6 left-6 text-gray-700 text-4xl">&ldquo;</span>
              <p className="text-lg font-medium text-white font-['Montserrat',sans-serif] leading-relaxed z-10 relative">
                "The labels from Vikalpa Enterprise have elevated our brand identity. The quality and craftsmanship of their woven labels has set our products apart from competitors."
              </p>
            </motion.div>
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              viewport={{ once: true }}
              className="flex items-center mt-2"
            >
              {/* <img src="" alt="David Miller" className="w-12 h-12 rounded-full mr-4 border-2 border-white" /> */}
              <div>
                <div className="font-bold text-white font-['Playfair_Display',serif]">Kantilal Goyal</div>
                <div className="text-sm text-gray-400 font-['Montserrat',sans-serif]">Founder - Kalamek Garments</div>
              </div>
            </motion.div>
          </AnimatedElement>
        </div>
      </section>
    </SectionFadeIn>
  );
} 