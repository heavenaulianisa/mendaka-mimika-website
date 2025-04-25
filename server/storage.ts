import { 
  Leader, InsertLeader, leaders,
  TourismSpot, InsertTourismSpot, tourismSpots,
  Article, InsertArticle, articles,
  GalleryImage, InsertGalleryImage, galleryImages,
  VillageData, InsertVillageData, villageData
} from "@shared/schema";
import { db } from "./db";
import { eq, desc, lt, lte, asc } from "drizzle-orm";

// Storage interface
export interface IStorage {
  // Leaders
  getLeaders(): Promise<Leader[]>;
  getLeader(id: number): Promise<Leader | undefined>;
  createLeader(leader: InsertLeader): Promise<Leader>;

  // Tourism Spots
  getTourismSpots(): Promise<TourismSpot[]>;
  getPopularTourismSpots(limit: number): Promise<TourismSpot[]>;
  getTourismSpot(id: number): Promise<TourismSpot | undefined>;
  getTourismSpotsByCategory(category: string): Promise<TourismSpot[]>;
  createTourismSpot(spot: InsertTourismSpot): Promise<TourismSpot>;

  // Articles
  getArticles(): Promise<Article[]>;
  getRecentArticles(limit: number): Promise<Article[]>;
  getFeaturedArticle(): Promise<Article | undefined>;
  getArticle(id: number): Promise<Article | undefined>;
  getArticlesByCategory(category: string): Promise<Article[]>;
  createArticle(article: InsertArticle): Promise<Article>;

  // Gallery Images
  getGalleryImages(): Promise<GalleryImage[]>;
  getGalleryImagesByCategory(category: string): Promise<GalleryImage[]>;
  getGalleryImage(id: number): Promise<GalleryImage | undefined>;
  createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage>;

  // Village Data
  getVillageData(): Promise<VillageData[]>;
  getVillageDataByCategory(category: string): Promise<VillageData[]>;
  createVillageData(data: InsertVillageData): Promise<VillageData>;
}

export class MemStorage implements IStorage {
  private leaders: Map<number, Leader>;
  private tourismSpots: Map<number, TourismSpot>;
  private articles: Map<number, Article>;
  private galleryImages: Map<number, GalleryImage>;
  private villageData: Map<number, VillageData>;
  
  // ID counters
  private leaderId: number;
  private tourismSpotId: number;
  private articleId: number;
  private galleryImageId: number;
  private villageDataId: number;

  constructor() {
    // Initialize maps
    this.leaders = new Map();
    this.tourismSpots = new Map();
    this.articles = new Map();
    this.galleryImages = new Map();
    this.villageData = new Map();
    
    // Initialize ID counters
    this.leaderId = 1;
    this.tourismSpotId = 1;
    this.articleId = 1;
    this.galleryImageId = 1;
    this.villageDataId = 1;
    
    // Initialize with sample data
    this.initSampleData();
  }

  // Leaders
  async getLeaders(): Promise<Leader[]> {
    return Array.from(this.leaders.values());
  }

  async getLeader(id: number): Promise<Leader | undefined> {
    return this.leaders.get(id);
  }

  async createLeader(leader: InsertLeader): Promise<Leader> {
    const id = this.leaderId++;
    const newLeader = { ...leader, id };
    this.leaders.set(id, newLeader);
    return newLeader;
  }

  // Tourism Spots
  async getTourismSpots(): Promise<TourismSpot[]> {
    return Array.from(this.tourismSpots.values());
  }

  async getPopularTourismSpots(limit: number): Promise<TourismSpot[]> {
    return Array.from(this.tourismSpots.values())
      .filter(spot => spot.isPopular)
      .slice(0, limit);
  }

  async getTourismSpot(id: number): Promise<TourismSpot | undefined> {
    return this.tourismSpots.get(id);
  }

  async getTourismSpotsByCategory(category: string): Promise<TourismSpot[]> {
    return Array.from(this.tourismSpots.values())
      .filter(spot => spot.category === category);
  }

  async createTourismSpot(spot: InsertTourismSpot): Promise<TourismSpot> {
    const id = this.tourismSpotId++;
    const newSpot = { ...spot, id };
    this.tourismSpots.set(id, newSpot);
    return newSpot;
  }

  // Articles
  async getArticles(): Promise<Article[]> {
    return Array.from(this.articles.values())
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  async getRecentArticles(limit: number): Promise<Article[]> {
    return Array.from(this.articles.values())
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())
      .slice(0, limit);
  }

