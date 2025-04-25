import { Pool, neonConfig } from '@neondatabase/serverless';
import { drizzle } from 'drizzle-orm/neon-serverless';
import ws from "ws";
import * as schema from "../shared/schema";
import { leaders, tourismSpots, articles, galleryImages, villageData } from "../shared/schema";

neonConfig.webSocketConstructor = ws;

// Sample data (copied from MemStorage)
const leaderData = [
  {
    name: "Bapak Martinus Yoweni",
    position: "Kepala Desa",
    description: "Memimpin desa sejak 2018 dengan fokus pada pengembangan infrastruktur dan pariwisata berkelanjutan.",
    imageUrl: "https://picsum.photos/id/1012/400/300"
  },
  {
    name: "Ibu Maria Tokoro",
    position: "Sekretaris Desa",
    description: "Bertanggung jawab atas administrasi desa dan program-program pemberdayaan perempuan.",
    imageUrl: "https://picsum.photos/id/1027/400/300"
  },
  {
    name: "Bapak Petrus Kambu",
    position: "Ketua Adat",
    description: "Menjaga dan melestarikan tradisi dan kearifan lokal suku Atuka selama lebih dari 30 tahun.",
    imageUrl: "https://picsum.photos/id/1025/400/300"
  }
];

const tourismData = [
  {
    name: "Pantai Atuka",
    description: "Pantai berpasir putih dengan air jernih dan terumbu karang yang indah, sempurna untuk snorkeling dan berenang.",
    imageUrl: "https://picsum.photos/id/1019/600/400",
    category: "Alam",
    location: "2 km dari pusat desa",
    isPopular: true
  },
  {
    name: "Air Terjun Mimiki",
    description: "Air terjun dengan ketinggian 30 meter yang dikelilingi hutan tropis yang lebat, menawarkan pemandangan spektakuler.",
    imageUrl: "https://picsum.photos/id/15/600/400",
    category: "Alam",
    location: "5 km dari pusat desa",
    isPopular: false
  },
  {
    name: "Rumah Adat Kamoro",
    description: "Kunjungi rumah adat tradisional suku Kamoro yang dihiasi dengan ukiran kayu khas dan artefak budaya.",
    imageUrl: "https://picsum.photos/id/188/600/400",
    category: "Budaya",
    location: "Di pusat desa",
    isPopular: false
  },
  {
    name: "Taman Burung Cenderawasih",
    description: "Area konservasi untuk burung Cenderawasih, ikon Papua. Pengunjung dapat mengamati burung-burung langka ini di habitat alaminya.",
    imageUrl: "https://picsum.photos/id/200/600/400",
    category: "Alam",
    location: "7 km dari pusat desa",
    isPopular: false
  },
  {
    name: "Festival Budaya Atuka",
    description: "Festival tahunan yang menampilkan tarian tradisional, musik, dan kerajinan tangan. Biasanya diadakan pada bulan Agustus.",
    imageUrl: "https://picsum.photos/id/301/600/400",
    category: "Budaya",
    location: "Agustus setiap tahun",
    isPopular: false
  },
  {
    name: "Spot Menyelam Karang Biru",
    description: "Lokasi diving terkenal dengan terumbu karang yang masih alami dan keanekaragaman kehidupan laut yang luar biasa.",
    imageUrl: "https://picsum.photos/id/65/600/400",
    category: "Alam",
    location: "3 km dari pantai utama",
    isPopular: true
  }
];

