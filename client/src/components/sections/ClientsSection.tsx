import SectionFadeIn from "@/components/ui/SectionFadeIn";
import ClientCarousel from "@/components/ui/ClientCarousel";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";

export default function ClientsSection() {
  // Client names provided
  const clientLogos = [
    { id: 1, name: "ZEDEX CLOTHING PVT LTD" },
    { id: 2, name: "KALAMEK GARMENTS" },
    { id: 3, name: "KAAJAL KIDS" },
    { id: 4, name: "CEEPENS APPARELS" },
    { id: 5, name: "GEEKAY APPARELS" },
    { id: 6, name: "ADANI SELECTION" },
    { id: 7, name: "K. RAJESHKUMAR" },
    { id: 8, name: "EXPERT" },
  ];

  return (
    <SectionFadeIn>
      <section className="py-20 relative overflow-hidden">
        {/* Decorative background elements */}
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white to-neutral-50 z-0" />
        <div className="absolute -top-24 -right-24 w-64 h-64 rounded-full bg-[#e7d9c2]/10 z-0" />
        <div className="absolute -bottom-32 -left-32 w-96 h-96 rounded-full bg-[#e7d9c2]/5 z-0" />
        
        <div className="container mx-auto px-4 md:px-8 max-w-6xl relative z-10">
          <AnimatedElement variant="fadeInUp" className="text-center mb-16">
            <div className="inline-block mb-3">
              <div className="flex items-center justify-center space-x-2 mb-2">
                <div className="h-[2px] w-10 bg-[#e7d9c2]" />
                <span className="text-sm uppercase tracking-widest text-neutral-500 font-semibold">Our Clientele</span>
                <div className="h-[2px] w-10 bg-[#e7d9c2]" />
              </div>
            </div>
            
            <motion.h2 
              className="text-3xl md:text-5xl font-bold mb-4 relative"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="relative inline-block">
                Trusted by Brands
                <motion.div 
                  className="absolute -bottom-2 left-0 right-0 h-1 bg-[#e7d9c2]"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 0.8, delay: 0.5 }}
                />
              </span>
            </motion.h2>
            <motion.p 
              className="text-neutral-600 max-w-3xl mx-auto text-lg"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              We've partnered with remarkable brands across multiple industries.
            </motion.p>
          </AnimatedElement>
          
          <AnimatedElement variant="fadeInUp" delay={0.3}>
          <ClientCarousel clients={clientLogos} />
          </AnimatedElement>
          
          <div className="flex justify-center mt-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="inline-flex items-center space-x-2 text-neutral-600 font-medium"
            >
              <div className="w-8 h-[1px] bg-neutral-400" />
              <span>Join our growing list of satisfied customers</span>
              <div className="w-8 h-[1px] bg-neutral-400" />
            </motion.div>
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
