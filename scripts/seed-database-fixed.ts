import dotenv from 'dotenv';
dotenv.config();

import mysql from 'mysql2/promise';
import { drizzle } from 'drizzle-orm/mysql2';
import * as schema from '../shared/schema';

import {
  leaders,
  tourismSpots, 
  articles,
  galleryImages,
  villageData,
  rtDemographics,
} from "../shared/schema";

// Koneksi ke MySQL
const connection = await mysql.createConnection({
  uri: process.env.DATABASE_URL,
});

// Bikin client Drizzle
const db = drizzle(connection);

// Sample data (copied from MemStorage)
const leaderData = [
  {
    name: "Bapak Martinus Yoweni",
    position: "Kepala Desa",
    description:
      "Memimpin desa sejak 2018 dengan fokus pada pengembangan infrastruktur dan pariwisata berkelanjutan.",
    imageUrl: "https://picsum.photos/id/1012/400/300",
  },
  {
    name: "Ibu Maria Tokoro",
    position: "Sekretaris Desa",
    description:
      "Bertanggung jawab atas administrasi desa dan program-program pemberdayaan perempuan.",
    imageUrl: "https://picsum.photos/id/1027/400/300",
  },
  {
    name: "Bapak Petrus Kambu",
    position: "Ketua Adat",
    description:
      "Menjaga dan melestarikan tradisi dan kearifan lokal suku Atuka selama lebih dari 30 tahun.",
    imageUrl: "https://picsum.photos/id/1025/400/300",
  },
];

const tourismData = [
  {
    name: "Pantai Atuka",
    description:
      "Pantai berpasir putih dengan air jernih dan terumbu karang yang indah, sempurna untuk snorkeling dan berenang.",
    imageUrl: "https://picsum.photos/id/1019/600/400",
    category: "Alam",
    location: "2 km dari pusat desa",
    isPopular: true,
  },
  {
    name: "Air Terjun Mimika",
    description:
      "Air terjun dengan ketinggian 30 meter yang dikelilingi hutan tropis yang lebat, menawarkan pemandangan spektakuler.",
    imageUrl: "https://picsum.photos/id/15/600/400",
    category: "Alam",
    location: "5 km dari pusat desa",
    isPopular: false,
  },
  {
    name: "Rumah Adat Kamoro",
    description:
      "Kunjungi rumah adat tradisional suku Kamoro yang dihiasi dengan ukiran kayu khas dan artefak budaya.",
    imageUrl: "https://picsum.photos/id/188/600/400",
    category: "Budaya",
    location: "Di pusat desa",
    isPopular: false,
  },
  {
    name: "Taman Burung Cenderawasih",
    description:
      "Area konservasi untuk burung Cenderawasih, ikon Papua. Pengunjung dapat mengamati burung-burung langka ini di habitat alaminya.",
    imageUrl: "https://picsum.photos/id/200/600/400",
    category: "Alam",
    location: "7 km dari pusat desa",
    isPopular: false,
  },
  {
    name: "Festival Budaya Atuka",
    description:
      "Festival tahunan yang menampilkan tarian tradisional, musik, dan kerajinan tangan. Biasanya diadakan pada bulan Agustus.",
    imageUrl: "https://picsum.photos/id/301/600/400",
    category: "Budaya",
    location: "Agustus setiap tahun",
    isPopular: false,
  },
  {
    name: "Spot Menyelam Karang Biru",
    description:
      "Lokasi diving terkenal dengan terumbu karang yang masih alami dan keanekaragaman kehidupan laut yang luar biasa.",
    imageUrl: "https://picsum.photos/id/65/600/400",
    category: "Alam",
    location: "3 km dari pantai utama",
    isPopular: true,
  },
];

