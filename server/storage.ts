import { 
  Leader, InsertLeader, leaders,
  TourismSpot, InsertTourismSpot, tourismSpots,
  Article, InsertArticle, articles,
  GalleryImage, InsertGalleryImage, galleryImages,
  VillageData, InsertVillageData, villageData,
  RTDemographics, InsertRTDemographics, rtDemographics
} from "../shared/schema";
import { db } from "./db";
import { eq, desc} from "drizzle-orm";

// Storage interface
export interface IStorage {
  // Leaders
  getLeaders(): Promise<Leader[]>;
  getLeader(id: number): Promise<Leader | undefined>;
  createLeader(leader: InsertLeader): Promise<{id: number}>;
  updateLeader(id: number, leader: Partial<InsertLeader>): Promise<Leader | undefined>;
  deleteLeader(id: number): Promise<boolean>;

  // Tourism Spots
  getTourismSpots(): Promise<TourismSpot[]>;
  getPopularTourismSpots(limit: number): Promise<TourismSpot[]>;
  getTourismSpot(id: number): Promise<TourismSpot | undefined>;
  createTourismSpot(spot: InsertTourismSpot): Promise<TourismSpot>;
  updateTourismSpot(id: number, updated: Partial<InsertTourismSpot>): Promise<TourismSpot | undefined>;
  deleteTourismSpot(id: number): Promise<boolean>;

  // Articles
  getArticles(): Promise<Article[]>;
  getRecentArticles(limit: number): Promise<Article[]>;
  getFeaturedArticle(): Promise<Article | undefined>;
  getArticle(id: number): Promise<Article | undefined>;
  getArticlesByCategory(category: string): Promise<Article[]>;
  createArticle(article: InsertArticle): Promise<Article>;
  updateArticle(id: number, article: Partial<InsertArticle>): Promise<Article | undefined>;
  deleteArticle(id: number): Promise<boolean>;

  // Gallery Images
  getGalleryImages(): Promise<GalleryImage[]>;
  getGalleryImagesByCategory(category: string): Promise<GalleryImage[]>;
  getGalleryImage(id: number): Promise<GalleryImage | undefined>;
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;
  updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage | undefined>;
  deleteGalleryImage(id: number): Promise<boolean>;

  // Village Data
  getVillageData(): Promise<VillageData[]>;
  getVillageDataByCategory(category: string): Promise<VillageData[]>;
  createVillageData(data: InsertVillageData): Promise<VillageData>;
  updateVillageData(id: number, data: Partial<InsertVillageData>): Promise<VillageData | undefined>;
  deleteVillageData(id: number): Promise<boolean>;

  // RT Demographics
  getRTDemographics(): Promise<RTDemographics[]>;
  getRTDemographicById(id: number): Promise<RTDemographics | undefined>;
  createRTDemographic(data: InsertRTDemographics): Promise<RTDemographics>;
  updateRTDemographic(id: number, data: Partial<InsertRTDemographics>): Promise<RTDemographics | undefined>;
  deleteRTDemographic(id: number): Promise<boolean>;
}

// Database Storage Implementation - ONLY IMPLEMENTATION
export class DatabaseStorage implements IStorage {
  // Leaders
  async getLeaders(): Promise<Leader[]> {
    return await db.select().from(leaders);
  }

  async getLeader(id: number): Promise<Leader | undefined> {
    const [leader] = await db.select().from(leaders).where(eq(leaders.id, id));
    return leader;
  }

  async createLeader(leader: InsertLeader): Promise<{id: number}> {
    const [newLeader] = await db.insert(leaders).values(leader).$returningId();
    return newLeader;
  }

  async updateLeader(id: number, leader: Partial<InsertLeader>): Promise<Leader | undefined> {
    await db.update(leaders).set(leader).where(eq(leaders.id, id));
    const [updatedLeader] = await db.select().from(leaders).where(eq(leaders.id, id));
    return updatedLeader;
  }

