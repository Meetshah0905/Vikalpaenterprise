import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useRef, useEffect } from "react";
import { useToast } from "@/hooks/use-toast";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { MapPin, Phone, Mail, Clock } from "lucide-react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from "react-icons/fa";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedCard from "@/components/ui/AnimatedCard";
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

const contactFormSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Please enter a valid email address"),
  phone: z.string().optional(),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactFormSchema>;

export default function ContactSection() {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  
  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("Rr8tQxsIq8lLxBtL5"); // Replace with your actual EmailJS User ID
  }, []);
  
  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactFormSchema),
    defaultValues: {
      name: "",
      email: "",
      phone: "",
      subject: "",
      message: "",
    },
  });

  async function onSubmit(data: ContactFormValues) {
    setIsSubmitting(true);
    
    if (!formRef.current) return;
    
    // Generate random contact number for reference
    const contactNumber = Math.floor(Math.random() * 1000000);
    
    // Set the contact number in a hidden field
    const hiddenInput = document.createElement('input');
    hiddenInput.type = 'hidden';
    hiddenInput.name = 'contact_number';
    hiddenInput.value = contactNumber.toString();
    formRef.current.appendChild(hiddenInput);
    
    emailjs.sendForm(
      'service_l6byooy', // Replace with your actual EmailJS Service ID
      'template_9jxdp1e', // Replace with your actual EmailJS Template ID
      formRef.current,
      'Rr8tQxsIq8lLxBtL5' // Replace with your actual EmailJS User ID
    )
    .then((result: EmailJSResponseStatus) => {
      toast({
        title: "Message sent!",
        description: "Thank you for contacting us. We'll get back to you soon.",
      });
      form.reset();
      setIsSubmitting(false);
    })
    .catch((error: any) => {
      console.error('EmailJS Error:', error);
      toast({
        title: "Error sending message",
        description: "Please try again later or contact us directly.",
        variant: "destructive",
      });
      setIsSubmitting(false);
    })
    .finally(() => {
      // Remove the temporary hidden input
      if (hiddenInput && hiddenInput.parentNode) {
        hiddenInput.parentNode.removeChild(hiddenInput);
    }
    });
  }

  return (
    <SectionFadeIn>
      <section id="contact" className="bg-neutral-100 py-20">
        <div className="container mx-auto px-4 md:px-8 max-w-6xl">
          <div className="text-center mb-16">
            <motion.span 
              className="text-sm uppercase tracking-widest font-medium text-neutral-500 block mb-2"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
            >
              Contact Us
            </motion.span>
            <motion.h2 
              className="text-3xl md:text-4xl font-bold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              viewport={{ once: true }}
            >
              Let's Start a Conversation
            </motion.h2>
            <motion.p 
              className="text-neutral-600 max-w-3xl mx-auto"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              viewport={{ once: true }}
            >
              We're here to help with any questions about our products and services. Reach out to us and we'll respond as soon as we can.
            </motion.p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <AnimatedElement variant="fadeInLeft" delay={0.1}>
              <AnimatedCard delay={0.2} hoverEffect="lift" className="bg-white p-8 rounded-lg shadow-lg">
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className="text-2xl font-bold mb-6"
                >
                  Contact Us
                </motion.h3>
              <Form {...form}>
                  <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <motion.div 
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.1 }}
                      viewport={{ once: true }}
                      className="grid grid-cols-1 md:grid-cols-2 gap-4"
                    >
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                              <Input placeholder="Your name" {...field} name="user_name" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                              <Input placeholder="Your email" type="email" {...field} name="user_email" />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.2 }}
                      viewport={{ once: true }}
                    >
                  <FormField
                    control={form.control}
                    name="phone"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Phone Number</FormLabel>
                        <FormControl>
                              <Input placeholder="Your phone number (optional)" {...field} name="phone" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.3 }}
                      viewport={{ once: true }}
                    >
                  <FormField
                    control={form.control}
                    name="subject"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Subject</FormLabel>
                        <FormControl>
                              <Input placeholder="Subject of your inquiry" {...field} name="subject" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.4 }}
                      viewport={{ once: true }}
                    >
                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Message</FormLabel>
                        <FormControl>
                          <Textarea 
                            placeholder="How can we help you?" 
                            className="min-h-[120px]" 
                            {...field} 
                                name="message"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                    </motion.div>
                    
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.4, delay: 0.5 }}
                      viewport={{ once: true }}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                  <Button 
                    type="submit" 
                    className="w-full bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? "Sending..." : "Send Message"}
                  </Button>
                    </motion.div>
                </form>
              </Form>
              </AnimatedCard>
            </AnimatedElement>
            
            {/* Contact Information */}
            <AnimatedElement variant="fadeInRight" delay={0.3}>
              <AnimatedCard hoverEffect="none" className="bg-black text-white p-8 rounded-lg shadow-lg h-full">
                <motion.h3 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4 }}
                  viewport={{ once: true }}
                  className="text-2xl font-bold mb-6"
                >
                  Get in Touch
                </motion.h3>
              <div className="space-y-6">
                  {[
                    {
                      icon: <MapPin size={20} />,
                      title: "Our Location",
                      content: "13, Gautam Vihar Society, Ground Floor, Opposite Kirtisagar Flats, Usmanpura, Ahmedabad – 380013, Gujarat, India"
                    },
                    {
                      icon: <Phone size={20} />,
                      title: "Phone",
                      content: "+91 98989 59159\n/ +91 8200469348"
                    },
                    {
                      icon: <Mail size={20} />,
                      title: "Email",
                      content: "vikalpa_inc@yahoo.co.in\nKetanshah@vikalpaenterprise.in"
                    },
                    {
                      icon: <Clock size={20} />,
                      title: "Working Hours",
                      content: "Monday - Friday: 10:00 AM - 8:00 PM\n               Saturday: 10:00 AM - 6:00 PM"
                    }
                  ].map((item, index) => (
                    <motion.div 
                      key={index}
                      initial={{ opacity: 0, x: 20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.5, delay: 0.1 * index }}
                      viewport={{ once: true }}
                      className="flex"
                    >
                      <div className="mr-4 mt-1 text-[#e7d9c2]">
                        {item.icon}
                  </div>
                  <div>
                        <h4 className="font-bold mb-1">{item.title}</h4>
                        <p className="text-neutral-300">{item.content}</p>
                  </div>
                    </motion.div>
                  ))}
                </div>
                
                <motion.div 
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  transition={{ duration: 0.4, delay: 0.6 }}
                  viewport={{ once: true }}
                  className="mt-8"
                >
                  {/* <h4 className="text-lg font-bold mb-4">Follow Us</h4> */}
                  <div className="flex space-x-3">
                    {[
                      // { icon: <FaFacebookF size={16} />, link: "#" },
                      // { icon: <FaTwitter size={16} />, link: "#" },
                      // { icon: <FaInstagram size={16} />, link: "#" },
                      // { icon: <FaLinkedinIn size={16} />, link: "#" },
                    ].map((item, index) => (
                      <motion.a 
                        key={index}
                        href={item.link}
                        className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center text-neutral-400 hover:bg-[#e7d9c2] hover:text-black transition-all duration-300"
                        whileHover={{ y: -3 }}
                      >
                        {item.icon}
                      </motion.a>
                    ))}
                  </div>
                </motion.div>
              </AnimatedCard>
            </AnimatedElement>
          </div>
        </div>
      </section>
    </SectionFadeIn>
  );
}
