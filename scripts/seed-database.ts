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
    name: "Pantai Pomako RT 4",
    description:
      "Pantai Selatan Kampung Atuka merupakan kawasan pesisir dengan hamparan pasir yang sangat luas. Garis pantainya memanjang mengarah langsung ke Laut Arafura dengan pemandangan sunset yang memukau.",
    imageUrl: "/src/assets/images/WisataPantai.jpg",
    category: "Alam",
    location: "Pantai Selatan mengarah langsung ke Laut Arafura",
    isPopular: true,
  },
  {
    name: "Wisata Kerajinan Edukasi Kamoro",
    description:
      "Wisata Kerajinan Kamoro merupakan salah satu potensi wisata budaya yang dimiliki oleh masyarakat Kampung Atuka, Mimika, Papua. Pengunjung dapat belajar membuat kerajinan tradisional langsung dari pengrajin lokal.",
    imageUrl: "/src/assets/images/KerajinanTangan.jpg",
    category: "Budaya",
    location: "Rumah Warga Kampung Atuka",
    isPopular: true,
  },
  {
    name: "Ekowisata Hutan Mangrove Terluas di Indonesia",
    description:
      "Kampung Atuka memiliki kawasan hutan mangrove yang sangat luas dan menjadi salah satu ekosistem penting di Indonesia. Pengunjung dapat menjelajahi hutan mangrove dengan perahu tradisional sambil mengamati flora dan fauna khas.",
    imageUrl: "/src/assets/images/Hutan.jpg",
    category: "Alam",
    location: "Kawasan Hutan Mangrove Atuka",
    isPopular: true,
  },
  {
    name: "Menjelajah Rasa Kuliner Ekstrem Khas Kamoro",
    description:
      "Kampung Atuka memiliki kekayaan kuliner khas yang berpotensi dikembangkan sebagai daya tarik wisata gastronomi, terutama makanan tradisional suku Kamoro yang unik dan bersejarah.",
    imageUrl: "/src/assets/images/MasyarakatAdat.jpg",
    category: "Kuliner",
    location: "Area Kuliner Tradisional",
    isPopular: true,
  },
  {
    name: "Air Terjun Mimika",
    description:
      "Air terjun dengan ketinggian 30 meter yang dikelilingi hutan tropis yang lebat, menawarkan pemandangan spektakuler dan udara segar pegunungan.",
    imageUrl: "https://picsum.photos/id/15/600/400",
    category: "Alam",
    location: "5 km dari pusat desa",
    isPopular: false,
  },
  {
    name: "Rumah Adat Kamoro",
    description:
      "Kunjungi rumah adat tradisional suku Kamoro yang dihiasi dengan ukiran kayu khas dan artefak budaya. Tempat yang sempurna untuk memahami sejarah dan tradisi lokal.",
    imageUrl: "/src/assets/images/RumahAdat.jpg",
    category: "Budaya",
    location: "Di pusat desa",
    isPopular: false,
  },
  {
    name: "Taman Burung Cenderawasih",
    description:
      "Area konservasi untuk burung Cenderawasih, ikon Papua. Pengunjung dapat mengamati burung-burung langka ini di habitat alaminya dengan panduan dari masyarakat lokal.",
    imageUrl: "https://picsum.photos/id/200/600/400",
    category: "Alam",
    location: "7 km dari pusat desa",
    isPopular: false,
  },
  {
    name: "Festival Budaya Atuka",
    description:
      "Festival tahunan yang menampilkan tarian tradisional, musik, dan kerajinan tangan. Biasanya diadakan pada bulan Agustus dengan partisipasi seluruh warga desa.",
    imageUrl: "https://picsum.photos/id/301/600/400",
    category: "Budaya",
    location: "Agustus setiap tahun",
    isPopular: false,
  },
  {
    name: "Spot Menyelam Karang Biru",
    description:
      "Lokasi diving terkenal dengan terumbu karang yang masih alami dan keanekaragaman kehidupan laut yang luar biasa. Cocok untuk snorkeling dan diving pemula hingga advanced.",
    imageUrl: "https://picsum.photos/id/65/600/400",
    category: "Alam",
    location: "3 km dari pantai utama",
    isPopular: true,
  },
];