  async deleteLeader(id: number): Promise<boolean> {
    const before = await db.select().from(leaders).where(eq(leaders.id, id));
    await db.delete(leaders).where(eq(leaders.id, id));
    return before.length > 0;
  }

  // Tourism Spots
  async getTourismSpots(): Promise<TourismSpot[]> {
    return await db.select().from(tourismSpots);
  }

  async getPopularTourismSpots(limit: number): Promise<TourismSpot[]> {
    return await db
      .select()
      .from(tourismSpots)
      .where(eq(tourismSpots.isPopular, true))
      .limit(limit);
  }

  async getTourismSpot(id: number): Promise<TourismSpot | undefined> {
    const [spot] = await db.select().from(tourismSpots).where(eq(tourismSpots.id, id));
    return spot;
  }

  async createTourismSpot(spot: InsertTourismSpot): Promise<TourismSpot> {
    console.log('🗃️ Storage: Creating tourism spot with data:', JSON.stringify(spot, null, 2));
    console.log('🗃️ Storage: isPopular type:', typeof spot.isPopular, 'value:', spot.isPopular);
    
    // Ensure isPopular is properly converted to boolean for MySQL
    const spotData = {
      ...spot,
      isPopular: Boolean(spot.isPopular) // Convert to actual boolean
    };
    
    console.log('🗃️ Storage: After conversion - isPopular type:', typeof spotData.isPopular, 'value:', spotData.isPopular);
    
    const [result] = await db.insert(tourismSpots).values(spotData).$returningId();
    const [newSpot] = await db.select().from(tourismSpots).where(eq(tourismSpots.id, result.id));
    return newSpot;
  }

  async updateTourismSpot(id: number, updated: Partial<InsertTourismSpot>): Promise<TourismSpot | undefined> {
    // Ensure isPopular is properly converted to boolean for MySQL if it exists
    const updatedData = updated.isPopular !== undefined 
      ? { ...updated, isPopular: Boolean(updated.isPopular) }
      : updated;
      
    await db.update(tourismSpots).set(updatedData).where(eq(tourismSpots.id, id));
    const [spot] = await db.select().from(tourismSpots).where(eq(tourismSpots.id, id));
    return spot;
  }

  async deleteTourismSpot(id: number): Promise<boolean> {
    const before = await db.select().from(tourismSpots).where(eq(tourismSpots.id, id));
    await db.delete(tourismSpots).where(eq(tourismSpots.id, id));
    return before.length > 0;
  }

