import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { z } from "zod";

export async function registerRoutes(app: Express): Promise<Server> {
  // prefix all routes with /api
  const apiRouter = app.route('/api');
  
  // Leaders
  app.get('/api/leaders', async (req, res) => {
    try {
      const leaders = await storage.getLeaders();
      res.json(leaders);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch leaders' });
    }
  });

  app.get('/api/leaders/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const leader = await storage.getLeader(id);
      
      if (!leader) {
        return res.status(404).json({ message: 'Leader not found' });
      }
      
      res.json(leader);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch leader' });
    }
  });

  // Tourism Spots
  app.get('/api/tourism-spots', async (req, res) => {
    try {
      const spots = await storage.getTourismSpots();
      res.json(spots);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch tourism spots' });
    }
  });

  app.get('/api/tourism-spots/popular', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 6;
      const spots = await storage.getPopularTourismSpots(limit);
      res.json(spots);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch popular tourism spots' });
    }
  });

  app.get('/api/tourism-spots/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const spot = await storage.getTourismSpot(id);
      
      if (!spot) {
        return res.status(404).json({ message: 'Tourism spot not found' });
      }
      
      res.json(spot);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch tourism spot' });
    }
  });

  app.get('/api/tourism-spots/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const spots = await storage.getTourismSpotsByCategory(category);
      res.json(spots);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch tourism spots by category' });
    }
  });

  // Articles
  app.get('/api/articles', async (req, res) => {
    try {
      const articles = await storage.getArticles();
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch articles' });
    }
  });

  app.get('/api/articles/recent', async (req, res) => {
    try {
      const limit = req.query.limit ? parseInt(req.query.limit as string) : 4;
      const articles = await storage.getRecentArticles(limit);
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch recent articles' });
    }
  });

  app.get('/api/articles/featured', async (req, res) => {
    try {
      const article = await storage.getFeaturedArticle();
      
      if (!article) {
        return res.status(404).json({ message: 'No featured article found' });
      }
      
      res.json(article);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch featured article' });
    }
  });

  app.get('/api/articles/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const article = await storage.getArticle(id);
      
      if (!article) {
        return res.status(404).json({ message: 'Article not found' });
      }
      
      res.json(article);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch article' });
    }
  });

  app.get('/api/articles/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const articles = await storage.getArticlesByCategory(category);
      res.json(articles);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch articles by category' });
    }
  });

  // Gallery
  app.get('/api/gallery', async (req, res) => {
    try {
      const images = await storage.getGalleryImages();
      res.json(images);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch gallery images' });
    }
  });

  app.get('/api/gallery/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const images = await storage.getGalleryImagesByCategory(category);
      res.json(images);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch gallery images by category' });
    }
  });

  app.get('/api/gallery/:id', async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const image = await storage.getGalleryImage(id);
      
      if (!image) {
        return res.status(404).json({ message: 'Gallery image not found' });
      }
      
      res.json(image);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch gallery image' });
    }
  });

  // Village Data
  app.get('/api/village-data', async (req, res) => {
    try {
      const data = await storage.getVillageData();
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch village data' });
    }
  });

  app.get('/api/village-data/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const data = await storage.getVillageDataByCategory(category);
      res.json(data);
    } catch (error) {
      res.status(500).json({ message: 'Failed to fetch village data by category' });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
