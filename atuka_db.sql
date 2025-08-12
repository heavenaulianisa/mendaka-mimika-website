use atuka_db;
INSERT INTO leaders (name, position, description, imageUrl) VALUES
('Bapak Martinus Yoweni', 'Kepala Desa', 'Memimpin desa sejak 2018 dengan fokus pada pengembangan infrastruktur dan pariwisata berkelanjutan.', 'https://picsum.photos/id/1012/400/300'),
('Ibu Maria Tokoro', 'Sekretaris Desa', 'Bertanggung jawab atas administrasi desa dan program-program pemberdayaan perempuan.', 'https://picsum.photos/id/1027/400/300'),
('Bapak Petrus Kambu', 'Ketua Adat', 'Menjaga dan melestarikan tradisi dan kearifan lokal suku Atuka selama lebih dari 30 tahun.', 'https://picsum.photos/id/1025/400/300');

INSERT INTO tourism_spots (name, description, imageUrl, category, location, isPopular) VALUES
('Pantai Atuka', 'Pantai berpasir putih dengan air jernih dan terumbu karang yang indah, sempurna untuk snorkeling dan berenang.', 'https://picsum.photos/id/1019/600/400', 'Alam', '2 km dari pusat desa', TRUE),
('Air Terjun Mimika', 'Air terjun dengan ketinggian 30 meter yang dikelilingi hutan tropis yang lebat, menawarkan pemandangan spektakuler.', 'https://picsum.photos/id/15/600/400', 'Alam', '5 km dari pusat desa', FALSE),
('Rumah Adat Kamoro', 'Kunjungi rumah adat tradisional suku Kamoro yang dihiasi dengan ukiran kayu khas dan artefak budaya.', 'https://picsum.photos/id/188/600/400', 'Budaya', 'Di pusat desa', FALSE),
('Taman Burung Cenderawasih', 'Area konservasi untuk burung Cenderawasih, ikon Papua. Pengunjung dapat mengamati burung-burung langka ini di habitat alaminya.', 'https://picsum.photos/id/200/600/400', 'Alam', '7 km dari pusat desa', FALSE),
('Festival Budaya Atuka', 'Festival tahunan yang menampilkan tarian tradisional, musik, dan kerajinan tangan. Biasanya diadakan pada bulan Agustus.', 'https://picsum.photos/id/301/600/400', 'Budaya', 'Agustus setiap tahun', FALSE),
('Spot Menyelam Karang Biru', 'Lokasi diving terkenal dengan terumbu karang yang masih alami dan keanekaragaman kehidupan laut yang luar biasa.', 'https://picsum.photos/id/65/600/400', 'Alam', '3 km dari pantai utama', TRUE);

INSERT INTO articles (title, content, summary, imageUrl, category, publishedAt) VALUES
('Pembangunan Dermaga Baru untuk Tingkatkan Aksesibilitas Kampung Atuka',
 'Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut. Pembangunan akan dimulai bulan depan dan diharapkan selesai dalam waktu enam bulan.',
 'Pemerintah daerah telah mengalokasikan dana untuk pembangunan dermaga baru di Desa Kampung Atuka. Proyek ini bertujuan untuk meningkatkan aksesibilitas dan mendukung pengembangan pariwisata di daerah tersebut.',
 'https://picsum.photos/id/22/800/400', 'Pembangunan', '2023-08-12'),

('Festival Budaya Atuka 2023 Akan Digelar Bulan Depan',
 'Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua. Festival ini merupakan acara tahunan yang sangat dinantikan oleh masyarakat dan wisatawan.',
 'Festival tahunan ini akan menampilkan berbagai pertunjukan budaya dan pameran kerajinan lokal dari seluruh Papua.',
 'https://picsum.photos/id/145/500/300', 'Budaya', '2023-08-05'),

('Program Beasiswa untuk Pelajar Desa Kampung Atuka',
 'Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Kampung Atuka. Program ini akan membantu siswa berbakat untuk melanjutkan pendidikan ke jenjang yang lebih tinggi.',
 'Pemerintah daerah meluncurkan program beasiswa untuk mendukung pendidikan anak-anak dari Desa Kampung Atuka.',
 'https://picsum.photos/id/50/500/300', 'Pendidikan', '2023-07-28'),

('Upaya Konservasi Terumbu Karang di Perairan Kampung Atuka',
 'Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Kampung Atuka. Upaya ini penting untuk menjaga keanekaragaman hayati laut dan mendukung pariwisata berkelanjutan.',
 'Kelompok lingkungan lokal bekerja sama dengan pemerintah untuk melindungi ekosistem terumbu karang di sekitar Kampung Atuka.',
 'https://picsum.photos/id/135/500/300', 'Lingkungan', '2023-07-15'),

('Program Kesehatan Gratis untuk Penduduk Desa',
 'Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Kampung Atuka. Program ini bertujuan untuk meningkatkan kesadaran akan pentingnya kesehatan dan memberikan layanan preventif.',
 'Dinas Kesehatan meluncurkan program pemeriksaan kesehatan gratis untuk seluruh penduduk Desa Kampung Atuka.',
 'https://picsum.photos/id/237/500/300', 'Kesehatan', '2023-07-02');

