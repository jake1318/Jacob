import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCaseStudySchema } from "@shared/schema";
import { getUncachableResendClient } from "./resend";
import { z, ZodError } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Case Studies
  app.get("/api/case-studies", async (req, res) => {
    try {
      const studies = await storage.getAllCaseStudies();
      res.json(studies);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case studies" });
    }
  });

  app.get("/api/case-studies/:slug", async (req, res) => {
    try {
      const study = await storage.getCaseStudy(req.params.slug);
      if (!study) {
        return res.status(404).json({ error: "Case study not found" });
      }
      res.json(study);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch case study" });
    }
  });

  app.post("/api/case-studies", async (req, res) => {
    try {
      const data = insertCaseStudySchema.parse(req.body);
      const study = await storage.createCaseStudy(data);
      res.status(201).json(study);
    } catch (error) {
      res.status(400).json({ error: "Invalid case study data" });
    }
  });

  const contactFormSchema = z.object({
    name: z.string().min(1, "Name is required"),
    email: z.string().email("Valid email is required"),
    message: z.string().min(10, "Message must be at least 10 characters")
  });

  app.post("/api/contact", async (req, res) => {
    try {
      const data = contactFormSchema.parse(req.body);
      
      const { client, fromEmail } = await getUncachableResendClient();
      
      const escapeHtml = (text: string) => {
        const map: Record<string, string> = {
          '&': '&amp;',
          '<': '&lt;',
          '>': '&gt;',
          '"': '&quot;',
          "'": '&#039;'
        };
        return text.replace(/[&<>"']/g, (m) => map[m]);
      };

      const escapedName = escapeHtml(data.name);
      const escapedEmail = escapeHtml(data.email);
      const escapedMessage = escapeHtml(data.message).replace(/\n/g, '<br>');
      
      await client.emails.send({
        from: fromEmail,
        to: "jake13189@gmail.com",
        replyTo: data.email,
        subject: `Portfolio Contact: ${escapedName}`,
        html: `
          <h2>New Contact Form Submission</h2>
          <p><strong>From:</strong> ${escapedName}</p>
          <p><strong>Email:</strong> ${escapedEmail}</p>
          <p><strong>Message:</strong></p>
          <p>${escapedMessage}</p>
        `
      });

      res.json({ success: true, message: "Email sent successfully" });
    } catch (error) {
      if (error instanceof ZodError) {
        return res.status(400).json({ 
          error: "Invalid form data", 
          details: error.errors 
        });
      }
      console.error("Contact form error:", error);
      res.status(500).json({ error: "Failed to send message" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
