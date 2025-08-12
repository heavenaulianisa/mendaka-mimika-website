# Website Desa Atuka Mimika

Website resmi Desa Atuka, Kabupaten Mimika, Papua yang menampilkan informasi lengkap tentang desa, wisata, berita, dan data demografis.

## 🌟 Fitur Utama

### 🏠 **Frontend (User)**
- **Homepage** - Informasi utama desa dengan galeri dan berita terkini
- **Profil Desa** - Data lengkap demografis dan struktur organisasi
- **Wisata** - Katalog destinasi wisata dengan detail lengkap
- **Galeri** - Koleksi foto kegiatan dan pemandangan desa
- **Berita** - Artikel dan informasi terkini tentang desa
- **Lokasi** - Peta dan informasi geografis desa

### ⚙️ **Admin Panel**
- **Kelola Artikel** - CRUD lengkap untuk berita dan artikel
- **Kelola Galeri** - Upload dan manajemen foto galeri
- **Kelola Wisata** - Manajemen destinasi wisata
- **Kelola Data Desa** - Input dan update data demografis
- **Kelola Pemimpin** - Manajemen data struktur organisasi

## 🛠 Teknologi

- **Frontend**: React + TypeScript + Vite
- **Backend**: Node.js + Express
- **Database**: MySQL dengan Drizzle ORM
- **Styling**: Tailwind CSS + Shadcn/ui
- **Routing**: Wouter
- **Notifications**: React Hot Toast

## 🚀 Instalasi

### Prasyarat
- Node.js (v18 atau lebih baru)
- MySQL Database
- Git

### Langkah Instalasi

1. **Clone repository**
   \`\`\`bash
   git clone https://github.com/[username]/mendaka-mimika.git
   cd mendaka-mimika
   \`\`\`

2. **Install dependencies**
   \`\`\`bash
   npm install
   \`\`\`

3. **Setup database**
   - Buat database MySQL baru
   - Copy \`.env.example\` ke \`.env\`
   - Isi konfigurasi database di file \`.env\`

4. **Setup environment variables**
   \`\`\`env
   DATABASE_URL="mysql://user:password@localhost:3306/database_name"
   NODE_ENV=development
   \`\`\`

5. **Run database migrations**
   \`\`\`bash
   npm run db:push
   \`\`\`

6. **Start development server**
   \`\`\`bash
   npm run dev
   \`\`\`

Website akan berjalan di \`http://localhost:5000\`

## 📁 Struktur Project

\`\`\`
mendaka-mimika/
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/     # React components
│   │   ├── pages/          # Page components
│   │   ├── lib/           # Utilities
│   │   └── hooks/         # Custom hooks
│   └── index.html
├── server/                 # Backend Express
│   ├── index.ts           # Server entry point
│   ├── routes.ts          # API routes
│   ├── storage.ts         # Database operations
│   └── db.ts             # Database connection
├── shared/                 # Shared types & schemas
│   └── schema.ts          # Drizzle schema
├── scripts/               # Database scripts
└── package.json
\`\`\`

## 🔑 Admin Access

Untuk mengakses admin panel:
1. Buka \`http://localhost:5000/admin\`
2. Login dengan kredensial admin
3. Pilih menu yang ingin dikelola

### Menu Admin:
- **Artikel** - \`/admin/artikel\`
- **Galeri** - \`/admin/galeri\`
- **Wisata** - \`/admin/wisata\`
- **Data Desa** - \`/admin/data\`
- **Pemimpin** - \`/admin/leaders\`

## 🗄 Database Schema

### Tables:
- \`articles\` - Berita dan artikel
- \`gallery_images\` - Foto galeri
- \`tourism_spots\` - Destinasi wisata
- \`village_data\` - Data demografis desa
- \`leaders\` - Struktur organisasi
- \`rt_demographics\` - Data demografi RT

## 🚀 Deployment

### Development
\`\`\`bash
npm run dev
\`\`\`

### Production Build
\`\`\`bash
npm run build
npm start
\`\`\`

### Environment Variables untuk Production
\`\`\`env
NODE_ENV=production
DATABASE_URL="mysql://user:password@host:port/database"
PORT=5000
\`\`\`

## 🤝 Contributing

1. Fork repository
2. Buat branch feature (\`git checkout -b feature/amazing-feature\`)
3. Commit changes (\`git commit -m 'Add amazing feature'\`)
4. Push ke branch (\`git push origin feature/amazing-feature\`)
5. Open Pull Request

## 📝 License

Project ini menggunakan MIT License - lihat file [LICENSE](LICENSE) untuk detail.

## 👥 Team

- **Developer**: [Nama Developer]
- **Client**: Desa Atuka, Mimika, Papua

## 📞 Support

Jika ada pertanyaan atau masalah, silakan:
- Buat issue di GitHub
- Hubungi tim development

---

**© 2025 Website Desa Atuka Mimika. All rights reserved.**
