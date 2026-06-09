import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form API endpoint
  app.post('/api/contact', async (req, res) => {
    try {
      const { name, email, phone, subject, message } = req.body;
      
      // Validate required fields
      if (!name || !email || !subject || !message) {
        return res.status(400).json({ message: 'Missing required fields' });
      }
      
      // In a real app, we'd save to a database or send an email
      // For this demo, we'll just return success
      
      return res.status(200).json({ 
        success: true, 
        message: 'Contact form submitted successfully' 
      });
    } catch (error) {
      console.error('Contact form error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'An error occurred while processing your request' 
      });
    }
  });

  // Newsletter subscription endpoint
  app.post('/api/newsletter', async (req, res) => {
    try {
      const { email } = req.body;
      
      if (!email) {
        return res.status(400).json({ message: 'Email is required' });
      }
      
      // In a real app, we'd save to a database or use an email service
      // For this demo, we'll just return success
      
      return res.status(200).json({ 
        success: true, 
        message: 'Subscribed to newsletter successfully' 
      });
    } catch (error) {
      console.error('Newsletter subscription error:', error);
      return res.status(500).json({ 
        success: false, 
        message: 'An error occurred while processing your subscription' 
      });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