const articleData = [
  {
    title: "Pembangunan Dermaga Baru untuk Tingkatkan Aksesibilitas Pulau Atuka",
    content: "Pemerintah daerah telah mengalokasikan dana sebesar Rp 5 miliar untuk pembangunan dermaga baru di Desa Pulau Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut. Pembangunan akan dimulai bulan depan dan diharapkan selesai dalam waktu enam bulan. Dermaga baru ini akan mampu menampung kapal dengan kapasitas lebih besar dan dilengkapi dengan fasilitas modern untuk bongkar muat barang serta terminal penumpang yang nyaman.",
    summary: "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Pulau Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut.",
    imageUrl: "https://picsum.photos/id/22/800/400",
    category: "Pembangunan",
    publishedAt: new Date("2023-08-12")
  },
  {
    title: "Festival Budaya Atuka 2023 Akan Digelar Bulan Depan",
    content: "Festival Budaya Atuka 2023 akan kembali digelar pada tanggal 15-20 September mendatang. Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua. Tahun ini, festival akan menghadirkan 50 seniman tradisional, 30 stand kerajinan tangan, dan berbagai pertunjukan tari adat. Acara akan dibuka dengan upacara adat dan ditutup dengan pertunjukan musik kontemporer yang menggabungkan unsur tradisional Papua dengan musik modern.",
    summary: "Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua.",
    imageUrl: "https://picsum.photos/id/145/500/300",
    category: "Budaya",
    publishedAt: new Date("2023-08-05")
  },
  {
    title: "Program Beasiswa untuk Pelajar Desa Pulau Atuka",
    content: "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Pulau Atuka. Program ini akan membantu siswa berbakat untuk melanjutkan pendidikan ke jenjang yang lebih tinggi. Tahun ini, program beasiswa akan mencakup 25 siswa SMA dan 10 mahasiswa dengan total anggaran Rp 500 juta. Beasiswa mencakup biaya pendidikan, buku, dan tunjangan bulanan.",
    summary: "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Pulau Atuka.",
    imageUrl: "https://picsum.photos/id/50/500/300",
    category: "Pendidikan",
    publishedAt: new Date("2023-07-28")
  },
  {
    title: "Upaya Konservasi Terumbu Karang di Perairan Pulau Atuka",
    content: "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Pulau Atuka. Tim konservasi telah memetakan area seluas 500 hektar terumbu karang dan mengidentifikasi 150 spesies ikan yang hidup di dalamnya. Program ini melibatkan masyarakat lokal dalam pengawasan dan pemeliharaan terumbu karang, serta memberikan pelatihan tentang praktik penangkapan ikan yang berkelanjutan.",
    summary: "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Pulau Atuka.",
    imageUrl: "https://picsum.photos/id/135/500/300",
    category: "Lingkungan",
    publishedAt: new Date("2023-07-15")
  },
  {
    title: "Program Kesehatan Gratis untuk Penduduk Desa",
    content: "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Pulau Atuka. Program ini mencakup pemeriksaan umum, gigi, mata, dan skrining penyakit tidak menular. Tim medis yang terdiri dari 5 dokter dan 10 perawat akan memberikan layanan setiap hari Senin hingga Jumat di Puskesmas Desa. Program ini juga menyediakan obat-obatan dasar secara gratis untuk masyarakat yang membutuhkan.",
    summary: "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Pulau Atuka.",
    imageUrl: "https://picsum.photos/id/237/500/300",
    category: "Kesehatan",
    publishedAt: new Date("2023-07-02")
  },
  {
    title: "Pembangunan PLTS untuk Elektrifikasi Desa",
    content: "Kementerian ESDM bekerja sama dengan pemerintah daerah memulai pembangunan Pembangkit Listrik Tenaga Surya (PLTS) di Desa Pulau Atuka. Proyek senilai Rp 8 miliar ini akan menyediakan listrik 24 jam untuk 500 rumah tangga. PLTS akan dilengkapi dengan sistem penyimpanan energi dan diharapkan dapat beroperasi pada awal tahun 2024.",
    summary: "Pembangunan PLTS akan menyediakan listrik 24 jam untuk 500 rumah tangga di Desa Pulau Atuka.",
    imageUrl: "https://picsum.photos/id/160/500/300",
    category: "Infrastruktur",
    publishedAt: new Date("2023-08-15")
  },
  {
    title: "Pelatihan Digital Marketing untuk UMKM Desa",
    content: "Bank Indonesia bekerja sama dengan Dinas Koperasi dan UMKM mengadakan pelatihan digital marketing untuk pelaku UMKM di Desa Pulau Atuka. Sebanyak 50 pelaku UMKM akan dilatih tentang penggunaan media sosial, marketplace, dan strategi pemasaran digital. Pelatihan berlangsung selama 3 hari dan mencakup praktik langsung pembuatan konten dan pengelolaan toko online.",
    summary: "50 pelaku UMKM akan dilatih tentang penggunaan media sosial dan marketplace dalam pelatihan digital marketing.",
    imageUrl: "https://picsum.photos/id/180/500/300",
    category: "Ekonomi",
    publishedAt: new Date("2023-08-10")
  },
  {
    title: "Turnamen Olahraga Antar RT Desa Pulau Atuka",
    content: "Karang Taruna Desa Pulau Atuka menyelenggarakan turnamen olahraga antar RT yang akan berlangsung selama sebulan. Turnamen mencakup cabang olahraga sepak bola, voli, dan bulutangkis dengan total hadiah Rp 15 juta. Acara pembukaan akan dimeriahkan dengan pertandingan ekshibisi dan penampilan grup musik lokal.",
    summary: "Karang Taruna menyelenggarakan turnamen olahraga antar RT dengan total hadiah Rp 15 juta.",
    imageUrl: "https://picsum.photos/id/200/500/300",
    category: "Olahraga",
    publishedAt: new Date("2023-08-08")
  },
  {
    title: "Kursus Bahasa Inggris Gratis untuk Pemandu Wisata Lokal",
    content: "Dinas Pariwisata mengadakan kursus bahasa Inggris gratis untuk pemandu wisata lokal di Desa Pulau Atuka. Program ini bertujuan meningkatkan kemampuan komunikasi pemandu wisata dalam melayani wisatawan asing. Kursus akan berlangsung selama 3 bulan dengan 2 kali pertemuan per minggu dan dibimbing oleh instruktur berpengalaman.",
    summary: "Dinas Pariwisata mengadakan kursus bahasa Inggris gratis untuk pemandu wisata lokal.",
    imageUrl: "https://picsum.photos/id/220/500/300",
    category: "Pendidikan",
    publishedAt: new Date("2023-08-01")
  }
];

