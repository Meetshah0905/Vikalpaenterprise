import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedImage from "@/components/ui/AnimatedImage";
import AnimatedCard from "@/components/ui/AnimatedCard";

export default function AboutPage() {
  return (
    <div className="pt-8">
      <SectionFadeIn>
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <AnimatedElement variant="fadeInUp" className="text-center mb-16">
              <motion.h1 
                className="text-4xl md:text-5xl font-bold mb-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                About Vikalpa Enterprise
              </motion.h1>
              <motion.p 
                className="text-neutral-600 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Our journey, mission, and the values that drive us.
              </motion.p>
            </AnimatedElement>
            
            <div className="flex flex-col md:flex-row items-center gap-12 mb-16">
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
                <h2 className="text-3xl font-bold mb-6">Our Story</h2>
                <motion.p 
                  className="text-neutral-600 mb-4 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                  viewport={{ once: true }}
                >
                  Founded with a passion for quality craftsmanship, Vikalpa Enterprise has established itself as a trusted partner for brands seeking premium label solutions.
                </motion.p>
                <motion.p 
                  className="text-neutral-600 mb-6 leading-relaxed"
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: 0.2 }}
                  viewport={{ once: true }}
                >
                  Our journey began with a simple mission: to create labels that not only identify products but enhance their perceived value. Today, we continue to uphold this mission through innovation, attention to detail, and unwavering commitment to quality.
                </motion.p>
              </AnimatedElement>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
              <AnimatedCard delay={0.2} hoverEffect="lift" className="bg-neutral-100 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
                <p className="text-neutral-600 mb-4">
                  To provide exceptional label solutions that enhance brand identity and product quality, delivered with integrity and superior craftsmanship.
                </p>
                <p className="text-neutral-600">
                  We strive to be the industry leader in label manufacturing by constantly innovating our processes and maintaining the highest standards of quality.
                </p>
              </AnimatedCard>
              
              <AnimatedCard delay={0.3} hoverEffect="lift" className="bg-neutral-100 p-8 rounded-lg">
                <h3 className="text-2xl font-bold mb-4">Our Vision</h3>
                <p className="text-neutral-600 mb-4">
                  To be recognized globally as the preferred partner for premium label solutions, known for our quality, reliability, and customer-focused approach.
                </p>
                <p className="text-neutral-600">
                  We aim to set new standards in the labeling industry while maintaining sustainable practices and fostering long-term relationships with our clients.
                </p>
              </AnimatedCard>
            </div>
            
            <AnimatedElement variant="fadeInUp" delay={0.4} className="text-center">
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-3xl font-bold mb-6"
              >
                Ready to Collaborate?
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                viewport={{ once: true }}
                className="text-neutral-600 mb-8 max-w-3xl mx-auto"
              >
                Reach out to our team to discuss how our premium label solutions can elevate your products.
              </motion.p>
              <Link href="/contact">
                <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg">
                  Contact Us Today
                </AnimatedButton>
              </Link>
            </AnimatedElement>
          </div>
        </section>
      </SectionFadeIn>
    </div>
  );
}