const articleData = [
  {
    title: "Pembangunan Dermaga Baru untuk Tingkatkan Aksesibilitas Kampung Atuka",
    content:
      "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut. Pembangunan akan dimulai bulan depan dan diharapkan selesai dalam waktu enam bulan.",
    summary:
      "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut.",
    imageUrl: "https://picsum.photos/id/22/800/400",
    category: "Pembangunan",
    writer: "Admin Desa",
    publishedAt: new Date("2023-08-12"),
  },
  {
    title: "Festival Budaya Atuka 2023 Akan Digelar Bulan Depan",
    content:
      "Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua. Festival ini merupakan acara tahunan yang sangat dinantikan oleh masyarakat dan wisatawan.",
    summary:
      "Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua.",
    imageUrl: "https://picsum.photos/id/145/500/300",
    category: "Budaya",
    writer: "Tim Budaya",
    publishedAt: new Date("2023-08-05"),
  },
  {
    title: "Program Beasiswa untuk Pelajar Desa Kampung Atuka",
    content:
      "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Kampung Atuka. Program ini akan membantu siswa berbakat untuk melanjutkan pendidikan ke jenjang yang lebih tinggi.",
    summary:
      "Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Kampung Atuka.",
    imageUrl: "https://picsum.photos/id/50/500/300",
    category: "Pendidikan",
    writer: "Dinas Pendidikan",
    publishedAt: new Date("2023-07-28"),
  },
  {
    title: "Upaya Konservasi Terumbu Karang di Perairan Kampung Atuka",
    content:
      "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Kampung Atuka. Upaya ini penting untuk menjaga keanekaragaman hayati laut dan mendukung pariwisata berkelanjutan.",
    summary:
      "Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Kampung Atuka.",
    imageUrl: "https://picsum.photos/id/135/500/300",
    category: "Lingkungan",
    writer: "Aktivis Lingkungan",
    publishedAt: new Date("2023-07-15"),
  },
  {
    title: "Program Kesehatan Gratis untuk Penduduk Desa",
    content:
      "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Kampung Atuka. Program ini bertujuan untuk meningkatkan kesadaran akan pentingnya kesehatan dan memberikan layanan preventif.",
    summary:
      "Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Kampung Atuka.",
    imageUrl: "https://picsum.photos/id/237/500/300",
    category: "Kesehatan",
    writer: "Dinas Kesehatan",
    publishedAt: new Date("2023-07-02"),
  },
];

const galleryData = [
  {
    imageUrl: "https://picsum.photos/id/1029/400/300",
    title: "Terumbu Karang",
    category: "Alam",
  },
  {
    imageUrl: "https://picsum.photos/id/173/400/300",
    title: "Pantai Atuka",
    category: "Alam",
  },
  {
    imageUrl: "https://picsum.photos/id/167/400/300",
    title: "Tarian Adat",
    category: "Budaya",
  },
  {
    imageUrl: "https://picsum.photos/id/175/400/300",
    title: "Kerajinan Tangan",
    category: "Budaya",
  },
  {
    imageUrl: "https://picsum.photos/id/29/400/300",
    title: "Air Terjun",
    category: "Alam",
  },
  {
    imageUrl: "https://picsum.photos/id/164/400/300",
    title: "Kehidupan Nelayan",
    category: "Masyarakat",
  },
  {
    imageUrl: "https://picsum.photos/id/188/400/300",
    title: "Pemandangan Desa",
    category: "Masyarakat",
  },
  {
    imageUrl: "https://picsum.photos/id/177/400/300",
    title: "Anak-anak Desa",
    category: "Masyarakat",
  },
];

