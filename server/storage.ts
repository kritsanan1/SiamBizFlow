import { 
  users, posts, comments, pricingPages, lineNotifications, teamMembers,
  type User, type InsertUser, type Post, type InsertPost, 
  type Comment, type InsertComment, type PricingPage, type InsertPricingPage,
  type LineNotification, type InsertLineNotification, type TeamMember, type InsertTeamMember
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, and } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByUsername(username: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;
  
  // Posts
  getPosts(): Promise<Post[]>;
  getPost(id: string): Promise<Post | undefined>;
  createPost(post: InsertPost): Promise<Post>;
  updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined>;
  deletePost(id: string): Promise<boolean>;
  
  // Comments
  getComments(): Promise<Comment[]>;
  getCommentsByPost(postId: string): Promise<Comment[]>;
  createComment(comment: InsertComment): Promise<Comment>;
  updateComment(id: string, updates: Partial<Comment>): Promise<Comment | undefined>;
  
  // Pricing Pages
  getPricingPages(): Promise<PricingPage[]>;
  getPricingPage(id: string): Promise<PricingPage | undefined>;
  createPricingPage(page: InsertPricingPage): Promise<PricingPage>;
  updatePricingPage(id: string, updates: Partial<PricingPage>): Promise<PricingPage | undefined>;
  deletePricingPage(id: string): Promise<boolean>;
  
  // LINE Notifications
  getLineNotifications(): Promise<LineNotification[]>;
  createLineNotification(notification: InsertLineNotification): Promise<LineNotification>;
  updateLineNotification(id: string, updates: Partial<LineNotification>): Promise<LineNotification | undefined>;
  
  // Team Members
  getTeamMembers(): Promise<TeamMember[]>;
  getTeamMember(id: string): Promise<TeamMember | undefined>;
  createTeamMember(member: InsertTeamMember): Promise<TeamMember>;
  updateTeamMember(id: string, updates: Partial<TeamMember>): Promise<TeamMember | undefined>;
  deleteTeamMember(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  // Users
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByUsername(username: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.username, username));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db.insert(users).values(insertUser).returning();
    return user;
  }

  // Posts
  async getPosts(): Promise<Post[]> {
    return await db.select().from(posts).orderBy(desc(posts.createdAt));
  }

  async getPost(id: string): Promise<Post | undefined> {
    const [post] = await db.select().from(posts).where(eq(posts.id, id));
    return post || undefined;
  }

  async createPost(insertPost: InsertPost): Promise<Post> {
    const [post] = await db.insert(posts).values(insertPost).returning();
    return post;
  }

  async updatePost(id: string, updates: Partial<Post>): Promise<Post | undefined> {
    const [post] = await db.update(posts).set(updates).where(eq(posts.id, id)).returning();
    return post || undefined;
  }

  async deletePost(id: string): Promise<boolean> {
    const result = await db.delete(posts).where(eq(posts.id, id));
    return result.rowCount > 0;
  }

  // Comments
  async getComments(): Promise<Comment[]> {
    return await db.select().from(comments).orderBy(desc(comments.createdAt));
  }

  async getCommentsByPost(postId: string): Promise<Comment[]> {
    return await db.select().from(comments).where(eq(comments.postId, postId));
  }

  async createComment(insertComment: InsertComment): Promise<Comment> {
    const [comment] = await db.insert(comments).values(insertComment).returning();
    return comment;
  }

  async updateComment(id: string, updates: Partial<Comment>): Promise<Comment | undefined> {
    const [comment] = await db.update(comments).set(updates).where(eq(comments.id, id)).returning();
    return comment || undefined;
  }

  // Pricing Pages
  async getPricingPages(): Promise<PricingPage[]> {
    return await db.select().from(pricingPages).orderBy(desc(pricingPages.createdAt));
  }

  async getPricingPage(id: string): Promise<PricingPage | undefined> {
    const [page] = await db.select().from(pricingPages).where(eq(pricingPages.id, id));
    return page || undefined;
  }

  async createPricingPage(insertPage: InsertPricingPage): Promise<PricingPage> {
    const [page] = await db.insert(pricingPages).values(insertPage).returning();
    return page;
  }

  async updatePricingPage(id: string, updates: Partial<PricingPage>): Promise<PricingPage | undefined> {
    const [page] = await db.update(pricingPages).set(updates).where(eq(pricingPages.id, id)).returning();
    return page || undefined;
  }

  async deletePricingPage(id: string): Promise<boolean> {
    const result = await db.delete(pricingPages).where(eq(pricingPages.id, id));
    return result.rowCount > 0;
  }

  // LINE Notifications
  async getLineNotifications(): Promise<LineNotification[]> {
    return await db.select().from(lineNotifications).orderBy(desc(lineNotifications.createdAt));
  }

  async createLineNotification(insertNotification: InsertLineNotification): Promise<LineNotification> {
    const [notification] = await db.insert(lineNotifications).values(insertNotification).returning();
    return notification;
  }

  async updateLineNotification(id: string, updates: Partial<LineNotification>): Promise<LineNotification | undefined> {
    const [notification] = await db.update(lineNotifications).set(updates).where(eq(lineNotifications.id, id)).returning();
    return notification || undefined;
  }

  // Team Members
  async getTeamMembers(): Promise<TeamMember[]> {
    return await db.select().from(teamMembers).orderBy(desc(teamMembers.createdAt));
  }

  async getTeamMember(id: string): Promise<TeamMember | undefined> {
    const [member] = await db.select().from(teamMembers).where(eq(teamMembers.id, id));
    return member || undefined;
  }

  async createTeamMember(insertMember: InsertTeamMember): Promise<TeamMember> {
    const [member] = await db.insert(teamMembers).values(insertMember).returning();
    return member;
  }

  async updateTeamMember(id: string, updates: Partial<TeamMember>): Promise<TeamMember | undefined> {
    const [member] = await db.update(teamMembers).set(updates).where(eq(teamMembers.id, id)).returning();
    return member || undefined;
  }

  async deleteTeamMember(id: string): Promise<boolean> {
    const result = await db.delete(teamMembers).where(eq(teamMembers.id, id));
    return result.rowCount > 0;
  }
}

export const storage = new DatabaseStorage();