  async getFeaturedArticle(): Promise<Article | undefined> {
    return Array.from(this.articles.values())
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime())[0];
  }

  async getArticle(id: number): Promise<Article | undefined> {
    return this.articles.get(id);
  }

  async getArticlesByCategory(category: string): Promise<Article[]> {
    return Array.from(this.articles.values())
      .filter(article => article.category === category)
      .sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const id = this.articleId++;
    const newArticle = { ...article, id };
    this.articles.set(id, newArticle);
    return newArticle;
  }

  // Gallery Images
  async getGalleryImages(): Promise<GalleryImage[]> {
    return Array.from(this.galleryImages.values());
  }

  async getGalleryImagesByCategory(category: string): Promise<GalleryImage[]> {
    return Array.from(this.galleryImages.values())
      .filter(image => image.category === category);
  }

  async getGalleryImage(id: number): Promise<GalleryImage | undefined> {
    return this.galleryImages.get(id);
  }

  async createGalleryImage(image: InsertGalleryImage): Promise<GalleryImage> {
    const id = this.galleryImageId++;
    const newImage = { ...image, id };
    this.galleryImages.set(id, newImage);
    return newImage;
  }

  // Village Data
  async getVillageData(): Promise<VillageData[]> {
    return Array.from(this.villageData.values());
  }

  async getVillageDataByCategory(category: string): Promise<VillageData[]> {
    return Array.from(this.villageData.values())
      .filter(data => data.category === category);
  }

  async createVillageData(data: InsertVillageData): Promise<VillageData> {
    const id = this.villageDataId++;
    const newData = { ...data, id };
    this.villageData.set(id, newData);
    return newData;
  }

  // Initialize sample data
  private initSampleData() {
    // Leaders
    const leaderData: InsertLeader[] = [
      {
        name: "Bapak Martinus Yoweni",
        position: "Kepala Desa",
        description: "Memimpin desa sejak 2018 dengan fokus pada pengembangan infrastruktur dan pariwisata berkelanjutan.",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=300&q=80"
      },
      {
        name: "Ibu Maria Tokoro",
        position: "Sekretaris Desa",
        description: "Bertanggung jawab atas administrasi desa dan program-program pemberdayaan perempuan.",
        imageUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=400&h=300&q=80"
      },
      {
        name: "Bapak Petrus Kambu",
        position: "Ketua Adat",
        description: "Menjaga dan melestarikan tradisi dan kearifan lokal suku Atuka selama lebih dari 30 tahun.",
        imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=400&h=300&q=80"
      }
    ];

    leaderData.forEach(leader => {
      this.createLeader(leader);
    });

    // Tourism Spots
    const tourismData: InsertTourismSpot[] = [
      {
        name: "Pantai Atuka",
        description: "Pantai berpasir putih dengan air jernih dan terumbu karang yang indah, sempurna untuk snorkeling dan berenang.",
        imageUrl: "https://images.unsplash.com/photo-1584454435957-0197a84a5566?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Alam",
        location: "2 km dari pusat desa",
        isPopular: true
      },
      {
        name: "Air Terjun Mimiki",
        description: "Air terjun dengan ketinggian 30 meter yang dikelilingi hutan tropis yang lebat, menawarkan pemandangan spektakuler.",
        imageUrl: "https://images.unsplash.com/photo-1565024984530-c61c7de7f840?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Alam",
        location: "5 km dari pusat desa",
        isPopular: false
      },
      {
        name: "Rumah Adat Kamoro",
        description: "Kunjungi rumah adat tradisional suku Kamoro yang dihiasi dengan ukiran kayu khas dan artefak budaya.",
        imageUrl: "https://images.unsplash.com/photo-1588773922373-d845724f0c1e?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Budaya",
        location: "Di pusat desa",
        isPopular: false
      },
      {
        name: "Taman Burung Cenderawasih",
        description: "Area konservasi untuk burung Cenderawasih, ikon Papua. Pengunjung dapat mengamati burung-burung langka ini di habitat alaminya.",
        imageUrl: "https://images.unsplash.com/photo-1560807707-8cc77767d783?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Alam",
        location: "7 km dari pusat desa",
        isPopular: false
      },
      {
        name: "Festival Budaya Atuka",
        description: "Festival tahunan yang menampilkan tarian tradisional, musik, dan kerajinan tangan. Biasanya diadakan pada bulan Agustus.",
        imageUrl: "https://images.unsplash.com/photo-1590168663757-4dd6c5ce6997?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Budaya",
        location: "Agustus setiap tahun",
        isPopular: false
      },
      {
        name: "Spot Menyelam Karang Biru",
        description: "Lokasi diving terkenal dengan terumbu karang yang masih alami dan keanekaragaman kehidupan laut yang luar biasa.",
        imageUrl: "https://images.unsplash.com/photo-1611025177736-19bd9d3d9eee?auto=format&fit=crop&w=600&h=400&q=80",
        category: "Alam",
        location: "3 km dari pantai utama",
        isPopular: true
      }
    ];

    tourismData.forEach(spot => {
      this.createTourismSpot(spot);
    });

    // Articles
    const articleData: InsertArticle[] = [
      {
        title: "Pembangunan Dermaga Baru untuk Tingkatkan Aksesibilitas Pulau Atuka",
        content: "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Pulau Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut. Pembangunan akan dimulai bulan depan dan diharapkan selesai dalam waktu enam bulan.",
        summary: "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Pulau Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut.",
        imageUrl: "https://images.unsplash.com/photo-1572062505547-912d34e7ee16?auto=format&fit=crop&w=800&h=400&q=80",
        category: "Pembangunan",
        publishedAt: new Date("2023-08-12")
      },
      {
        title: "Festival Budaya Atuka 2023 Akan Digelar Bulan Depan",
        content: "Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua. Festival ini merupakan acara tahunan yang sangat dinantikan oleh masyarakat dan wisatawan.",
        summary: "Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua.",
        imageUrl: "https://images.unsplash.com/photo-1506703719100-a0b3113dc414?auto=format&fit=crop&w=500&h=300&q=80",
        category: "Budaya",
        publishedAt: new Date("2023-08-05")
      },
      {
        title: "Program Beasiswa untuk Pelajar Desa Pulau Atuka",
        content: "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Pulau Atuka. Program ini akan membantu siswa berbakat untuk melanjutkan pendidikan ke jenjang yang lebih tinggi.",
        summary: "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Pulau Atuka.",
        imageUrl: "https://images.unsplash.com/photo-1507914997019-d03fdf867535?auto=format&fit=crop&w=500&h=300&q=80",
        category: "Pendidikan",
        publishedAt: new Date("2023-07-28")
      },
      {
        title: "Upaya Konservasi Terumbu Karang di Perairan Pulau Atuka",
        content: "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Pulau Atuka. Upaya ini penting untuk menjaga keanekaragaman hayati laut dan mendukung pariwisata berkelanjutan.",
        summary: "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Pulau Atuka.",
        imageUrl: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=500&h=300&q=80",
        category: "Lingkungan",
        publishedAt: new Date("2023-07-15")
      },
      {
        title: "Program Kesehatan Gratis untuk Penduduk Desa",
        content: "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Pulau Atuka. Program ini bertujuan untuk meningkatkan kesadaran akan pentingnya kesehatan dan memberikan layanan preventif.",
        summary: "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Pulau Atuka.",
        imageUrl: "https://images.unsplash.com/photo-1475483768296-6163e08872a1?auto=format&fit=crop&w=500&h=300&q=80",
        category: "Kesehatan",
        publishedAt: new Date("2023-07-02")
      }
    ];

    articleData.forEach(article => {
      this.createArticle(article);
    });

    // Gallery Images
    const galleryData: InsertGalleryImage[] = [
      {
        imageUrl: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Terumbu Karang",
        category: "Alam"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1596121478319-a1fdd3a4cfe9?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Pantai Atuka",
        category: "Alam"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1575779033040-e89aa3ccf2b0?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Tarian Adat",
        category: "Budaya"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1622833135011-9200a7df17ce?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Kerajinan Tangan",
        category: "Budaya"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1584599998840-9ccd1e6c8e2e?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Air Terjun",
        category: "Alam"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1563656157432-67560e9e0a33?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Kehidupan Nelayan",
        category: "Masyarakat"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1590694350833-c41802450ba4?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Pemandangan Desa",
        category: "Masyarakat"
      },
      {
        imageUrl: "https://images.unsplash.com/photo-1564295776052-3d91576b7b3d?auto=format&fit=crop&w=400&h=300&q=80",
        title: "Anak-anak Desa",
        category: "Masyarakat"
      }
    ];

    galleryData.forEach(image => {
      this.createGalleryImage(image);
    });

    // Village Data
    const villageDataEntries: InsertVillageData[] = [
      // Demografi
      { category: "demografi", dataKey: "Total Penduduk", dataValue: "1,250 Orang", type: "text" },
      { category: "demografi", dataKey: "Jumlah Keluarga", dataValue: "320 KK", type: "text" },
      { category: "demografi", dataKey: "Kepadatan", dataValue: "45 jiwa/km²", type: "text" },
      { category: "demografi", dataKey: "Luas Wilayah", dataValue: "27.8 km²", type: "text" },
      { category: "demografi", dataKey: "Usia 0-14 tahun", dataValue: "28", type: "percentage" },
      { category: "demografi", dataKey: "Usia 15-24 tahun", dataValue: "21", type: "percentage" },
      { category: "demografi", dataKey: "Usia 25-54 tahun", dataValue: "38", type: "percentage" },
      { category: "demografi", dataKey: "Usia 55+ tahun", dataValue: "13", type: "percentage" },
      { category: "demografi", dataKey: "Pria", dataValue: "48.6", type: "percentage" },
      { category: "demografi", dataKey: "Pria Total", dataValue: "608", type: "number" },
      { category: "demografi", dataKey: "Wanita", dataValue: "51.4", type: "percentage" },
      { category: "demografi", dataKey: "Wanita Total", dataValue: "642", type: "number" },
      { category: "demografi", dataKey: "Protestan", dataValue: "68", type: "percentage" },
      { category: "demografi", dataKey: "Katolik", dataValue: "25", type: "percentage" },
      { category: "demografi", dataKey: "Islam", dataValue: "5", type: "percentage" },
      { category: "demografi", dataKey: "Lainnya", dataValue: "2", type: "percentage" },

      // Pendidikan
      { category: "pendidikan", dataKey: "Tidak Sekolah", dataValue: "12", type: "percentage" },
      { category: "pendidikan", dataKey: "SD/Sederajat", dataValue: "35", type: "percentage" },
      { category: "pendidikan", dataKey: "SMP/Sederajat", dataValue: "28", type: "percentage" },
      { category: "pendidikan", dataKey: "SMA/Sederajat", dataValue: "18", type: "percentage" },
      { category: "pendidikan", dataKey: "Diploma/Sarjana", dataValue: "7", type: "percentage" },
      { category: "pendidikan", dataKey: "Angka Melek Huruf Total", dataValue: "82", type: "percentage" },
      { category: "pendidikan", dataKey: "Angka Melek Huruf Laki-laki", dataValue: "85", type: "percentage" },
      { category: "pendidikan", dataKey: "Angka Melek Huruf Perempuan", dataValue: "79", type: "percentage" },
      { category: "pendidikan", dataKey: "Sekolah Dasar", dataValue: "2 Sekolah dengan 12 Guru dan 180 Siswa", type: "text" },
      { category: "pendidikan", dataKey: "Sekolah Menengah Pertama", dataValue: "1 Sekolah dengan 8 Guru dan 95 Siswa", type: "text" },
      { category: "pendidikan", dataKey: "Perpustakaan Desa", dataValue: "1 Perpustakaan dengan 2.000+ Koleksi Buku", type: "text" },
      { category: "pendidikan", dataKey: "Pusat Komputer Desa", dataValue: "1 Pusat dengan 10 Komputer dan Akses Internet", type: "text" },

      // Ekonomi
      { category: "ekonomi", dataKey: "Nelayan", dataValue: "45", type: "percentage" },
      { category: "ekonomi", dataKey: "Petani", dataValue: "28", type: "percentage" },
      { category: "ekonomi", dataKey: "Pengrajin", dataValue: "12", type: "percentage" },
      { category: "ekonomi", dataKey: "Jasa/Perdagangan", dataValue: "8", type: "percentage" },
      { category: "ekonomi", dataKey: "PNS/Pegawai", dataValue: "5", type: "percentage" },
      { category: "ekonomi", dataKey: "Lainnya", dataValue: "2", type: "percentage" },
      { category: "ekonomi", dataKey: "Pendapatan per Kapita", dataValue: "Rp 1.850.000 / bulan", type: "text" },
      { category: "ekonomi", dataKey: "Perikanan", dataValue: "Hasil laut berupa ikan tuna, kakap, dan udang menjadi komoditas utama desa", type: "text" },
      { category: "ekonomi", dataKey: "Pertanian", dataValue: "Budidaya tanaman sagu, kelapa, dan buah-buahan tropis", type: "text" },
      { category: "ekonomi", dataKey: "Kerajinan Tradisional", dataValue: "Ukiran kayu, anyaman, dan kerajinan dari bahan alami lokal", type: "text" },
      { category: "ekonomi", dataKey: "Pariwisata", dataValue: "Wisata alam dan budaya yang berkembang menjadi sumber ekonomi baru", type: "text" },

      // Infrastruktur
      { category: "infrastruktur", dataKey: "Kantor Desa", dataValue: "1 Unit, dibangun tahun 2015", type: "text" },
      { category: "infrastruktur", dataKey: "Pusat Kesehatan", dataValue: "1 Puskesmas Pembantu dengan 2 tenaga medis", type: "text" },
      { category: "infrastruktur", dataKey: "Tempat Ibadah", dataValue: "3 Gereja dan 1 Musholla", type: "text" },
      { category: "infrastruktur", dataKey: "Fasilitas Olahraga", dataValue: "1 Lapangan sepak bola dan 1 lapangan voli", type: "text" },
      { category: "infrastruktur", dataKey: "Akses Air Bersih", dataValue: "78", type: "percentage" },
      { category: "infrastruktur", dataKey: "Akses Listrik", dataValue: "85", type: "percentage" },
      { category: "infrastruktur", dataKey: "Sanitasi Layak", dataValue: "65", type: "percentage" },
      { category: "infrastruktur", dataKey: "Jaringan Telepon", dataValue: "55", type: "percentage" },
      { category: "infrastruktur", dataKey: "Akses Internet", dataValue: "40", type: "percentage" },
      { category: "infrastruktur", dataKey: "Transportasi Laut", dataValue: "Kapal ferry 2x seminggu ke Mimiki", type: "text" },
      { category: "infrastruktur", dataKey: "Jalan Desa", dataValue: "60% jalan beraspal, 40% jalan tanah", type: "text" }
    ];

    villageDataEntries.forEach(data => {
      this.createVillageData(data);
    });
  }
}

