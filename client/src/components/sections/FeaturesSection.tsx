import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedCard from "@/components/ui/AnimatedCard";

const features = [
  {
    icon: "medal",
    title: "Premium Quality",
    description: "We never compromise on quality, ensuring your labels maintain their appearance through repeated use."
  },
  {
    icon: "users",
    title: "Expert Consultation",
    description: "Our team provides personalized guidance to help you select the perfect labels for your brand."
  },
  {
    icon: "truck",
    title: "Reliable Delivery",
    description: "We pride ourselves on meeting deadlines and delivering your orders on time, every time."
  }
];

export default function FeaturesSection() {
  return (
    <SectionFadeIn>
      <section className="bg-black text-white py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <AnimatedElement variant="fadeInUp" className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Why Choose Vikalpa Enterprise
            </motion.h2>
            <motion.p 
              className="text-neutral-300 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              Our commitment to quality and customer satisfaction sets us apart.
            </motion.p>
          </AnimatedElement>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <AnimatedElement 
                key={index} 
                variant={index === 0 ? "fadeInLeft" : index === 1 ? "fadeInUp" : "fadeInRight"} 
                delay={0.2 + (index * 0.1)}
              >
                <AnimatedCard 
                  hoverEffect="grow" 
                  className="p-6 bg-neutral-800 rounded-lg"
                >
                  <motion.div 
                    className="text-[#e7d9c2] text-3xl mb-4"
                    initial={{ scale: 0.8, opacity: 0 }}
                    whileInView={{ scale: 1, opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.3 + (index * 0.1) }}
                  >
                  <i className={`fas fa-${feature.icon}`}></i>
                  </motion.div>
                  <motion.h3 
                    className="text-xl font-bold mb-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                  >
                    {feature.title}
                  </motion.h3>
                  <motion.p 
                    className="text-neutral-300"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.5 + (index * 0.1) }}
                  >
                  {feature.description}
                  </motion.p>
                </AnimatedCard>
              </AnimatedElement>
            ))}
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
