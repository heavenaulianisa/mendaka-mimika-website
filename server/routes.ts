import express, { Express, Request, Response } from 'express';
import { createServer } from 'http';
import { storage } from './storage';
import { z } from 'zod';

// Schema Zod untuk validasi ID
const idSchema = z.number().int().positive();

// Schema untuk validasi input Article
const articleSchema = z.object({
  title: z.string().min(1, "Judul harus diisi"),
  content: z.string().min(10, "Konten minimal 10 karakter"),
  summary: z.string().min(10, "Ringkasan minimal 10 karakter"),
  imageUrl: z.string().url("Harus berupa URL yang valid"),
  category: z.string().min(1, "Kategori harus diisi"),
  writer: z.string().min(1, "Penulis harus diisi").default("Admin"),
  publishedAt: z.union([
    z.date(),
    z.string().datetime({ message: "Format tanggal tidak valid" }),
  ]),
});

// Schema untuk validasi input Gallery
const gallerySchema = z.object({
  imageUrl: z.string().url("Harus berupa URL yang valid"),
  title: z.string().min(1, "Judul harus diisi"),
  category: z.string().min(1, "Kategori harus diisi"),
});

// Schema untuk validasi input Village Data
const villageDataSchema = z.object({
  type: z.string().min(1, "Tipe harus diisi"),
  category: z.string().min(1, "Kategori harus diisi"),
  sub_category: z.string().min(1, "Sub kategori harus diisi"),
  dataKey: z.string().min(1, "Nama data harus diisi"),
  dataValue: z.string().min(1, "Nilai data harus diisi"),
});

// Schema untuk validasi input RT Demographics
const rtDemographicsSchema = z.object({
  rtNumber: z.string().min(1, "Nomor RT harus diisi"),
  rtName: z.string().min(1, "Nama RT harus diisi"),
  jumlahKK: z.number().int().positive("Jumlah KK harus bilangan positif"),
  jumlahWarga: z.number().int().positive("Jumlah warga harus bilangan positif"),
  ketuaRT: z.string().min(1, "Nama ketua RT harus diisi"),
  contactRT: z.string().optional(),
  alamatArea: z.string().optional(),
});

