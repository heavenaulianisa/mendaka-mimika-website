import { pgTable, text, serial, integer, boolean, timestamp } from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Village Leader
export const leaders = pgTable("leaders", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  position: text("position").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
});

export const insertLeaderSchema = createInsertSchema(leaders).omit({
  id: true,
});

// Tourism Spot
export const tourismSpots = pgTable("tourism_spots", {
  id: serial("id").primaryKey(),
  name: text("name").notNull(),
  description: text("description").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  location: text("location").notNull(),
  isPopular: boolean("is_popular").default(false),
});

export const insertTourismSpotSchema = createInsertSchema(tourismSpots).omit({
  id: true,
});

// News Article
export const articles = pgTable("articles", {
  id: serial("id").primaryKey(),
  title: text("title").notNull(),
  content: text("content").notNull(),
  summary: text("summary").notNull(),
  imageUrl: text("image_url").notNull(),
  category: text("category").notNull(),
  publishedAt: timestamp("published_at").notNull(),
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
});

// Gallery
export const galleryImages = pgTable("gallery_images", {
  id: serial("id").primaryKey(),
  imageUrl: text("image_url").notNull(),
  title: text("title").notNull(),
  category: text("category").notNull(),
});

export const insertGalleryImageSchema = createInsertSchema(galleryImages).omit({
  id: true,
});

// Village Data
export const villageData = pgTable("village_data", {
  id: serial("id").primaryKey(),
  category: text("category").notNull(),
  dataKey: text("data_key").notNull(),
  dataValue: text("data_value").notNull(),
  type: text("type").notNull().default("text"), // text, percentage, number
});

export const insertVillageDataSchema = createInsertSchema(villageData).omit({
  id: true,
});

// Define relations
export const leadersRelations = relations(leaders, ({ }) => ({
  // No relations for now
}));

export const tourismSpotsRelations = relations(tourismSpots, ({ }) => ({
  // No relations for now
}));

export const articlesRelations = relations(articles, ({ }) => ({
  // No relations for now
}));

export const galleryImagesRelations = relations(galleryImages, ({ }) => ({
  // No relations for now
}));

export const villageDataRelations = relations(villageData, ({ }) => ({
  // No relations for now
}));

// Export types
export type Leader = typeof leaders.$inferSelect;
export type InsertLeader = z.infer<typeof insertLeaderSchema>;

export type TourismSpot = typeof tourismSpots.$inferSelect;
export type InsertTourismSpot = z.infer<typeof insertTourismSpotSchema>;

export type Article = typeof articles.$inferSelect;
export type InsertArticle = z.infer<typeof insertArticleSchema>;

export type GalleryImage = typeof galleryImages.$inferSelect;
export type InsertGalleryImage = z.infer<typeof insertGalleryImageSchema>;

export type VillageData = typeof villageData.$inferSelect;
export type InsertVillageData = z.infer<typeof insertVillageDataSchema>;