// Database Storage Implementation
export class DatabaseStorage implements IStorage {
  // Leaders
  async getLeaders(): Promise<Leader[]> {
    return await db.select().from(leaders);
  }

  async getLeader(id: number): Promise<Leader | undefined> {
    const [leader] = await db.select().from(leaders).where(eq(leaders.id, id));
    return leader;
  }

  async createLeader(leader: InsertLeader): Promise<Leader> {
    const [newLeader] = await db.insert(leaders).values(leader).returning();
    return newLeader;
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

  async getTourismSpotsByCategory(category: string): Promise<TourismSpot[]> {
    return await db
      .select()
      .from(tourismSpots)
      .where(eq(tourismSpots.category, category));
  }

  async createTourismSpot(spot: InsertTourismSpot): Promise<TourismSpot> {
    const [newSpot] = await db.insert(tourismSpots).values(spot).returning();
    return newSpot;
  }

  // Articles
  async getArticles(): Promise<Article[]> {
    return await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt));
  }

  async getRecentArticles(limit: number): Promise<Article[]> {
    return await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt))
      .limit(limit);
  }

  async getFeaturedArticle(): Promise<Article | undefined> {
    const [article] = await db
      .select()
      .from(articles)
      .orderBy(desc(articles.publishedAt))
      .limit(1);
    return article;
  }

  async getArticle(id: number): Promise<Article | undefined> {
    const [article] = await db.select().from(articles).where(eq(articles.id, id));
    return article;
  }

  async getArticlesByCategory(category: string): Promise<Article[]> {
    return await db
      .select()
      .from(articles)
      .where(eq(articles.category, category))
      .orderBy(desc(articles.publishedAt));
  }

  async createArticle(article: InsertArticle): Promise<Article> {
    const [newArticle] = await db.insert(articles).values(article).returning();
    return newArticle;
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
    const [newImage] = await db.insert(galleryImages).values(image).returning();
    return newImage;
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
    const [newData] = await db.insert(villageData).values(data).returning();
    return newData;
  }
}

// Use database storage
export const storage = new DatabaseStorage();