const galleryData = [
  {
    imageUrl: "https://picsum.photos/id/1029/400/300",
    title: "Terumbu Karang",
    category: "Alam"
  },
  {
    imageUrl: "https://picsum.photos/id/173/400/300",
    title: "Pantai Atuka",
    category: "Alam"
  },
  {
    imageUrl: "https://picsum.photos/id/167/400/300",
    title: "Tarian Adat",
    category: "Budaya"
  },
  {
    imageUrl: "https://picsum.photos/id/175/400/300", 
    title: "Kerajinan Tangan",
    category: "Budaya"
  },
  {
    imageUrl: "https://picsum.photos/id/29/400/300",
    title: "Air Terjun",
    category: "Alam"
  },
  {
    imageUrl: "https://picsum.photos/id/164/400/300",
    title: "Kehidupan Nelayan",
    category: "Masyarakat"
  },
  {
    imageUrl: "https://picsum.photos/id/188/400/300",
    title: "Pemandangan Desa",
    category: "Masyarakat"
  },
  {
    imageUrl: "https://picsum.photos/id/177/400/300",
    title: "Anak-anak Desa",
    category: "Masyarakat"
  }
];

const villageDataEntries = [
  // Demografi
  { category: "demografi", dataKey: "Total Penduduk", dataValue: "1,250 Orang", type: "text" },
  { category: "demografi", dataKey: "Jumlah Keluarga", dataValue: "320 KK", type: "text" },
  { category: "demografi", dataKey: "Kepadatan", dataValue: "45 jiwa/km²", type: "text" },
  { category: "demografi", dataKey: "Luas Wilayah", dataValue: "27.8 km²", type: "text" },
  { category: "demografi", dataKey: "Usia 0-14 tahun", dataValue: "28", type: "percentage" },
  { category: "demografi", dataKey: "Usia 15-24 tahun", dataValue: "21", type: "percentage" },
  { category: "demografi", dataKey: "Usia 25-54 tahun", dataValue: "38", type: "percentage" },
  { category: "demografi", dataKey: "Usia 55+ tahun", dataValue: "13", type: "percentage" },
  { category: "demografi", dataKey: "Laki-laki", dataValue: "52", type: "percentage" },
  { category: "demografi", dataKey: "Perempuan", dataValue: "48", type: "percentage" },
  { category: "demografi", dataKey: "Suku Kamoro", dataValue: "65", type: "percentage" },
  { category: "demografi", dataKey: "Suku Mee", dataValue: "18", type: "percentage" },
  { category: "demografi", dataKey: "Suku Asmat", dataValue: "10", type: "percentage" },
  { category: "demografi", dataKey: "Suku Papua lainnya", dataValue: "5", type: "percentage" },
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

async function main() {
  if (!process.env.DATABASE_URL) {
    throw new Error("DATABASE_URL must be set");
  }

  const pool = new Pool({ connectionString: process.env.DATABASE_URL });
  const db = drizzle({ client: pool, schema });
  
  console.log("Starting database seeding...");
  
  try {
    // Clear existing data first
    console.log("Clearing existing data...");
    await db.delete(leaders);
    await db.delete(tourismSpots);
    await db.delete(articles);
    await db.delete(galleryImages);
    await db.delete(villageData);
    
    // Insert leaders
    console.log("Inserting leaders...");
    for (const leader of leaderData) {
      await db.insert(leaders).values(leader);
    }
    
    // Insert tourism spots
    console.log("Inserting tourism spots...");
    for (const spot of tourismData) {
      await db.insert(tourismSpots).values(spot);
    }
    
    // Insert articles
    console.log("Inserting articles...");
    for (const article of articleData) {
      await db.insert(articles).values(article);
    }
    
    // Insert gallery images
    console.log("Inserting gallery images...");
    for (const image of galleryData) {
      await db.insert(galleryImages).values(image);
    }
    
    // Insert village data
    console.log("Inserting village data...");
    for (const data of villageDataEntries) {
      await db.insert(villageData).values(data);
    }
    
    console.log("✅ Database seeding completed successfully.");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    throw error;
  } finally {
    await pool.end();
  }
}

main().catch(err => {
  console.error("Failed to seed database:", err);
  process.exit(1);
});