// Schema untuk validasi input Tourism Spots
const tourismSpotSchema = z.object({
  name: z.string().min(1, "Nama destinasi harus diisi"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  imageUrl: z.string().url("Harus berupa URL yang valid"),
  category: z.string().min(1, "Kategori harus diisi"),
  location: z.string().min(1, "Lokasi harus diisi"),
  isPopular: z.union([
    z.boolean(),
    z.string().transform((val) => val === 'true' || val === '1'),
    z.number().transform((val) => val === 1)
  ]).default(false),
});

// Schema untuk validasi input Leaders
const leaderSchema = z.object({
  name: z.string().min(1, "Nama pemimpin harus diisi"),
  position: z.string().min(1, "Jabatan harus diisi"),
  description: z.string().min(10, "Deskripsi minimal 10 karakter"),
  imageUrl: z.string().url("Harus berupa URL yang valid"),
});

export async function registerRoutes(app: Express) {
  const apiRouter = express.Router();
  app.use('/api', apiRouter);

  // Middleware untuk parsing JSON
  app.use(express.json());

  // Helper untuk mengirim response error
  const sendError = (res: Response, status: number, message: string) => {
    return res.status(status).json({ message });
  };

  // Simple endpoint to test server
  apiRouter.get('/health', (req: Request, res: Response) => {
    res.json({ status: 'OK', message: 'Server is running' });
  });

  // ────────────────────────────────────────
  // 🔹 Routes for Leaders
  // ────────────────────────────────────────
  apiRouter.get('/leaders', async (req, res) => {
    try {
      const leaders = await storage.getLeaders();
      res.json(leaders);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data pemimpin');
    }
  });

  apiRouter.get('/leaders/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const leader = await storage.getLeader(id);
      if (!leader) return sendError(res, 404, 'Pemimpin tidak ditemukan');
      res.json(leader);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data pemimpin');
    }
  });

  // ────────────────────────────────────────
  // 🏞️ Routes for Tourism Spots
  // ────────────────────────────────────────
  apiRouter.get('/tourism-spots', async (req, res) => {
    try {
      const spots = await storage.getTourismSpots();
      res.json(spots);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil destinasi wisata');
    }
  });

  apiRouter.get('/tourism-spots/popular', async (req, res) => {
    const limit = parseInt(req.query.limit as string) || 6;
    if (isNaN(limit) || limit <= 0) return sendError(res, 400, 'Limit tidak valid');
    try {
      const spots = await storage.getPopularTourismSpots(limit);
      res.json(spots);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil destinasi wisata populer');
    }
  });

  apiRouter.get('/tourism-spots/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const spot = await storage.getTourismSpot(id);
      if (!spot) return sendError(res, 404, 'Destinasi wisata tidak ditemukan');
      res.json(spot);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil destinasi wisata');
    }
  });

  // ────────────────────────────────────────
  // 📝 Routes for Articles (CRUD)
  // ────────────────────────────────────────
  apiRouter.get('/articles', async (req, res) => {
    try {
      const articles = await storage.getArticles();
      res.json(articles);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil daftar artikel');
    }
  });

  apiRouter.get('/articles/recent', async (req, res) => {
    const limit = parseInt(req.query.limit as string) || 4;
    if (isNaN(limit) || limit <= 0) return sendError(res, 400, 'Limit tidak valid');
    try {
      const articles = await storage.getRecentArticles(limit);
      res.json(articles);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil artikel terbaru');
    }
  });

  apiRouter.get('/articles/featured', async (req, res) => {
    try {
      const article = await storage.getFeaturedArticle();
      if (!article) return sendError(res, 404, 'Artikel unggulan tidak ditemukan');
      res.json(article);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil artikel unggulan');
    }
  });

  apiRouter.get('/articles/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const article = await storage.getArticle(id);
      if (!article) return sendError(res, 404, 'Artikel tidak ditemukan');
      res.json(article);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil artikel');
    }
  });

  apiRouter.get('/articles/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const articles = await storage.getArticlesByCategory(category);
      res.json(articles);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil artikel berdasarkan kategori');
    }
  });

  apiRouter.post('/articles', async (req, res) => {
    try {
      const parsed = articleSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.message);
      }

      // Tambahkan writer default jika tidak ada
      const newArticle = {
        ...parsed.data,
        writer: req.body.writer || "Admin",
        publishedAt: new Date(parsed.data.publishedAt),
      };

      await storage.createArticle(newArticle);
      res.status(201).json({ message: 'Artikel berhasil dibuat' });
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal membuat artikel');
    }
  });

  apiRouter.put('/articles/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));

      const parsed = articleSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.message);
      }

      const updatedData = {
        ...parsed.data,
        publishedAt: parsed.data.publishedAt ? new Date(parsed.data.publishedAt) : undefined,
      };

      const result = await storage.updateArticle(id, updatedData);
      if (!result) return sendError(res, 404, 'Artikel tidak ditemukan');

      res.json({ message: 'Artikel berhasil diperbarui' });
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal memperbarui artikel');
    }
  });

  apiRouter.delete('/articles/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const result = await storage.deleteArticle(id);
      if (!result) return sendError(res, 404, 'Artikel tidak ditemukan');
      res.json({ message: 'Artikel berhasil dihapus' });
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal menghapus artikel');
    }
  });

  // ────────────────────────────────────────
  // 🖼️ Routes for Gallery
  // ────────────────────────────────────────
  apiRouter.get('/gallery', async (req, res) => {
    try {
      const images = await storage.getGalleryImages();
      res.json(images);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil gambar galeri');
    }
  });

  apiRouter.get('/gallery/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const images = await storage.getGalleryImagesByCategory(category);
      res.json(images);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil gambar galeri berdasarkan kategori');
    }
  });

  apiRouter.get('/gallery/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const image = await storage.getGalleryImage(id);
      if (!image) return sendError(res, 404, 'Gambar galeri tidak ditemukan');
      res.json(image);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil gambar galeri');
    }
  });

  // POST /gallery - Create new gallery image
  apiRouter.post('/gallery', async (req, res) => {
    try {
      const parsed = gallerySchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const newImage = await storage.createGalleryImage(parsed.data);
      res.status(201).json(newImage);
    } catch (error) {
      console.error('Error creating gallery image:', error);
      sendError(res, 500, 'Gagal membuat gambar galeri');
    }
  });

  // PUT /gallery/:id - Update gallery image
  apiRouter.put('/gallery/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const parsed = gallerySchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const updatedImage = await storage.updateGalleryImage(id, parsed.data);
      if (!updatedImage) {
        return sendError(res, 404, 'Gambar galeri tidak ditemukan');
      }

      res.json(updatedImage);
    } catch (error) {
      console.error('Error updating gallery image:', error);
      sendError(res, 500, 'Gagal memperbarui gambar galeri');
    }
  });

  // DELETE /gallery/:id - Delete gallery image
  apiRouter.delete('/gallery/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const success = await storage.deleteGalleryImage(id);

      if (!success) {
        return sendError(res, 404, 'Gambar galeri tidak ditemukan');
      }

      res.json({ message: 'Gambar galeri berhasil dihapus' });
    } catch (error) {
      console.error('Error deleting gallery image:', error);
      sendError(res, 500, 'Gagal menghapus gambar galeri');
    }
  });

  // ────────────────────────────────────────
  // 🏘️ Routes for Village Data
  // ────────────────────────────────────────
  apiRouter.get('/village-data', async (req, res) => {
    try {
      const data = await storage.getVillageData();
      res.json(data);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data desa');
    }
  });

  apiRouter.get('/village-data/category/:category', async (req, res) => {
    try {
      const category = req.params.category;
      const data = await storage.getVillageDataByCategory(category);
      res.json(data);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data desa berdasarkan kategori');
    }
  });

  // POST /village-data - Create new village data
  apiRouter.post('/village-data', async (req, res) => {
    try {
      const parsed = villageDataSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const newData = await storage.createVillageData(parsed.data);
      res.status(201).json(newData);
    } catch (error) {
      console.error('Error creating village data:', error);
      sendError(res, 500, 'Gagal membuat data desa');
    }
  });

  // PUT /village-data/:id - Update village data
  apiRouter.put('/village-data/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const parsed = villageDataSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const result = await storage.updateVillageData(id, parsed.data);
      if (!result) {
        return sendError(res, 404, 'Data desa tidak ditemukan');
      }

      res.json({ message: 'Data desa berhasil diperbarui', data: result });
    } catch (error) {
      console.error('Error updating village data:', error);
      sendError(res, 500, 'Gagal memperbarui data desa');
    }
  });

  // DELETE /village-data/:id - Delete village data
  apiRouter.delete('/village-data/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const success = await storage.deleteVillageData(id);

      if (!success) {
        return sendError(res, 404, 'Data desa tidak ditemukan');
      }

      res.json({ message: 'Data desa berhasil dihapus' });
    } catch (error) {
      console.error('Error deleting village data:', error);
      sendError(res, 500, 'Gagal menghapus data desa');
    }
  });

  // ────────────────────────────────────────
  // 🏘️ Routes for RT Demographics
  // ────────────────────────────────────────
  apiRouter.get('/rt-demographics', async (req, res) => {
    try {
      const data = await storage.getRTDemographics();
      res.json(data);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data demografi RT');
    }
  });

  apiRouter.get('/rt-demographics/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const data = await storage.getRTDemographicById(id);
      if (!data) return sendError(res, 404, 'Data RT tidak ditemukan');
      res.json(data);
    } catch (error) {
      console.error(error);
      sendError(res, 500, 'Gagal mengambil data RT');
    }
  });

  // POST /rt-demographics - Create new RT demographic data
  apiRouter.post('/rt-demographics', async (req, res) => {
    try {
      const parsed = rtDemographicsSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const newData = await storage.createRTDemographic(parsed.data);
      res.status(201).json(newData);
    } catch (error) {
      console.error('Error creating RT demographic data:', error);
      sendError(res, 500, 'Gagal membuat data demografi RT');
    }
  });

  // ────────────────────────────────────────
  // 🏞️ Tourism Spots CRUD Routes
  // ────────────────────────────────────────

  // POST /tourism-spots - Create new tourism spot
  apiRouter.post('/tourism-spots', async (req, res) => {
    try {
      const parsed = tourismSpotSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const newSpot = await storage.createTourismSpot(parsed.data);
      res.status(201).json(newSpot);
    } catch (error) {
      console.error('Error creating tourism spot:', error);
      sendError(res, 500, 'Gagal membuat destinasi wisata');
    }
  });

  // PUT /tourism-spots/:id - Update tourism spot
  apiRouter.put('/tourism-spots/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const parsed = tourismSpotSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const result = await storage.updateTourismSpot(id, parsed.data);
      if (!result) {
        return sendError(res, 404, 'Destinasi tidak ditemukan');
      }

      res.json({ message: 'Destinasi wisata berhasil diperbarui', data: result });
    } catch (error) {
      console.error('Error updating tourism spot:', error);
      sendError(res, 500, 'Gagal memperbarui destinasi wisata');
    }
  });

  // DELETE /tourism-spots/:id - Delete tourism spot
  apiRouter.delete('/tourism-spots/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const success = await storage.deleteTourismSpot(id);

      if (!success) {
        return sendError(res, 404, 'Destinasi tidak ditemukan');
      }

      res.json({ message: 'Destinasi wisata berhasil dihapus' });
    } catch (error) {
      console.error('Error deleting tourism spot:', error);
      sendError(res, 500, 'Gagal menghapus destinasi wisata');
    }
  });

  // ────────────────────────────────────────
  // 🔹 Leaders CRUD Routes
  // ────────────────────────────────────────

  // POST /leaders - Create new leader
  apiRouter.post('/leaders', async (req, res) => {
    try {
      const parsed = leaderSchema.safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const newLeader = await storage.createLeader(parsed.data);
      res.status(201).json(newLeader);
    } catch (error) {
      console.error('Error creating leader:', error);
      sendError(res, 500, 'Gagal membuat data pemimpin');
    }
  });

  // PUT /leaders/:id - Update leader
  apiRouter.put('/leaders/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const parsed = leaderSchema.partial().safeParse(req.body);
      if (!parsed.success) {
        return sendError(res, 400, parsed.error.errors[0].message);
      }

      const updatedLeader = await storage.updateLeader(id, parsed.data);
      
      if (!updatedLeader) {
        return sendError(res, 404, 'Pemimpin tidak ditemukan');
      }

      res.json({ message: 'Data pemimpin berhasil diperbarui', data: updatedLeader });
    } catch (error) {
      console.error('Error updating leader:', error);
      sendError(res, 500, 'Gagal memperbarui data pemimpin');
    }
  });

  // DELETE /leaders/:id - Delete leader
  apiRouter.delete('/leaders/:id', async (req, res) => {
    try {
      const id = idSchema.parse(parseInt(req.params.id));
      const success = await storage.deleteLeader(id);

      if (!success) {
        return sendError(res, 404, 'Pemimpin tidak ditemukan');
      }

      res.json({ message: 'Data pemimpin berhasil dihapus' });
    } catch (error) {
      console.error('Error deleting leader:', error);
      sendError(res, 500, 'Gagal menghapus data pemimpin');
    }
  });

  // Return the HTTP server
  const httpServer = createServer(app);
  return httpServer;
}