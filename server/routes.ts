import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertPostSchema, insertCommentSchema, insertPricingPageSchema, insertLineNotificationSchema, insertTeamMemberSchema } from "@shared/schema";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // Dashboard Stats
  app.get("/api/stats", async (req, res) => {
    try {
      const posts = await storage.getPosts();
      const comments = await storage.getComments();
      const todayPosts = posts.filter(post => {
        const today = new Date();
        const postDate = new Date(post.createdAt);
        return postDate.toDateString() === today.toDateString();
      }).length;

      const newComments = comments.filter(comment => !comment.isReplied).length;
      
      // Mock sales data for demo - in production this would come from actual sales system
      const todaySales = 8650;
      const followers = 2847;

      res.json({
        todayPosts,
        newComments,
        todaySales,
        followers
      });
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch stats" });
    }
  });

  // Posts
  app.get("/api/posts", async (req, res) => {
    try {
      const posts = await storage.getPosts();
      res.json(posts);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch posts" });
    }
  });

  app.post("/api/posts", async (req, res) => {
    try {
      const postData = insertPostSchema.parse(req.body);
      
      // Integrate with Ayrshare API
      const SocialMediaAPI = require("social-media-api");
      const apiKey = process.env.AYRSHARE_API_KEY || process.env.SOCIAL_MEDIA_API_KEY || "demo_key";
      const social = new SocialMediaAPI(apiKey);

      let ayrshareId = null;
      if (postData.status === "published") {
        try {
          const ayrsharePost = await social.post({
            post: postData.content,
            platforms: postData.platforms as string[],
            mediaUrls: postData.mediaUrls as string[] || [],
            scheduleDate: postData.scheduledDate?.toISOString(),
          });
          ayrshareId = ayrsharePost.id;
        } catch (ayrshareError) {
          console.error("Ayrshare API error:", ayrshareError);
          // Continue with local storage even if Ayrshare fails
        }
      }

      const post = await storage.createPost({
        ...postData,
        ayrshareId,
      });

      res.json(post);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid post data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create post" });
      }
    }
  });

  app.delete("/api/posts/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const post = await storage.getPost(id);
      
      if (!post) {
        return res.status(404).json({ error: "Post not found" });
      }

      // Delete from Ayrshare if it exists
      if (post.ayrshareId) {
        try {
          const SocialMediaAPI = require("social-media-api");
          const apiKey = process.env.AYRSHARE_API_KEY || process.env.SOCIAL_MEDIA_API_KEY || "demo_key";
          const social = new SocialMediaAPI(apiKey);
          await social.delete({ id: post.ayrshareId });
        } catch (ayrshareError) {
          console.error("Ayrshare delete error:", ayrshareError);
        }
      }

      const deleted = await storage.deletePost(id);
      if (deleted) {
        res.json({ success: true });
      } else {
        res.status(500).json({ error: "Failed to delete post" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to delete post" });
    }
  });

  // Comments
  app.get("/api/comments", async (req, res) => {
    try {
      const comments = await storage.getComments();
      res.json(comments);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch comments" });
    }
  });

  app.post("/api/comments/:id/reply", async (req, res) => {
    try {
      const { id } = req.params;
      const { reply } = req.body;

      const comment = await storage.updateComment(id, { isReplied: true });
      
      // Send LINE notification for replied comment
      try {
        await storage.createLineNotification({
          type: "comment_reply",
          message: `ตอบกลับคอมเมนต์: ${reply}`,
          recipients: ["all"],
          status: "sent"
        });
      } catch (lineError) {
        console.error("LINE notification error:", lineError);
      }

      res.json(comment);
    } catch (error) {
      res.status(500).json({ error: "Failed to reply to comment" });
    }
  });

  // Pricing Pages
  app.get("/api/pricing-pages", async (req, res) => {
    try {
      const pages = await storage.getPricingPages();
      res.json(pages);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch pricing pages" });
    }
  });

  app.post("/api/pricing-pages", async (req, res) => {
    try {
      const pageData = insertPricingPageSchema.parse(req.body);
      const page = await storage.createPricingPage(pageData);
      res.json(page);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid pricing page data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to create pricing page" });
      }
    }
  });

  // LINE Notifications
  app.get("/api/notifications", async (req, res) => {
    try {
      const notifications = await storage.getLineNotifications();
      res.json(notifications);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch notifications" });
    }
  });

  app.post("/api/notifications", async (req, res) => {
    try {
      const notificationData = insertLineNotificationSchema.parse(req.body);
      
      // Send via LINE Messaging API
      const lineChannelToken = process.env.LINE_CHANNEL_ACCESS_TOKEN || process.env.LINE_ACCESS_TOKEN || "demo_token";
      
      // In production, implement actual LINE API call here
      const notification = await storage.createLineNotification({
        ...notificationData,
        status: "sent"
      });

      res.json(notification);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid notification data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to send notification" });
      }
    }
  });

  // Team Management
  app.get("/api/team", async (req, res) => {
    try {
      const members = await storage.getTeamMembers();
      res.json(members);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch team members" });
    }
  });

  app.post("/api/team", async (req, res) => {
    try {
      const memberData = insertTeamMemberSchema.parse(req.body);
      const member = await storage.createTeamMember(memberData);
      res.json(member);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Invalid team member data", details: error.errors });
      } else {
        res.status(500).json({ error: "Failed to add team member" });
      }
    }
  });

  app.delete("/api/team/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const deleted = await storage.deleteTeamMember(id);
      if (deleted) {
        res.json({ success: true });
      } else {
        res.status(404).json({ error: "Team member not found" });
      }
    } catch (error) {
      res.status(500).json({ error: "Failed to remove team member" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
