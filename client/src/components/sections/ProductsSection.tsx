import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedCard from "@/components/ui/AnimatedCard";
import AnimatedImage from "@/components/ui/AnimatedImage";

export default function ProductsSection() {
  return (
    <SectionFadeIn>
      <section className="bg-white py-24" id="products">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <AnimatedElement variant="fadeInUp" className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Premium Products</h2>
            <p className="text-neutral-600 max-w-3xl mx-auto">
              We offer a range of high-quality custom label solutions to meet your branding needs. From luxurious woven labels to versatile printed options, our products are designed to enhance your brand identity.
            </p>
          </AnimatedElement>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
            {/* Woven Labels */}
            <AnimatedElement variant="fadeInLeft" delay={0.1}>
              <AnimatedCard hoverEffect="lift" className="bg-white rounded-lg overflow-hidden shadow-lg">
                <AnimatedImage 
                  src="/media/wovenlabel.png" 
                  alt="Woven labels" 
                  className="w-full h-64 object-cover"
                  animationType="reveal"
                />
              <div className="p-6">
                  <motion.h3 
                    className="text-2xl font-bold mb-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    Woven Labels
                  </motion.h3>
                  <motion.p 
                    className="text-neutral-600 mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                  Our woven labels are crafted with precision using premium threads to create a textured, high-quality finish that adds sophistication to your products.
                  </motion.p>
                <ul className="mb-6 space-y-2">
                    {[
                      "Custom designs with intricate details",
                      "Multiple material densities available",
                      "Durable with excellent wash resistance"
                    ].map((item, index) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.2 + (index * 0.1) }}
                        className="flex items-start"
                      >
                    <div className="text-[#e7d9c2] mt-1 mr-2">
                      <Check size={16} />
                    </div>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                </ul>
                  <Link href="/get-in-touch?product=Woven%20Labels">
                    <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-2 px-6 rounded-md transition duration-300">
                    Get a Quote
                    </AnimatedButton>
                  </Link>
              </div>
              </AnimatedCard>
            </AnimatedElement>
            
            {/* Printed Labels */}
            <AnimatedElement variant="fadeInRight" delay={0.3}>
              <AnimatedCard hoverEffect="lift" className="bg-white rounded-lg overflow-hidden shadow-lg">
                <AnimatedImage 
                  src="/media/printedlabel.png" 
                  alt="Printed labels" 
                  className="w-full h-64 object-cover"
                  animationType="reveal"
                />
              <div className="p-6">
                  <motion.h3 
                    className="text-2xl font-bold mb-3"
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4 }}
                  >
                    Printed Labels
                  </motion.h3>
                  <motion.p 
                    className="text-neutral-600 mb-6"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, delay: 0.1 }}
                  >
                    Our printed labels offer vibrant, detailed designs at an affordable price point, perfect for high-volume orders requiring full-color graphics.
                  </motion.p>
                <ul className="mb-6 space-y-2">
                    {[
                      "Full-color printing capabilities",
                      "Various material options",
                      "Cost-effective for large orders"
                    ].map((item, index) => (
                      <motion.li 
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.3, delay: 0.2 + (index * 0.1) }}
                        className="flex items-start"
                      >
                    <div className="text-[#e7d9c2] mt-1 mr-2">
                      <Check size={16} />
                    </div>
                        <span>{item}</span>
                      </motion.li>
                    ))}
                </ul>
                  <Link href="/get-in-touch?product=Printed%20Labels">
                    <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-2 px-6 rounded-md transition duration-300">
                    Get a Quote
                    </AnimatedButton>
                  </Link>
              </div>
              </AnimatedCard>
            </AnimatedElement>
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
