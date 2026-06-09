import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedImage from "@/components/ui/AnimatedImage";

export default function AboutSection() {
  return (
    <SectionFadeIn>
      <section id="about" className="bg-white py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="flex flex-col md:flex-row items-center gap-12">
            <AnimatedElement variant="fadeInLeft" delay={0.1} className="md:w-1/2">
              <div className="relative w-full" style={{ aspectRatio: "1/1", overflow: "hidden", borderRadius: "0.5rem" }}>
                <video
                  src="/media/aboutusvideo.mp4"
                  className="w-full h-full object-cover"
                  style={{ display: "block" }}
                  controls
                  autoPlay
                  muted
                  loop
                >
                  Your browser does not support the video tag.
                </video>
              </div>
            </AnimatedElement>
            <AnimatedElement variant="fadeInRight" delay={0.3} className="md:w-1/2">
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-3xl md:text-4xl font-bold mb-6"
              >
                About Vikalpa Enterprise
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-neutral-600 mb-4 leading-relaxed"
              >
                Founded with a passion for quality craftsmanship, Vikalpa Enterprise has established itself as a trusted partner for brands seeking premium label solutions.
              </motion.p>
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                viewport={{ once: true }}
                className="text-neutral-600 mb-6 leading-relaxed"
              >
                Our journey began with a simple mission: to create labels that not only identify products but enhance their perceived value. Today, we continue to uphold this mission through innovation, attention to detail, and unwavering commitment to quality.
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.3 }}
                viewport={{ once: true }}
                className="grid grid-cols-2 gap-4 mb-6"
              >
                {[
                  { text: "Quality Assurance" },
                  { text: "Experienced Team" },
                  { text: "Custom Solutions" },
                  { text: "Timely Delivery" }
                ].map((item, index) => (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.3 + (index * 0.1) }}
                    viewport={{ once: true }}
                    className="flex items-center"
                  >
                  <div className="w-10 h-10 rounded-full bg-[#e7d9c2]/10 flex items-center justify-center mr-3">
                    <Check className="h-5 w-5 text-[#008000]" />
                  </div>
                    <span className="font-medium">{item.text}</span>
                  </motion.div>
                ))}
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.5 }}
                viewport={{ once: true }}
              >
              <Button 
                className="bg-black hover:bg-gray-900 text-white font-medium rounded-md transition duration-300 shadow-lg"
                asChild
              >
                <Link href="/about">
                  Learn More About Us
                </Link>
              </Button>
              </motion.div>
            </AnimatedElement>
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