  // Articles
  async getArticles(): Promise<Article[]> {
    const results = await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt));
      

    return results.map((a) => ({
      ...a,
      publishedAt: a.publishedAt,
    })) as Article[];
  }

  async getRecentArticles(limit: number): Promise<Article[]> {
    const results = await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt))
      .limit(limit);

    return results.map((a) => ({
      ...a,
      publishedAt: a.publishedAt,
    })) as Article[];
  }

  async getFeaturedArticle(): Promise<Article | undefined> {
    const [article] = await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt))
      .limit(1);

    if (!article) return undefined;

    return {
      ...article,
      publishedAt: article.publishedAt,
    } as Article;
  }

  async getArticle(id: number): Promise<Article | undefined> {
    const [article] = await db
      .select()
      .from(articles)
      .where(eq(articles.id, id));

    if (!article) return undefined;

    return {
      ...article,
      publishedAt: article.publishedAt,
    };
  }

  async getArticlesByCategory(category: string): Promise<Article[]> {
    const results = await db
      .select()
      .from(articles)
      .where(eq(articles.category, category))
      .orderBy(desc(articles.publishedAt));

    return results.map((a) => ({
      ...a,
      publishedAt: a.publishedAt,
    }));
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    await db.insert(articles).values(article);
    // Ambil artikel terakhir berdasarkan ID terbesar
    const [newArticle] = await db.select().from(articles).orderBy(desc(articles.id)).limit(1);
    return newArticle;
  }

  async updateArticle(id: number, article: Partial<InsertArticle>): Promise<Article | undefined> {
    await db.update(articles).set(article).where(eq(articles.id, id));
    const [updated] = await db.select().from(articles).where(eq(articles.id, id));
    return updated ? { ...updated, publishedAt: updated.publishedAt } : undefined;
  }

  async deleteArticle(id: number): Promise<boolean> {
    // Delete and check if row existed
    const before = await db.select().from(articles).where(eq(articles.id, id));
    await db.delete(articles).where(eq(articles.id, id));
    return before.length > 0;
  }

  // Gallery Images
  async getGalleryImages(): Promise<GalleryImage[]> {
    return await db.select().from(galleryImages);
  }

  async getGalleryImagesByCategory(category: string): Promise<GalleryImage[]> {
    return await db
      .select()
      .from(galleryImages)
      .where(eq(galleryImages.category, category));
  }

  async getGalleryImage(id: number): Promise<GalleryImage | undefined> {
    const [image] = await db.select().from(galleryImages).where(eq(galleryImages.id, id));
    return image;
  }

  async createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage> {
    const [result] = await db.insert(galleryImages).values(image).$returningId();
    const [newImage] = await db.select().from(galleryImages).where(eq(galleryImages.id, result.id));
    return newImage;
  }

  async updateGalleryImage(id: number, image: Partial<InsertGalleryImage>): Promise<GalleryImage | undefined> {
    await db.update(galleryImages).set(image).where(eq(galleryImages.id, id));
    const [updatedImage] = await db.select().from(galleryImages).where(eq(galleryImages.id, id));
    return updatedImage;
  }

  async deleteGalleryImage(id: number): Promise<boolean> {
    const before = await db.select().from(galleryImages).where(eq(galleryImages.id, id));
    await db.delete(galleryImages).where(eq(galleryImages.id, id));
    return before.length > 0;
  }

  // Village Data
  async getVillageData(): Promise<VillageData[]> {
    return await db.select().from(villageData);
  }

  async getVillageDataByCategory(category: string): Promise<VillageData[]> {
    return await db
      .select()
      .from(villageData)
      .where(eq(villageData.category, category));
  }

  async createVillageData(data: InsertVillageData): Promise<VillageData> {
    const [result] = await db.insert(villageData).values(data).$returningId();
    const [newData] = await db.select().from(villageData).where(eq(villageData.id, result.id));
    return newData;
  }

  async updateVillageData(id: number, data: Partial<InsertVillageData>): Promise<VillageData | undefined> {
    await db.update(villageData).set(data).where(eq(villageData.id, id));
    const [updatedData] = await db.select().from(villageData).where(eq(villageData.id, id));
    return updatedData;
  }

  async deleteVillageData(id: number): Promise<boolean> {
    const before = await db.select().from(villageData).where(eq(villageData.id, id));
    await db.delete(villageData).where(eq(villageData.id, id));
    return before.length > 0;
  }

  // RT Demographics
  async getRTDemographics(): Promise<RTDemographics[]> {
    return await db.select().from(rtDemographics);
  }

  async getRTDemographicById(id: number): Promise<RTDemographics | undefined> {
    const result = await db.select().from(rtDemographics).where(eq(rtDemographics.id, id));
    return result[0];
  }

  async createRTDemographic(data: InsertRTDemographics): Promise<RTDemographics> {
    const result = await db.insert(rtDemographics).values(data).returning();
    return result[0];
  }

  async updateRTDemographic(id: number, data: Partial<InsertRTDemographics>): Promise<RTDemographics | undefined> {
    const result = await db.update(rtDemographics).set(data).where(eq(rtDemographics.id, id)).returning();
    return result[0];
  }

  async deleteRTDemographic(id: number): Promise<boolean> {
    const before = await db.select().from(rtDemographics).where(eq(rtDemographics.id, id));
    await db.delete(rtDemographics).where(eq(rtDemographics.id, id));
    return before.length > 0;
  }
}

// Use database storage
export const storage = new DatabaseStorage();
