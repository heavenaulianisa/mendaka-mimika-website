import { mysqlTable, varchar, int, boolean, timestamp } from "drizzle-orm/mysql-core";
import { relations } from "drizzle-orm";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Village Leader
export const leaders = mysqlTable("leaders", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  position: varchar("position", { length: 255 }).notNull(),
  description: varchar("description", { length: 1000 }).notNull(),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
});

export const insertLeaderSchema = createInsertSchema(leaders).omit({
  id: true,
});

// Tourism Spot
export const tourismSpots = mysqlTable("tourism_spots", {
  id: int("id").primaryKey().autoincrement(),
  name: varchar("name", { length: 255 }).notNull(),
  description: varchar("description", { length: 1000 }).notNull(),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
  location: varchar("location", { length: 255 }).notNull(),
  isPopular: boolean("isPopular").default(false),
});

export const insertTourismSpotSchema = createInsertSchema(tourismSpots).omit({
  id: true,
});

// News Article
export const articles = mysqlTable("articles", {
  id: int("id").primaryKey().autoincrement(),
  title: varchar("title", { length: 255 }).notNull(),
  content: varchar("content", { length: 5000 }).notNull(),
  summary: varchar("summary", { length: 1000 }).notNull(),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
  writer: varchar("writer", { length: 100 }).notNull(),
  publishedAt: timestamp("publishedAt").notNull(),
});

export const insertArticleSchema = createInsertSchema(articles).omit({
  id: true,
});

// Gallery
export const galleryImages = mysqlTable("gallery_images", {
  id: int("id").primaryKey().autoincrement(),
  imageUrl: varchar("imageUrl", { length: 255 }).notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  category: varchar("category", { length: 255 }).notNull(),
});

export const insertGalleryImageSchema = createInsertSchema(galleryImages).omit({
  id: true,
});

// Village Data
export const villageData = mysqlTable("village_data", {
  id: int("id").primaryKey().autoincrement(),
  category: varchar("category", { length: 255 }).notNull(),
  sub_category: varchar("sub_category", { length: 255 }).notNull(),
  dataKey: varchar("dataKey", { length: 255 }).notNull(),
  dataValue: varchar("dataValue", { length: 1000 }).notNull(),
  type: varchar("type", { length: 50 }).notNull().default("text"), // text, percentage, number
});

export const insertVillageDataSchema = createInsertSchema(villageData).omit({
  id: true,
});

// RT Demographics (Demographic data by RT - Rukun Tetangga)
export const rtDemographics = mysqlTable("rt_demographics", {
  id: int("id").primaryKey().autoincrement(),
  rtNumber: varchar("rt_number", { length: 10 }).notNull(), // RT 01, RT 02, etc.
  rtName: varchar("rt_name", { length: 255 }).notNull(), // Nama RT atau deskripsi area
  jumlahKK: int("jumlah_kk").notNull(), // Jumlah Kepala Keluarga
  jumlahWarga: int("jumlah_warga").notNull(), // Jumlah total warga di RT ini
  ketuaRT: varchar("ketua_rt", { length: 255 }).notNull(), // Nama Ketua RT
  contactRT: varchar("contact_rt", { length: 50 }), // Nomor telepon ketua RT
  alamatArea: varchar("alamat_area", { length: 500 }), // Deskripsi area/wilayah RT
  lastUpdated: timestamp("last_updated").notNull().defaultNow(),
});

export const insertRTDemographicsSchema = createInsertSchema(rtDemographics).omit({
  id: true,
  lastUpdated: true,
});

// Define relations
export const leadersRelations = relations(leaders, ({ }) => ({}));
export const tourismSpotsRelations = relations(tourismSpots, ({ }) => ({}));
export const articlesRelations = relations(articles, ({ }) => ({}));
export const galleryImagesRelations = relations(galleryImages, ({ }) => ({}));
export const villageDataRelations = relations(villageData, ({ }) => ({}));
export const rtDemographicsRelations = relations(rtDemographics, ({ }) => ({}));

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

export type RTDemographics = typeof rtDemographics.$inferSelect;
export type InsertRTDemographics = z.infer<typeof insertRTDemographicsSchema>;