// Village Data dengan sub_category lengkap
const villageDataEntries = [
  // Demografi
  { category: "demografi", sub_category: "populasi", dataKey: "Total Penduduk", dataValue: "1,250 Orang", type: "text" },
  { category: "demografi", sub_category: "populasi", dataKey: "Jumlah Keluarga", dataValue: "320 KK", type: "text" },
  { category: "demografi", sub_category: "populasi", dataKey: "Kepadatan", dataValue: "45 jiwa/km²", type: "text" },
  { category: "demografi", sub_category: "populasi", dataKey: "Luas Wilayah", dataValue: "27.8 km²", type: "text" },
  { category: "demografi", sub_category: "usia", dataKey: "Usia 0-14 tahun", dataValue: "28", type: "percentage" },
  { category: "demografi", sub_category: "usia", dataKey: "Usia 15-24 tahun", dataValue: "21", type: "percentage" },
  { category: "demografi", sub_category: "usia", dataKey: "Usia 25-54 tahun", dataValue: "38", type: "percentage" },
  { category: "demografi", sub_category: "usia", dataKey: "Usia 55+ tahun", dataValue: "13", type: "percentage" },
  { category: "demografi", sub_category: "jenis_kelamin", dataKey: "Laki-laki", dataValue: "52", type: "percentage" },
  { category: "demografi", sub_category: "jenis_kelamin", dataKey: "Perempuan", dataValue: "48", type: "percentage" },
  { category: "demografi", sub_category: "agama", dataKey: "Kristen Protestan", dataValue: "65", type: "percentage" },
  { category: "demografi", sub_category: "agama", dataKey: "Katolik", dataValue: "30", type: "percentage" },
  { category: "demografi", sub_category: "agama", dataKey: "Islam", dataValue: "5", type: "percentage" },
  { category: "demografi", sub_category: "suku", dataKey: "Suku Kamoro", dataValue: "80", type: "percentage" },
  { category: "demografi", sub_category: "suku", dataKey: "Suku Amungme", dataValue: "15", type: "percentage" },
  { category: "demografi", sub_category: "suku", dataKey: "Lainnya", dataValue: "5", type: "percentage" },

  // Pendidikan
  { category: "pendidikan", sub_category: "tingkat", dataKey: "Tidak Sekolah", dataValue: "8", type: "percentage" },
  { category: "pendidikan", sub_category: "tingkat", dataKey: "SD/Sederajat", dataValue: "35", type: "percentage" },
  { category: "pendidikan", sub_category: "tingkat", dataKey: "SMP/Sederajat", dataValue: "28", type: "percentage" },
  { category: "pendidikan", sub_category: "tingkat", dataKey: "SMA/Sederajat", dataValue: "23", type: "percentage" },
  { category: "pendidikan", sub_category: "tingkat", dataKey: "Perguruan Tinggi", dataValue: "6", type: "percentage" },
  { category: "pendidikan", sub_category: "fasilitas", dataKey: "SD", dataValue: "2 unit", type: "text" },
  { category: "pendidikan", sub_category: "fasilitas", dataKey: "SMP", dataValue: "1 unit", type: "text" },
  { category: "pendidikan", sub_category: "fasilitas", dataKey: "SMA", dataValue: "1 unit", type: "text" },
  { category: "pendidikan", sub_category: "kualitas", dataKey: "Angka Melek Huruf", dataValue: "92", type: "percentage" },

  // Ekonomi
  { category: "ekonomi", sub_category: "mata_pencaharian", dataKey: "Nelayan", dataValue: "40", type: "percentage" },
  { category: "ekonomi", sub_category: "mata_pencaharian", dataKey: "Petani", dataValue: "25", type: "percentage" },
  { category: "ekonomi", sub_category: "mata_pencaharian", dataKey: "Pedagang", dataValue: "15", type: "percentage" },
  { category: "ekonomi", sub_category: "mata_pencaharian", dataKey: "PNS/TNI/Polri", dataValue: "10", type: "percentage" },
  { category: "ekonomi", sub_category: "mata_pencaharian", dataKey: "Lainnya", dataValue: "10", type: "percentage" },
  { category: "ekonomi", sub_category: "pendapatan", dataKey: "< Rp 1 juta", dataValue: "25", type: "percentage" },
  { category: "ekonomi", sub_category: "pendapatan", dataKey: "Rp 1-2 juta", dataValue: "45", type: "percentage" },
  { category: "ekonomi", sub_category: "pendapatan", dataKey: "Rp 2-5 juta", dataValue: "25", type: "percentage" },
  { category: "ekonomi", sub_category: "pendapatan", dataKey: "> Rp 5 juta", dataValue: "5", type: "percentage" },
  { category: "ekonomi", sub_category: "usaha", dataKey: "UMKM Aktif", dataValue: "85 unit", type: "text" },
  { category: "ekonomi", sub_category: "usaha", dataKey: "Koperasi", dataValue: "3 unit", type: "text" },

  // Infrastruktur  
  { category: "infrastruktur", sub_category: "transportasi", dataKey: "Jalan Beraspal", dataValue: "60", type: "percentage" },
  { category: "infrastruktur", sub_category: "transportasi", dataKey: "Dermaga", dataValue: "2 unit", type: "text" },
  { category: "infrastruktur", sub_category: "listrik", dataKey: "Rumah Berlistrik PLN", dataValue: "75", type: "percentage" },
  { category: "infrastruktur", sub_category: "listrik", dataKey: "Generator/Solar", dataValue: "25", type: "percentage" },
  { category: "infrastruktur", sub_category: "air", dataKey: "Air Bersih PDAM", dataValue: "40", type: "percentage" },
  { category: "infrastruktur", sub_category: "air", dataKey: "Sumur/Mata Air", dataValue: "60", type: "percentage" },
  { category: "infrastruktur", sub_category: "kesehatan", dataKey: "Puskesmas", dataValue: "1 unit", type: "text" },
  { category: "infrastruktur", sub_category: "kesehatan", dataKey: "Posyandu", dataValue: "5 unit", type: "text" },
  { category: "infrastruktur", sub_category: "komunikasi", dataKey: "Sinyal Seluler", dataValue: "70", type: "percentage" },
  { category: "infrastruktur", sub_category: "komunikasi", dataKey: "Internet", dataValue: "40", type: "percentage" },
];