INSERT INTO gallery_images (imageUrl, title, category) VALUES
('https://picsum.photos/id/1029/400/300', 'Terumbu Karang', 'Alam'),
('https://picsum.photos/id/173/400/300', 'Pantai Atuka', 'Alam'),
('https://picsum.photos/id/167/400/300', 'Tarian Adat', 'Budaya'),
('https://picsum.photos/id/175/400/300', 'Kerajinan Tangan', 'Budaya'),
('https://picsum.photos/id/29/400/300', 'Air Terjun', 'Alam'),
('https://picsum.photos/id/164/400/300', 'Kehidupan Nelayan', 'Masyarakat'),
('https://picsum.photos/id/188/400/300', 'Pemandangan Desa', 'Masyarakat'),
('https://picsum.photos/id/177/400/300', 'Anak-anak Desa', 'Masyarakat');

INSERT INTO village_data (category, dataKey, dataValue, type) VALUES
('demografi', 'Total Penduduk', '1,250 Orang', 'text'),
('demografi', 'Jumlah Keluarga', '320 KK', 'text'),
('demografi', 'Kepadatan', '45 jiwa/km²', 'text'),
('demografi', 'Luas Wilayah', '27.8 km²', 'text'),
('demografi', 'Usia 0-14 tahun', '28', 'percentage'),
('demografi', 'Usia 15-24 tahun', '21', 'percentage'),
('demografi', 'Usia 25-54 tahun', '38', 'percentage'),
('demografi', 'Usia 55+ tahun', '13', 'percentage'),
('demografi', 'Laki-laki', '52', 'percentage'),
('demografi', 'Perempuan', '48', 'percentage'),
('demografi', 'Suku Kamoro', '65', 'percentage'),
('demografi', 'Suku Mee', '18', 'percentage'),
('demografi', 'Suku Asmat', '10', 'percentage'),
('demografi', 'Suku Papua lainnya', '5', 'percentage'),
('demografi', 'Suku Lainnya', '2', 'percentage');


INSERT INTO village_data (category, dataKey, dataValue, type) VALUES
('pendidikan', 'Tidak Sekolah', '12', 'percentage'),
('pendidikan', 'SD/Sederajat', '35', 'percentage'),
('pendidikan', 'SMP/Sederajat', '28', 'percentage'),
('pendidikan', 'SMA/Sederajat', '18', 'percentage'),
('pendidikan', 'Diploma/Sarjana', '7', 'percentage'),
('pendidikan', 'Angka Melek Huruf Total', '82', 'percentage'),
('pendidikan', 'Angka Melek Huruf Laki-laki', '85', 'percentage'),
('pendidikan', 'Angka Melek Huruf Perempuan', '79', 'percentage'),
('pendidikan', 'Sekolah Dasar', '2 Sekolah dengan 12 Guru dan 180 Siswa', 'text'),
('pendidikan', 'Sekolah Menengah Pertama', '1 Sekolah dengan 8 Guru dan 95 Siswa', 'text'),
('pendidikan', 'Perpustakaan Desa', '1 Perpustakaan dengan 2.000+ Koleksi Buku', 'text'),
('pendidikan', 'Pusat Komputer Desa', '1 Pusat dengan 10 Komputer dan Akses Internet', 'text');


INSERT INTO village_data (category, dataKey, dataValue, type) VALUES
('ekonomi', 'Nelayan', '45', 'percentage'),
('ekonomi', 'Petani', '28', 'percentage'),
('ekonomi', 'Pengrajin', '12', 'percentage'),
('ekonomi', 'Jasa/Perdagangan', '8', 'percentage'),
('ekonomi', 'PNS/Pegawai', '5', 'percentage'),
('ekonomi', 'Lainnya', '2', 'percentage'),
('ekonomi', 'Pendapatan per Kapita', 'Rp 1.850.000 / bulan', 'text'),
('ekonomi', 'Perikanan', 'Hasil laut berupa ikan tuna, kakap, dan udang menjadi komoditas utama desa', 'text'),
('ekonomi', 'Pertanian', 'Budidaya tanaman sagu, kelapa, dan buah-buahan tropis', 'text'),
('ekonomi', 'Kerajinan Tradisional', 'Ukiran kayu, anyaman, dan kerajinan dari bahan alami lokal', 'text'),
('ekonomi', 'Pariwisata', 'Wisata alam dan budaya yang berkembang menjadi sumber ekonomi baru', 'text');

INSERT INTO village_data (category, dataKey, dataValue, type) VALUES
('infrastruktur', 'Kantor Desa', '1 Unit, dibangun tahun 2015', 'text'),
('infrastruktur', 'Pusat Kesehatan', '1 Puskesmas Pembantu dengan 2 tenaga medis', 'text'),
('infrastruktur', 'Tempat Ibadah', '3 Gereja dan 1 Musholla', 'text'),
('infrastruktur', 'Fasilitas Olahraga', '1 Lapangan sepak bola dan 1 lapangan voli', 'text'),
('infrastruktur', 'Akses Air Bersih', '78', 'percentage'),
('infrastruktur', 'Akses Listrik', '85', 'percentage'),
('infrastruktur', 'Sanitasi Layak', '65', 'percentage'),
('infrastruktur', 'Jaringan Telepon', '55', 'percentage'),
('infrastruktur', 'Akses Internet', '40', 'percentage'),
('infrastruktur', 'Transportasi Laut', 'Kapal ferry 2x seminggu ke Mimika', 'text'),
('infrastruktur', 'Jalan Desa', '60% jalan beraspal, 40% jalan tanah', 'text');