const articleData = [
  {
    title:
      "Pembangunan Dermaga Baru untuk Tingkatkan Aksesibilitas Kampung Atuka",
    content:
      "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut. Pembangunan akan dimulai bulan depan dan diharapkan selesai dalam waktu enam bulan.",
    summary:
      "Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut.",
    imageUrl: "https://picsum.photos/id/22/800/400",
    category: "Pembangunan",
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

const villageDataEntries = [
  // Demografi
  {
    category: "demografi",
    sub_category: "populasi",
    dataKey: "Total Penduduk",
    dataValue: "1,250 Orang",
    type: "text",
  },
  {
    category: "demografi", 
    sub_category: "populasi",
    dataKey: "Jumlah Keluarga",
    dataValue: "320 KK",
    type: "text",
  },
  {
    category: "demografi",
    sub_category: "populasi",
    dataKey: "Kepadatan",
    dataValue: "45 jiwa/km²",
    type: "text",
  },
  {
    category: "demografi",
    sub_category: "populasi",
    dataKey: "Luas Wilayah",
    dataValue: "27.8 km²",
    type: "text",
  },
  {
    category: "demografi",
    sub_category: "usia",
    dataKey: "Usia 0-14 tahun",
    dataValue: "28",
    type: "percentage",
  },
  {
    category: "demografi",
    sub_category: "usia",
    dataKey: "Usia 15-24 tahun",
    dataValue: "21",
    type: "percentage",
  },
  {
    category: "demografi",
    sub_category: "usia",
    dataKey: "Usia 25-54 tahun",
    dataValue: "38",
    type: "percentage",
  },
  {
    category: "demografi",
    sub_category: "usia",
    dataKey: "Usia 55+ tahun",
    dataValue: "13",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Laki-laki",
    dataValue: "52",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Perempuan",
    dataValue: "48",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Suku Kamoro",
    dataValue: "65",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Suku Mee",
    dataValue: "18",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Suku Asmat",
    dataValue: "10",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Suku Papua lainnya",
    dataValue: "5",
    type: "percentage",
  },
  {
    category: "demografi",
    dataKey: "Lainnya",
    dataValue: "2",
    type: "percentage",
  },

  // Pendidikan
  {
    category: "pendidikan",
    dataKey: "Tidak Sekolah",
    dataValue: "12",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "SD/Sederajat",
    dataValue: "35",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "SMP/Sederajat",
    dataValue: "28",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "SMA/Sederajat",
    dataValue: "18",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "Diploma/Sarjana",
    dataValue: "7",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "Angka Melek Huruf Total",
    dataValue: "82",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "Angka Melek Huruf Laki-laki",
    dataValue: "85",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "Angka Melek Huruf Perempuan",
    dataValue: "79",
    type: "percentage",
  },
  {
    category: "pendidikan",
    dataKey: "Sekolah Dasar",
    dataValue: "2 Sekolah dengan 12 Guru dan 180 Siswa",
    type: "text",
  },
  {
    category: "pendidikan",
    dataKey: "Sekolah Menengah Pertama",
    dataValue: "1 Sekolah dengan 8 Guru dan 95 Siswa",
    type: "text",
  },
  {
    category: "pendidikan",
    dataKey: "Perpustakaan Desa",
    dataValue: "1 Perpustakaan dengan 2.000+ Koleksi Buku",
    type: "text",
  },
  {
    category: "pendidikan",
    dataKey: "Pusat Komputer Desa",
    dataValue: "1 Pusat dengan 10 Komputer dan Akses Internet",
    type: "text",
  },

  // Ekonomi
  {
    category: "ekonomi",
    dataKey: "Nelayan",
    dataValue: "45",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "Petani",
    dataValue: "28",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "Pengrajin",
    dataValue: "12",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "Jasa/Perdagangan",
    dataValue: "8",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "PNS/Pegawai",
    dataValue: "5",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "Lainnya",
    dataValue: "2",
    type: "percentage",
  },
  {
    category: "ekonomi",
    dataKey: "Pendapatan per Kapita",
    dataValue: "Rp 1.850.000 / bulan",
    type: "text",
  },
  {
    category: "ekonomi",
    dataKey: "Perikanan",
    dataValue:
      "Hasil laut berupa ikan tuna, kakap, dan udang menjadi komoditas utama desa",
    type: "text",
  },
  {
    category: "ekonomi",
    dataKey: "Pertanian",
    dataValue: "Budidaya tanaman sagu, kelapa, dan buah-buahan tropis",
    type: "text",
  },
  {
    category: "ekonomi",
    dataKey: "Kerajinan Tradisional",
    dataValue: "Ukiran kayu, anyaman, dan kerajinan dari bahan alami lokal",
    type: "text",
  },
  {
    category: "ekonomi",
    dataKey: "Pariwisata",
    dataValue:
      "Wisata alam dan budaya yang berkembang menjadi sumber ekonomi baru",
    type: "text",
  },

  // Infrastruktur
  {
    category: "infrastruktur",
    dataKey: "Kantor Desa",
    dataValue: "1 Unit, dibangun tahun 2015",
    type: "text",
  },
  {
    category: "infrastruktur",
    dataKey: "Pusat Kesehatan",
    dataValue: "1 Puskesmas Pembantu dengan 2 tenaga medis",
    type: "text",
  },
  {
    category: "infrastruktur",
    dataKey: "Tempat Ibadah",
    dataValue: "3 Gereja dan 1 Musholla",
    type: "text",
  },
  {
    category: "infrastruktur",
    dataKey: "Fasilitas Olahraga",
    dataValue: "1 Lapangan sepak bola dan 1 lapangan voli",
    type: "text",
  },
  {
    category: "infrastruktur",
    dataKey: "Akses Air Bersih",
    dataValue: "78",
    type: "percentage",
  },
  {
    category: "infrastruktur",
    dataKey: "Akses Listrik",
    dataValue: "85",
    type: "percentage",
  },
  {
    category: "infrastruktur",
    dataKey: "Sanitasi Layak",
    dataValue: "65",
    type: "percentage",
  },
  {
    category: "infrastruktur",
    dataKey: "Jaringan Telepon",
    dataValue: "55",
    type: "percentage",
  },
  {
    category: "infrastruktur",
    dataKey: "Akses Internet",
    dataValue: "40",
    type: "percentage",
  },
  {
    category: "infrastruktur",
    dataKey: "Transportasi Laut",
    dataValue: "Kapal ferry 2x seminggu ke Mimika",
    type: "text",
  },
  {
    category: "infrastruktur",
    dataKey: "Jalan Desa",
    dataValue: "60% jalan beraspal, 40% jalan tanah",
    type: "text",
  },
];

// RT Demographics data
const rtDemographicsData = [
  {
    rtNumber: "RT 01",
    rtName: "RT 01 - Wilayah Pusat Desa",
    jumlahKK: 28,
    jumlahWarga: 112,
    ketuaRT: "Bapak Yohanis Kambu",
    contactRT: "081234567801",
    alamatArea: "Area pusat desa dekat kantor kepala desa dan puskesmas",
  },
  {
    rtNumber: "RT 02",
    rtName: "RT 02 - Wilayah Pantai Utara",
    jumlahKK: 18,
    jumlahWarga: 72,
    ketuaRT: "Bapak Marcus Yoweni",
    contactRT: "081234567802",
    alamatArea: "Area pantai utara dekat dermaga dan tempat wisata pantai",
  },
  {
    rtNumber: "RT 03",
    rtName: "RT 03 - Wilayah Hutan Selatan",
    jumlahKK: 42,
    jumlahWarga: 168,
    ketuaRT: "Ibu Maria Tokoro",
    contactRT: "081234567803",
    alamatArea: "Area hutan selatan dekat air terjun dan kebun sagu",
  },
  {
    rtNumber: "RT 04",
    rtName: "RT 04 - Wilayah Pesisir Timur",
    jumlahKK: 12,
    jumlahWarga: 48,
    ketuaRT: "Bapak Petrus Komoro",
    contactRT: "081234567804",
    alamatArea: "Area pesisir timur dekat tambak ikan dan mangrove",
  },
  {
    rtNumber: "RT 05",
    rtName: "RT 05 - Wilayah Perbukitan Barat",
    jumlahKK: 100,
    jumlahWarga: 400,
    ketuaRT: "Bapak Simon Yekwauw",
    contactRT: "081234567805",
    alamatArea: "Area perbukitan barat dekat kebun kelapa dan rumah adat",
  },
];

async function main() {
  await db.insert(leaders).values(leaderData);
  await db.insert(tourismSpots).values(tourismData);
  await db.insert(articles).values(articleData);
  await db.insert(galleryImages).values(galleryData);
  await db.insert(villageData).values(villageDataEntries);
  await db.insert(rtDemographics).values(rtDemographicsData);
  
  console.log("Seed data berhasil di-insert!");
  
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
}

main()
  .then(() => {
    console.log("Selesai");
    process.exit(0);
  })
  .catch((error) => {
    console.error("Terjadi error saat seeding:", error);
    process.exit(1);
  });