// RT Demographics data
const rtDemographicsData = [
  {
    rtNumber: "RT001",
    rtName: "RT 001 - Wilayah Pusat Desa",
    jumlahKK: 45,
    jumlahWarga: 180,
    ketuaRT: "Bapak Yohanis Kambu",
    contactRT: "081234567801",
    alamatArea: "Area pusat desa dekat kantor kepala desa dan puskesmas",
  },
  {
    rtNumber: "RT002",
    rtName: "RT 002 - Wilayah Pantai Utara",
    jumlahKK: 38,
    jumlahWarga: 152,
    ketuaRT: "Bapak Marcus Yoweni",
    contactRT: "081234567802",
    alamatArea: "Area pantai utara dekat dermaga dan tempat wisata pantai",
  },
  {
    rtNumber: "RT003",
    rtName: "RT 003 - Wilayah Hutan Selatan",
    jumlahKK: 42,
    jumlahWarga: 168,
    ketuaRT: "Ibu Maria Tokoro",
    contactRT: "081234567803",
    alamatArea: "Area hutan selatan dekat air terjun dan kebun sagu",
  },
  {
    rtNumber: "RT004",
    rtName: "RT 004 - Wilayah Pesisir Timur",
    jumlahKK: 35,
    jumlahWarga: 140,
    ketuaRT: "Bapak Petrus Komoro",
    contactRT: "081234567804",
    alamatArea: "Area pesisir timur dekat tambak ikan dan mangrove",
  },
  {
    rtNumber: "RT005",
    rtName: "RT 005 - Wilayah Perbukitan Barat",
    jumlahKK: 40,
    jumlahWarga: 160,
    ketuaRT: "Bapak Simon Yekwauw",
    contactRT: "081234567805",
    alamatArea: "Area perbukitan barat dekat kebun kelapa dan rumah adat",
  },
  {
    rtNumber: "RT006",
    rtName: "RT 006 - Wilayah Danau Tengah",
    jumlahKK: 33,
    jumlahWarga: 132,
    ketuaRT: "Ibu Agnes Pakage",
    contactRT: "081234567806",
    alamatArea: "Area danau tengah dekat sumber air bersih dan area konservasi",
  },
  {
    rtNumber: "RT007",
    rtName: "RT 007 - Wilayah Perkebunan Utara",
    jumlahKK: 37,
    jumlahWarga: 148,
    ketuaRT: "Bapak Andreas Wamafma",
    contactRT: "081234567807",
    alamatArea: "Area perkebunan utara dekat kebun coklat dan kopi",
  },
  {
    rtNumber: "RT008",
    rtName: "RT 008 - Wilayah Muara Sungai",
    jumlahKK: 32,
    jumlahWarga: 128,
    ketuaRT: "Bapak Gabriel Aituarauw",
    contactRT: "081234567808",
    alamatArea: "Area muara sungai dekat pelabuhan kecil dan tambak udang",
  },
  {
    rtNumber: "RT009",
    rtName: "RT 009 - Wilayah Pegunungan",
    jumlahKK: 28,
    jumlahWarga: 112,
    ketuaRT: "Ibu Theresia Kambuaya",
    contactRT: "081234567809",
    alamatArea: "Area pegunungan dekat hutan lindung dan mata air",
  },
  {
    rtNumber: "RT010",
    rtName: "RT 010 - Wilayah Industri Kecil",
    jumlahKK: 30,
    jumlahWarga: 120,
    ketuaRT: "Bapak Dominikus Turu",
    contactRT: "081234567810",
    alamatArea: "Area industri kecil dekat workshop kapal dan bengkel",
  },
];

