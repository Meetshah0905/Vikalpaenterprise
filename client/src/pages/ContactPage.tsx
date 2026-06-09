import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { useState, useRef, useEffect } from "react";
import { Map, Mail, Phone, Clock, MapPin } from "lucide-react";
import { 
  FaFacebookF, 
  FaTwitter, 
  FaInstagram, 
  FaLinkedinIn 
} from "react-icons/fa";
import { motion } from "framer-motion";
import AnimatedElement from "@/components/ui/AnimatedElement";
import AnimatedButton from "@/components/ui/AnimatedButton";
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

export default function ContactPage() {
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
                Get in Touch
              </motion.h1>
              <motion.p 
                className="text-neutral-600 max-w-3xl mx-auto"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                Have questions or ready to start your order? Reach out to our team.
              </motion.p>
            </AnimatedElement>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Contact Form */}
              <AnimatedElement variant="fadeInLeft" delay={0.1}>
                <AnimatedCard hoverEffect="lift" className="bg-white p-8 rounded-lg shadow-lg">
                <h3 className="text-2xl font-bold mb-6">Contact Us</h3>
                <Form {...form}>
                    <form ref={formRef} onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                    </div>
                    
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
                    
                      <motion.div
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
              <AnimatedElement variant="fadeInRight" delay={0.2}>
                <AnimatedCard hoverEffect="none" className="bg-black text-white p-8 rounded-lg shadow-lg h-full">
                <h3 className="text-2xl font-bold mb-6">Our Information</h3>
                <div className="space-y-6">
                    {[
                      {
                        icon: <MapPin size={20} />,
                        title: "Address",
                        content: "13, Gautam Vihar Society,\nGround Floor, Opposite Kirtisagar Flats,\nUsmanpura, Ahmedabad – 380013, Gujarat, India"
                      },
                      {
                        icon: <Phone size={20} />,
                        title: "Phone",
                        content: "+91 9898959159\n +91 8200469348"
                      },
                      {
                        icon: <Mail size={20} />,
                        title: "Email",
                        content: "vikalpa_inc@yahoo.co.in \n Ketanshah@vikalpaenterprise.in"
                      },
                      {
                        icon: <Clock size={20} />,
                        title: "Business Hours",
                        content: "Monday - Friday: 9:00 AM - 6:00 PM\nSaturday: 9:00 AM - 1:00 PM"
                      }
                    ].map((item, index) => (
                      <motion.div 
                        key={index}
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5, delay: 0.1 * index }}
                        viewport={{ once: true }}
                        className="flex items-start"
                      >
                    <div className="mr-4 mt-1 text-[#e7d9c2]">
                          {item.icon}
                    </div>
                    <div>
                          <h4 className="font-bold mb-1">{item.title}</h4>
                          <p className="text-neutral-300">{item.content.split('\n').map((line, i) => 
                            <span key={i}>{line}{i < item.content.split('\n').length - 1 && <br />}</span>
                          )}</p>
                    </div>
                      </motion.div>
                    ))}
                  </div>
                  
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: 0.5 }}
                    viewport={{ once: true }}
                    className="mt-8"
                  >
                    {/* <h4 className="font-bold mb-3">Connect With Us</h4> */}
                    <div className="flex space-x-4">
                      {[
                        // { icon: <FaFacebookF />, href: "#" },
                        // { icon: <FaTwitter />, href: "#" },
                        // { icon: <FaInstagram />, href: "#" },
                        // { icon: <FaLinkedinIn />, href: "#" }
                      ].map((item, index) => (
                        <motion.a 
                          key={index}
                          href={item.href} 
                          className="w-10 h-10 rounded-full bg-neutral-800 flex items-center justify-center hover:bg-[#e7d9c2] hover:text-black transition duration-300"
                          whileHover={{ scale: 1.1, backgroundColor: "#e7d9c2", color: "#000" }}
                          whileTap={{ scale: 0.95 }}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.6 + (index * 0.1) }}
                        >
                          {item.icon}
                        </motion.a>
                      ))}
                    </div>
                  </motion.div>
                </AnimatedCard>
              </AnimatedElement>
            </div>
            
            {/* Google Maps */}
            <AnimatedElement variant="fadeInUp" delay={0.4} className="mt-16">
              <motion.div 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
                viewport={{ once: true }}
                className="rounded-lg overflow-hidden shadow-lg h-[400px] relative"
              >
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.3065949034967!2d72.56817330974708!3d23.049218679068147!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e85ea129151e1%3A0x3e8b7ea0f482e92c!2sVikalpa%20Enterprise!5e0!3m2!1sen!2sin!4v1746119087783!5m2!1sen!2sin"
                  width="100%"
                  height="400"
                  style={{ border: 0 }}
                  allowFullScreen={true}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Vikalpa Enterprise Location"
                ></iframe>
              </motion.div>
            </AnimatedElement>
          </div>
        </section>
      </SectionFadeIn>
    </div>
  );
}
