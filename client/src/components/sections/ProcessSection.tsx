import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedCard from "@/components/ui/AnimatedCard";

const processSteps = [
  {
    number: 1,
    title: "Design",
    description: "Innovative design to meet your brand identity and specifications."
  },
  {
    number: 2,
    title: "Manufacturing",
    description: "Precision production using advanced techniques and premium materials."
  },
  {
    number: 3,
    title: "Quality Control",
    description: "Rigorous testing and quality assurance to meet exact specifications."
  },
  {
    number: 4,
    title: "Delivery",
    description: "Punctual and secure delivery to your specified location."
  }
];

export default function ProcessSection() {
  return (
    <SectionFadeIn>
      <section id="process" className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <AnimatedElement variant="fadeInUp" className="text-center mb-16">
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              Our Manufacturing Process
            </motion.h2>
            <motion.p 
              className="text-neutral-600 max-w-3xl mx-auto"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              From concept to delivery, our meticulous process ensures quality at every stage.
            </motion.p>
          </AnimatedElement>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {processSteps.map((step, index) => (
              <AnimatedCard 
                key={step.number}
                delay={0.1 + (index * 0.1)}
                hoverEffect="lift"
                className="bg-neutral-100 rounded-lg p-6"
              >
                <motion.div 
                  className="w-12 h-12 bg-[#e7d9c2] text-black rounded-full flex items-center justify-center mb-6 font-bold text-xl"
                  initial={{ scale: 0.8, opacity: 0 }}
                  whileInView={{ scale: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.2 + (index * 0.1) }}
                >
                  {step.number}
                </motion.div>
                <motion.h3 
                  className="text-xl font-bold mb-3"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.3 + (index * 0.1) }}
                >
                  {step.title}
                </motion.h3>
                <motion.p 
                  className="text-neutral-600"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                >
                  {step.description}
                </motion.p>
              </AnimatedCard>
            ))}
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
