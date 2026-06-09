import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import { Check } from "lucide-react";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedButton from "@/components/ui/AnimatedButton";
import AnimatedImage from "@/components/ui/AnimatedImage";
import AnimatedCard from "@/components/ui/AnimatedCard";

export default function WovenLabelsPage() {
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
                Bring Luxury to Life with Woven Labels
              </motion.h1>
              <motion.p 
                className="text-neutral-600 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Woven labels are crafted by interweaving fine threads to form highly detailed, elegant, and durable designs. Soft to the touch yet extremely resilient, they enhance the value of any garment or accessory they are sewn onto.
                Each woven label showcases your brand's sophistication and attention to detail.
              </motion.p>
            </AnimatedElement>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16 items-center">
              <div>
                <AnimatedElement variant="fadeInLeft" delay={0.1}>
                  <h2 className="text-3xl font-bold mb-6">Types of Woven Labels</h2>
                  <div className="space-y-6 mb-8">
                    <AnimatedCard delay={0.2} hoverEffect="lift" className="bg-neutral-50 p-6 rounded-lg shadow-sm">
                      <h3 className="text-xl font-bold mb-2">Damask Woven Labels</h3>
                      <p className="text-neutral-600">
                        High-density weave; offers the finest detail and texture. Ideal for luxury apparel and accessories.
                </p>
                    </AnimatedCard>
                    <AnimatedCard delay={0.3} hoverEffect="lift" className="bg-neutral-50 p-6 rounded-lg shadow-sm">
                      <h3 className="text-xl font-bold mb-2">Satin Woven Labels</h3>
                      <p className="text-neutral-600">
                        Smooth, glossy texture with a soft feel. Preferred for upscale fashion items and high-end branding.
                      </p>
                    </AnimatedCard>
                    <AnimatedCard delay={0.4} hoverEffect="lift" className="bg-neutral-50 p-6 rounded-lg shadow-sm">
                      <h3 className="text-xl font-bold mb-2">Taffeta Woven Labels</h3>
                      <p className="text-neutral-600">
                        Lightweight and economical. Best for large volume production and casualwear.
                      </p>
                    </AnimatedCard>
                  </div>
                  <Link href="/get-in-touch?product=Woven%20Labels">
                    <AnimatedButton className="bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg">
                    Request a Quote
                    </AnimatedButton>
                </Link>
                </AnimatedElement>
              </div>
              <AnimatedElement variant="fadeInRight" delay={0.3}>
                <AnimatedImage 
                  src="/media/wovenlabel.png"
                  alt="Woven labels" 
                  className="rounded-lg shadow-lg w-full h-auto"
                  animationType="zoom"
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
                  Finishing Options
                </motion.h2>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  {[
                    { title: "Center Fold", icon: "M12 6v6m0 0v6m0-6h6m-6 0H6" },
                    { title: "End Fold", icon: "M20 6H4m16 6H4m16 6H4" },
                    { title: "Straight Cut", icon: "M4 8h16M4 16h16" },
                    { title: "Manhattan Fold", icon: "M8 7v8a2 2 0 002 2h6M8 7V5a2 2 0 012-2h4.586a1 1 0 01.707.293l4.414 4.414a1 1 0 01.293.707V15a2 2 0 01-2 2h-2" },
                    { title: "Mitre Fold", icon: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" }
                  ].map((item, index) => (
                    <AnimatedCard key={index} delay={0.2 + index * 0.1} hoverEffect="grow" className="bg-white p-6 rounded-lg shadow">
                      <div className="w-12 h-12 bg-[#e7d9c2] text-black rounded-full flex items-center justify-center mb-4 font-bold">
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                        </svg>
                </div>
                      <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    </AnimatedCard>
                  ))}
                </div>
              </div>
            </AnimatedElement>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-16">
              <AnimatedElement variant="fadeInLeft" delay={0.1}>
                <h2 className="text-3xl font-bold mb-6">Where Woven Labels Are Used</h2>
                <ul className="space-y-4 mb-8">
                  {[
                    "High-end apparel branding",
                    "Outerwear labels",
                    "Bags and accessories",
                    "Home furnishings",
                    "Denim and luxury fashion tags"
                  ].map((item, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1 text-[#e7d9c2]">
                        <Check size={18} />
                      </div>
                      <p>{item}</p>
                    </motion.li>
                  ))}
                </ul>
              </AnimatedElement>
              <AnimatedElement variant="fadeInRight" delay={0.3}>
                <h2 className="text-3xl font-bold mb-6">Special Features & Backing Options</h2>
                <ul className="space-y-4 mb-8">
                  {[
                    "Iron-On / Heat Seal Backing – Easy to apply with heat, no stitching required.",
                    "Adhesive Backing – Stick-on label options for temporary placement.",
                    "Laser Cut Edges – Sharp, precise edges for clean custom shapes.",
                    "Custom Shapes & Sizing – Die-cut and bespoke styles available."
                  ].map((item, index) => (
                    <motion.li 
                      key={index} 
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex items-start"
                    >
                      <div className="mr-3 mt-1 text-[#e7d9c2]">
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
                Bring a premium touch to your products.
              </motion.h2>
              <Link href="/get-in-touch?product=Woven%20Labels">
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
