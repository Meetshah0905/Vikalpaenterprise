import SectionFadeIn from "@/components/ui/SectionFadeIn";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useState, useEffect, useRef } from "react";
import { useLocation } from "wouter";
import emailjs, { EmailJSResponseStatus } from '@emailjs/browser';

export default function GetInTouchPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [productType, setProductType] = useState("");
  const [fileAttached, setFileAttached] = useState(false);
  const [fileInfo, setFileInfo] = useState<string | null>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [location] = useLocation();

  // Parse query parameters to pre-select product type based on the source page
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const product = params.get('product');
    
    if (product) {
      setProductType(product);
    }
  }, [location]);

  // Initialize EmailJS
  useEffect(() => {
    emailjs.init("Rr8tQxsIq8lLxBtL5");
  }, []);

  // Add image compression functions
  // Function to check if file is an image
  const isImageFile = (file: File): boolean => {
    return file.type.startsWith('image/');
  };

  // Function to compress image before converting to base64
  const compressImage = (file: File, maxWidth = 800, quality = 0.7): Promise<Blob> => {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onload = (event) => {
        const img = new Image();
        img.src = event.target?.result as string;
        img.onload = () => {
          const canvas = document.createElement('canvas');
          let width = img.width;
          let height = img.height;
          
          // Calculate new dimensions if needed
          if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
          }
          
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          ctx?.drawImage(img, 0, 0, width, height);
          
          // Convert to blob with compression
          canvas.toBlob(
            (blob) => {
              if (blob) {
                resolve(blob);
              } else {
                reject(new Error('Canvas to Blob conversion failed'));
              }
            },
            file.type,
            quality
          );
        };
        img.onerror = () => {
          reject(new Error('Error loading image'));
        };
      };
      reader.onerror = () => {
        reject(new Error('Error reading file'));
      };
    });
  };

  // Function to convert file to base64 with potential compression
  const processFileForUpload = async (file: File): Promise<{ data: string, size: number }> => {
    let processedFile = file;
    
    // Compress if it's an image
    if (isImageFile(file)) {
      try {
        const compressedBlob = await compressImage(file);
        processedFile = new File([compressedBlob], file.name, { type: file.type });
        console.log(`Image compressed from ${(file.size/1024).toFixed(1)}KB to ${(processedFile.size/1024).toFixed(1)}KB`);
      } catch (error) {
        console.error('Image compression failed:', error);
        // Fall back to original file if compression fails
      }
    }
    
    // Convert to base64
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.readAsDataURL(processedFile);
      reader.onload = () => resolve({ 
        data: reader.result as string,
        size: processedFile.size
      });
      reader.onerror = error => reject(error);
    });
  };

  // Update file change handler to show potential compression info
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // Check file size - Free tier EmailJS has a 500KB attachment limit
      const MAX_FILE_SIZE = 500 * 1024; // 500KB limit (we'll compress images)
      
      if (file.size > MAX_FILE_SIZE && !isImageFile(file)) {
        setStatusMessage(`File too large (${(file.size/1024).toFixed(1)}KB). Maximum size is 500KB.`);
        setStatusType("error");
        // Reset file input
        if (fileInputRef.current) fileInputRef.current.value = '';
        return;
      }
      
      // For large images, tell user we'll compress
      if (file.size > MAX_FILE_SIZE && isImageFile(file)) {
        setStatusMessage(`Large image will be compressed before sending.`);
        setStatusType("success");
      }
      
      setFileAttached(true);
      setFileInfo(`${file.name} (${(file.size / 1024).toFixed(1)}KB${isImageFile(file) && file.size > 200*1024 ? ", will be compressed" : ""})`);
    } else {
      setFileAttached(false);
      setFileInfo(null);
      setStatusMessage("");
      setStatusType("");
    }
  };

  // Update handleSubmit to use the new processing function
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    
    if (!formRef.current) return;
    
    setIsSubmitting(true);
    setStatusMessage("");
    setStatusType("");

    try {
      // Generate random contact number for reference
      const contactNumber = Math.floor(Math.random() * 1000000);
      
      // Set the contact number in a hidden field
      const hiddenInput = document.createElement('input');
      hiddenInput.type = 'hidden';
      hiddenInput.name = 'contact_number';
      hiddenInput.value = contactNumber.toString();
      formRef.current.appendChild(hiddenInput);
      
      // File attachment handling removed - not supported in free tier
      
      // Send form with EmailJS
      await emailjs.sendForm(
        'service_l6byooy',
        'template_5yx278v',
        formRef.current,
        'Rr8tQxsIq8lLxBtL5'
      )
      .then((result: EmailJSResponseStatus) => {
        setStatusMessage("Your quote request has been sent successfully!");
        setStatusType("success");
        formRef.current?.reset();
    setTimeout(() => setIsSubmitting(false), 1000);
      })
      .catch((error: any) => {
        console.error('EmailJS Error:', error);
        setStatusMessage(`Failed to send message: ${error.text || "Unknown error"}`);
        setStatusType("error");
        setIsSubmitting(false);
      })
      .finally(() => {
        // Remove the temporary hidden inputs
        const tempInputs = formRef.current?.querySelectorAll('input[type="hidden"]');
        tempInputs?.forEach(input => {
          if (input.parentNode) {
            input.parentNode.removeChild(input);
          }
        });
      });
    } catch (error) {
      console.error('Form submission error:', error);
      setStatusMessage("An unexpected error occurred. Please try again.");
      setStatusType("error");
      setIsSubmitting(false);
    }
  }

  return (
    <div className="pt-8">
      <SectionFadeIn>
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 md:px-8 max-w-6xl">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Project Inquiry Form */}
              <div>
                <h3 className="text-2xl font-bold mb-6">Tell Us About Your Project</h3>
                
                {statusMessage && (
                  <div className={`mb-4 p-3 rounded ${statusType === "success" ? "bg-green-100 text-green-800" : "bg-red-100 text-red-800"}`}>
                    {statusMessage}
                  </div>
                )}
                
                <form ref={formRef} onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Name" name="user_name" required />
                    <Input placeholder="Email" type="email" name="user_email" required />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Phone" name="phone" />
                    <Input placeholder="Company" name="company" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <select 
                      className="border rounded-md px-3 py-2 w-full" 
                      required
                      name="product_type"
                      value={productType}
                      onChange={(e) => setProductType(e.target.value)}
                    >
                      <option value="">Select Product Type</option>
                      <option value="Woven Labels">Woven Labels</option>
                      <option value="Printed Labels">Printed Labels</option>
                      <option value="Other">Other</option>
                    </select>
                    <select className="border rounded-md px-3 py-2 w-full" required name="material_type">
                      <option value="">Select Material Type</option>
                      <option>Damask</option>
                      <option>Satin</option>
                      <option>Taffeta</option>
                      <option>Other</option>
                    </select>
                  </div>
                  <Input placeholder="Quantity" type="number" min="1" name="quantity" />
                  <Textarea placeholder="Project Description" className="min-h-[80px]" required name="project_description" />
                  <Textarea placeholder="Additional Specifications (Optional)" className="min-h-[60px]" name="additional_specs" />
                  
                  <div className="space-y-2">
                    <label className="flex items-center gap-2">
                      <input type="checkbox" required name="terms_agreement" />
                      I agree to the terms and conditions
                    </label>
                    <label className="flex items-center gap-2">
                      <input type="checkbox" name="newsletter_subscribe" />
                      Subscribe to our newsletter for updates and promotions
                    </label>
                  </div>
                  <div>
                    <label className="block mb-1 font-medium text-gray-500">Attachments</label>
                    <div className="text-sm text-neutral-600 border p-3 rounded bg-gray-50">
                      {/* <p>File attachments are currently unavailable.</p> */}
                      <p className="text-xs text-neutral-500 mt-1">
                        Please email your files directly to <strong>vikalpa_inc@yahoo.co.in</strong> with your name as reference.
                      </p>
                    </div>
                  </div>
                  <Button type="submit" className="w-full bg-black hover:bg-gray-900 text-white font-medium py-3 px-6 rounded-md transition duration-300 shadow-lg" disabled={isSubmitting}>
                    {isSubmitting ? "Submitting..." : "Request Quote"}
                  </Button>
                </form>
              </div>
              {/* Video Section */}
              <div className="bg-black p-8 rounded-lg shadow-lg flex flex-col items-center justify-center">
                <video
                  src="/media/videoprofessional.mp4"
                  autoPlay
                  loop
                  muted
                  playsInline
                  className="w-full h-full object-cover rounded-lg"
                  style={{ aspectRatio: '16/9', maxHeight: '480px', background: 'black' }}
                />
              </div>
              {/* Contact Info Section */}
              <div className="bg-white p-8 rounded-lg shadow-lg mt-8">
                <h3 className="text-2xl font-bold mb-4">Contact Person</h3>
                <p className="mb-2"><strong>Ketan Shah</strong></p>
                <p className="mb-2">+91 98989 59159</p>
                <p className="mb-2">+91 8200469348</p>
                <p className="mb-2">📧 vikalpa_inc@yahoo.co.in</p>
                <p className="mb-2">📍 13, Gautam Vihar Society,<br />Ground Floor, Opposite Kirtisagar Flats,<br />Usmanpura, Ahmedabad – 380013, Gujarat, India</p>
              </div>
            </div>
          </div>
        </section>
      </SectionFadeIn>
    </div>
  );
} 