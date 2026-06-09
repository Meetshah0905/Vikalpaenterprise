import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedImage from "@/components/ui/AnimatedImage";
import AnimatedCard from "@/components/ui/AnimatedCard";

export default function PrintedLabelsPage() {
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
                Vibrant, Flexible, and Affordable: Printed Labels
              </motion.h1>
              <motion.p 
                className="text-neutral-600 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Printed labels are a cost-effective and vibrant solution for showcasing fine designs, logos, and detailed information. Lightweight, highly customizable, and suitable for any type of garment or accessory, printed labels are ideal for brands that want bold visual impact without compromising flexibility or budget.
              </motion.p>
            </AnimatedElement>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center">
              <AnimatedElement variant="fadeInLeft" delay={0.1}>
                <h2 className="text-3xl font-bold mb-6">Types of Printed Labels</h2>
                <div className="space-y-6 mb-8">
                  <AnimatedCard delay={0.2} hoverEffect="lift" className="bg-neutral-50 p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-bold mb-2">Satin Printed Labels</h3>
                    <p className="text-neutral-600">
                      Smooth, slightly glossy finish. Perfect for delicate, premium garments.
                    </p>
                  </AnimatedCard>
                  <AnimatedCard delay={0.3} hoverEffect="lift" className="bg-neutral-50 p-6 rounded-lg shadow-sm">
                    <h3 className="text-xl font-bold mb-2">Taffeta Printed Labels</h3>
                    <p className="text-neutral-600">
                      Matte and lightweight. Ideal for inner tags like care instructions and size labels.
                    </p>
                  </AnimatedCard>
                </div>
                <Link href="/get-in-touch?product=Printed%20Labels">
                  <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg">
                    Request a Quote
                  </AnimatedButton>
                </Link>
              </AnimatedElement>
              <AnimatedElement variant="fadeInRight" delay={0.3}>
                <AnimatedImage 
                  src="/media/printedlabel.png"
                  alt="Printed labels"
                  className="rounded-lg shadow-lg w-full h-auto"
                  animationType="float"
                />
              </AnimatedElement>
            </div>
            
            <AnimatedElement variant="fadeInUp" delay={0.2} className="mb-16">
              <div className="bg-neutral-100 p-8 rounded-lg">
                <motion.h2 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  viewport={{ once: true }}
                  className="text-2xl font-bold mb-6"
                >
                  Printing Techniques
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {[
                    { 
                      title: "Thermal Transfer Printing", 
                      description: "Heat-based transfer for lasting results on synthetic labels.",
                      icon: "M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z"
                    },
                    { 
                      title: "Digital Printing", 
                      description: "Full-color, high-resolution printing with photographic quality.",
                      icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    },
                    { 
                      title: "Screen Printing", 
                      description: "Ideal for simple, bold designs in limited color palettes.",
                      icon: "M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01"
                    }
                  ].map((item, index) => (
                    <AnimatedCard key={index} delay={0.2 + index * 0.15} hoverEffect="grow" className="bg-white p-6 rounded-lg shadow">
                      <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center mb-4 font-bold">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                      </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                      <p className="text-neutral-600">{item.description}</p>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </AnimatedElement>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <AnimatedElement variant="fadeInLeft" delay={0.1}>
                <h2 className="text-3xl font-bold mb-6">Where Printed Labels Are Used</h2>
                <ul className="space-y-4 mb-8">
                  {[
                    "Care & content labels",
                    "Size tags",
                    "Promotional tags",
                    "Fashion branding",
                    "Innerwear and sportswear",
                    "Gift merchandise & product packaging"
                  ].map((item, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1 text-green-500">
                        <Check size={18} />
                      </div>
                      <p>{item}</p>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedElement>
              <AnimatedElement variant="fadeInRight" delay={0.3}>
                <h2 className="text-3xl font-bold mb-6">Finishes & Custom Options</h2>
                <ul className="space-y-4 mb-8">
                  {[
                    "Straight Cut – Clean edge finish.",
                    "Folded Tags – Optional folds like center fold or end fold if needed.",
                    "Iron-On / Heat Seal – Available on request.",
                    "Adhesive Backing – Great for promotional or short-term applications.",
                    "Laser Cut – Available for custom shapes and intricate outlines."
                  ].map((item, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1 text-green-500">
                        <Check size={18} />
                      </div>
                      <p>{item}</p>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedElement>
            </div>
            
            <AnimatedElement variant="fadeInUp" delay={0.4} className="text-center">
              <motion.h2 
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5 }}
                viewport={{ once: true }}
                className="text-3xl font-bold mb-6"
              >
                Add vibrant, customizable labels to your products.
              </motion.h2>
              <Link href="/get-in-touch?product=Printed%20Labels">
                <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg">
                  Request a Quote
                </AnimatedButton>
              </Link>
            </AnimatedElement>
          </div>
        </section>
      </SectionFadeIn>
    </div>
  );
}