async function main() {
  try {
    console.log("🌱 Mulai seeding database...");
    
    await db.insert(leaders).values(leaderData);
    console.log("✅ Leaders data inserted");
    
    await db.insert(tourismSpots).values(tourismData);
    console.log("✅ Tourism spots data inserted");
    
    await db.insert(articles).values(articleData);
    console.log("✅ Articles data inserted");
    
    await db.insert(galleryImages).values(galleryData);
    console.log("✅ Gallery images data inserted");
    
    await db.insert(villageData).values(villageDataEntries);
    console.log("✅ Village data inserted");
    
    await db.insert(rtDemographics).values(rtDemographicsData);
    console.log("✅ RT Demographics data inserted");
    
    console.log("🎉 Seed data berhasil di-insert!");
    
    // Show RT Demographics summary
    const totalStats = await db.select().from(rtDemographics);
    const totalKK = totalStats.reduce((sum, rt) => sum + rt.jumlahKK, 0);
    const totalWarga = totalStats.reduce((sum, rt) => sum + rt.jumlahWarga, 0);
    
    console.log(`\n=== RINGKASAN DATA DEMOGRAFI RT ===`);
    console.log(`Total RT: ${totalStats.length}`);
    console.log(`Total KK: ${totalKK}`);
    console.log(`Total Warga: ${totalWarga}`);
    console.log(`Rata-rata KK per RT: ${Math.round(totalKK / totalStats.length)}`);
    console.log(`Rata-rata Warga per RT: ${Math.round(totalWarga / totalStats.length)}`);
    console.log(`\n=== DATA PER RT ===`);
    totalStats.forEach(rt => {
      console.log(`${rt.rtNumber}: ${rt.jumlahKK} KK, ${rt.jumlahWarga} warga - ${rt.ketuaRT}`);
    });
    
  } catch (error) {
    console.error("❌ Error saat seeding:", error);
    throw error;
  }
}

main()
  .then(() => {
    console.log("🏁 Selesai");
    process.exit(0);
  })
  .catch((error) => {
    console.error("💥 Terjadi error saat seeding:", error);
    process.exit(1);
  });
