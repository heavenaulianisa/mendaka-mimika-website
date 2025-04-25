import { useEffect, useState } from 'react';
import { Link } from 'wouter';
import { useQuery } from '@tanstack/react-query';
import {
  Users,
  MapPin,
  Calendar,
  ArrowRight,
  Building,
  School,
  BookOpen,
  Laptop,
  Fish,
  Leaf,
  Palmtree,
  Umbrella,
  Hospital,
  Church,
  Volleyball,
  Ship,
  TrafficCone,
} from 'lucide-react';
import { Clock } from '@/components/ui/clock';
import { Phone } from '@/components/ui/phone';
import { Button } from '@/components/ui/button';
import { StatCard, DataProgressBar, InfoItem } from '@/components/ui/stats-card';
import { GoogleMap } from '@/components/ui/map';
import { LeaderCard } from '@/components/ui/leader-card';
import { TourismCard } from '@/components/ui/tourism-card';
import { NewsCardFeatured, NewsCardSmall } from '@/components/ui/news-card';
import { GalleryItem } from '@/components/ui/gallery-item';
import { DataTabs, TabContent } from '@/components/ui/data-tabs';
import { Badge } from '@/components/ui/badge';
import { Leader, TourismSpot, Article, GalleryImage, VillageData } from '@shared/schema';

export default function Home() {
  const [activeTab, setActiveTab] = useState('demografi');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('Semua');

  // Data fetching with React Query
  const { data: leaders } = useQuery({
    queryKey: ['/api/leaders'],
  });

  const { data: tourismSpots } = useQuery({
    queryKey: ['/api/tourism-spots'],
  });

  const { data: featuredArticle } = useQuery({
    queryKey: ['/api/articles/featured'],
  });

  const { data: recentArticles } = useQuery({
    queryKey: ['/api/articles/recent'],
  });

  const { data: galleryImages } = useQuery({
    queryKey: ['/api/gallery'],
  });

  const { data: villageData } = useQuery({
    queryKey: ['/api/village-data'],
  });

  // Filter village data based on active tab
  const filterVillageDataByCategory = (category: string) => {
    if (!villageData) return [];
    return villageData.filter((data: VillageData) => data.category === category);
  };

  // Filter gallery images based on active category
  const filteredGalleryImages = () => {
    if (!galleryImages) return [];
    
    if (activeGalleryCategory === 'Semua') {
      return galleryImages;
    }
    
    return galleryImages.filter((image: GalleryImage) => image.category === activeGalleryCategory);
  };

  return (
    <>
      {/* Hero Section */}
      <section id="beranda" className="relative overflow-hidden">
        <div 
          className="hero-image relative h-[90vh] bg-cover bg-center" 
          style={{ backgroundImage: "url('https://images.unsplash.com/photo-1551021470-c9c3580e1890?auto=format&fit=crop&w=1600&h=900&q=80')" }}
        >
          {/* Gradient overlay with wave pattern */}
          <div className="absolute inset-0 bg-gradient-to-r from-primary/70 to-secondary/50"></div>
          
          {/* Decorative wave effect */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
              <path fill="#ffffff" fillOpacity="1" d="M0,256L48,245.3C96,235,192,213,288,202.7C384,192,480,192,576,202.7C672,213,768,235,864,229.3C960,224,1056,192,1152,186.7C1248,181,1344,203,1392,213.3L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"></path>
            </svg>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center max-w-4xl px-4 z-10">
              <div className="inline-block bg-white/10 backdrop-blur-sm p-1 px-4 rounded-full mb-4">
                <span className="text-white font-medium">Selamat Datang di Website Resmi</span>
              </div>
              <h1 className="font-heading font-bold text-4xl md:text-6xl text-white mb-4 drop-shadow-lg">
                Desa Pulau Atuka
              </h1>
              <p className="font-cultural text-xl md:text-2xl text-white mb-8 drop-shadow-md">
                Keindahan Papua Tengah yang Tersembunyi
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-primary to-primary-light hover:from-primary-light hover:to-primary text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <a href="#profil">Jelajahi Desa Kami</a>
                </Button>
                <Button 
                  asChild
                  className="bg-gradient-to-r from-accent to-accent-light hover:from-accent-light hover:to-accent text-white font-bold py-3 px-8 rounded-full transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
                >
                  <a href="#wisata">Destinasi Wisata</a>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Quick Info Stats */}
        <div className="relative -mt-20 px-4 z-10">
          <div className="container mx-auto">
            <div className="bg-white rounded-2xl shadow-xl p-6 grid grid-cols-1 md:grid-cols-3 gap-8 border border-gray-50">
              <StatCard 
                icon={<Users className="h-10 w-10" />} 
                title="Penduduk" 
                value="1,250+" 
                iconColor="text-primary"
              />
              <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
              <StatCard 
                icon={<MapPin className="h-10 w-10" />} 
                title="Destinasi Wisata" 
                value="12" 
                iconColor="text-secondary"
              />
              <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
              <StatCard 
                icon={<Calendar className="h-10 w-10" />} 
                title="Festival Budaya Tahunan" 
                value="7" 
                iconColor="text-accent"
              />
              <div className="hidden md:block w-px bg-gradient-to-b from-transparent via-gray-200 to-transparent"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Profile Section */}
      <section id="profil" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-5xl gradient-text-primary mb-4">Profil Desa Pulau Atuka</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-accent to-accent-light rounded-full mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Mengenal lebih dekat kehidupan, budaya dan sejarah masyarakat Desa Pulau Atuka di Mimiki, Papua Tengah.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">
            <div>
              <h3 className="font-heading font-semibold text-2xl mb-4 text-primary-dark">Sejarah Desa</h3>
              <p className="mb-4">Desa Pulau Atuka memiliki sejarah yang kaya dan panjang, berawal dari komunitas nelayan kecil pada abad ke-18. Desa ini didirikan oleh suku asli Papua yang mencari tempat bermukim yang subur dengan akses ke laut.</p>
              <p className="mb-4">Selama bertahun-tahun, desa ini telah mempertahankan tradisi dan budaya mereka, sambil beradaptasi dengan perubahan modern. Masyarakat desa terus melestarikan kearifan lokal yang telah diturunkan dari generasi ke generasi.</p>
              
              <h3 className="font-heading font-semibold text-2xl mb-4 mt-8 text-primary-dark">Budaya dan Tradisi</h3>
              <p className="mb-4">Masyarakat Pulau Atuka memiliki tradisi yang kaya, dengan berbagai festival dan upacara adat yang masih dipertahankan hingga saat ini. Seni ukir kayu dan kerajinan tangan tradisional menjadi ciri khas komunitas ini.</p>
              <p>Bahasa lokal Papua masih aktif digunakan dalam kehidupan sehari-hari, berdampingan dengan Bahasa Indonesia sebagai bahasa nasional.</p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <GalleryItem 
                imageUrl="https://images.unsplash.com/photo-1622663158711-d799e0f7ac32?auto=format&fit=crop&w=500&h=350&q=80" 
                title="Rumah Tradisional Papua"
              />
              <GalleryItem 
                imageUrl="https://images.unsplash.com/photo-1583148884553-e2ba210228dc?auto=format&fit=crop&w=500&h=350&q=80" 
                title="Kerajinan Tangan Tradisional"
              />
              <GalleryItem 
                imageUrl="https://images.unsplash.com/photo-1584454435957-0197a84a5566?auto=format&fit=crop&w=500&h=350&q=80" 
                title="Pantai Pulau Atuka"
              />
              <GalleryItem 
                imageUrl="https://images.unsplash.com/photo-1536180931879-fd2d652e7a5d?auto=format&fit=crop&w=500&h=350&q=80" 
                title="Hutan di Sekitar Desa"
              />
            </div>
          </div>
          
          {/* Village Leaders */}
          <div className="mt-16">
            <h3 className="font-heading font-semibold text-2xl mb-8 text-center text-primary-dark">Pemimpin Desa</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {leaders?.map((leader: Leader) => (
                <LeaderCard
                  key={leader.id}
                  name={leader.name}
                  position={leader.position}
                  description={leader.description}
                  imageUrl={leader.imageUrl}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="lokasi" className="py-16 px-4 bg-neutral-light">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Lokasi Desa</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Pulau Atuka terletak di Mimiki, Papua Tengah dengan keindahan alam yang menakjubkan.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <GoogleMap 
                apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY || ''}
                center={{ lat: -3.6917, lng: 137.1538 }}
                zoom={14}
                markers={[
                  { position: { lat: -3.6917, lng: 137.1538 }, title: 'Desa Pulau Atuka' }
                ]}
              />
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="font-heading text-xl font-semibold mb-4 text-primary-dark">Informasi Lokasi</h3>
              
              <div className="mb-4 pb-4 border-b border-gray-200">
                <h4 className="flex items-center text-lg font-medium mb-2">
                  <MapPin className="text-accent mr-2" /> Alamat
                </h4>
                <p>Desa Pulau Atuka<br />Kecamatan Mimiki<br />Kabupaten Papua Tengah<br />Provinsi Papua</p>
              </div>
              
              <div className="mb-4 pb-4 border-b border-gray-200">
                <h4 className="flex items-center text-lg font-medium mb-2">
                  <TrafficCone className="text-accent mr-2" /> Akses
                </h4>
                <p>Dapat diakses melalui jalur laut dari Pelabuhan Mimiki atau jalur udara dari Bandara Timika dengan penerbangan kecil.</p>
              </div>
              
              <div className="mb-4 pb-4 border-b border-gray-200">
                <h4 className="flex items-center text-lg font-medium mb-2">
                  <Clock className="text-accent mr-2" /> Waktu Tempuh
                </h4>
                <p>Dari Kota Timika: 3-4 jam perjalanan<br />Dari Ibukota Provinsi: 6-7 jam perjalanan</p>
              </div>
              
              <div>
                <h4 className="flex items-center text-lg font-medium mb-2">
                  <Phone className="text-accent mr-2" /> Kontak
                </h4>
                <p>Kantor Desa: (0123) 456-789<br />Email: info@desapulauatuka.go.id</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tourism Section */}
      <section id="wisata" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Destinasi Wisata</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Jelajahi keindahan alam dan budaya yang ditawarkan oleh Desa Pulau Atuka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {tourismSpots?.slice(0, 6).map((spot: TourismSpot) => (
              <TourismCard
                key={spot.id}
                id={spot.id}
                name={spot.name}
                description={spot.description}
                imageUrl={spot.imageUrl}
                category={spot.category}
                location={spot.location}
                isPopular={spot.isPopular}
              />
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <Button 
              className="inline-block bg-primary hover:bg-primary-light text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Lihat Semua Destinasi
            </Button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="berita" className="py-16 px-4 bg-neutral-light">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Berita Terbaru</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Informasi dan berita terkini dari Desa Pulau Atuka dan sekitarnya.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              {/* Featured News */}
              {featuredArticle && (
                <NewsCardFeatured
                  id={featuredArticle.id}
                  title={featuredArticle.title}
                  summary={featuredArticle.summary}
                  imageUrl={featuredArticle.imageUrl}
                  category={featuredArticle.category}
                  publishedAt={featuredArticle.publishedAt}
                />
              )}
              
              {/* Recent News List */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                {recentArticles?.slice(0, 4).map((article: Article) => (
                  <NewsCardSmall
                    key={article.id}
                    id={article.id}
                    title={article.title}
                    summary={article.summary}
                    imageUrl={article.imageUrl}
                    category={article.category}
                    publishedAt={article.publishedAt}
                  />
                ))}
              </div>
            </div>
            
            {/* Sidebar */}
            <div>
              <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                <div className="p-4 bg-primary text-white">
                  <h3 className="font-heading font-bold text-lg">Kategori</h3>
                </div>
                <div className="p-4">
                  <ul className="space-y-2">
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Pembangunan <Badge className="bg-neutral-light text-neutral-dark">7</Badge></a></li>
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Budaya <Badge className="bg-neutral-light text-neutral-dark">12</Badge></a></li>
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Pendidikan <Badge className="bg-neutral-light text-neutral-dark">5</Badge></a></li>
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Lingkungan <Badge className="bg-neutral-light text-neutral-dark">8</Badge></a></li>
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Kesehatan <Badge className="bg-neutral-light text-neutral-dark">6</Badge></a></li>
                    <li><a href="#" className="flex justify-between items-center hover:text-primary">Pariwisata <Badge className="bg-neutral-light text-neutral-dark">15</Badge></a></li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg overflow-hidden mb-6">
                <div className="p-4 bg-primary text-white">
                  <h3 className="font-heading font-bold text-lg">Pengumuman</h3>
                </div>
                <div className="p-4">
                  <ul className="space-y-4">
                    <li>
                      <span className="text-xs text-neutral-dark">20 Agustus 2023</span>
                      <h4 className="font-medium hover:text-primary mb-1">Rapat Warga: Pembahasan Program Kerja 2023</h4>
                      <p className="text-sm text-neutral-dark">Aula Desa, 19:00 WIT</p>
                    </li>
                    <li>
                      <span className="text-xs text-neutral-dark">25 Agustus 2023</span>
                      <h4 className="font-medium hover:text-primary mb-1">Pelatihan Keterampilan Digital untuk Pemuda</h4>
                      <p className="text-sm text-neutral-dark">Pusat Komunitas Desa, 09:00 WIT</p>
                    </li>
                    <li>
                      <span className="text-xs text-neutral-dark">1 September 2023</span>
                      <h4 className="font-medium hover:text-primary mb-1">Gotong Royong Bersih Pantai</h4>
                      <p className="text-sm text-neutral-dark">Pantai Atuka, 07:00 WIT</p>
                    </li>
                  </ul>
                </div>
              </div>
              
              <div className="bg-white rounded-lg shadow-lg overflow-hidden">
                <div className="p-4 bg-primary text-white">
                  <h3 className="font-heading font-bold text-lg">Agenda Mendatang</h3>
                </div>
                <div className="p-4">
                  <div className="space-y-4">
                    <div className="flex items-start">
                      <div className="bg-accent text-white text-center rounded-lg p-2 mr-3 w-16">
                        <span className="block text-2xl font-bold">28</span>
                        <span className="text-xs">Agt</span>
                      </div>
                      <div>
                        <h4 className="font-medium hover:text-primary">Festival Budaya Atuka 2023</h4>
                        <p className="text-sm text-neutral-dark">Lapangan Desa, 10:00 - 22:00 WIT</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-accent text-white text-center rounded-lg p-2 mr-3 w-16">
                        <span className="block text-2xl font-bold">5</span>
                        <span className="text-xs">Sep</span>
                      </div>
                      <div>
                        <h4 className="font-medium hover:text-primary">Peresmian Dermaga Baru</h4>
                        <p className="text-sm text-neutral-dark">Pelabuhan Desa, 09:00 WIT</p>
                      </div>
                    </div>
                    
                    <div className="flex items-start">
                      <div className="bg-accent text-white text-center rounded-lg p-2 mr-3 w-16">
                        <span className="block text-2xl font-bold">12</span>
                        <span className="text-xs">Sep</span>
                      </div>
                      <div>
                        <h4 className="font-medium hover:text-primary">Kompetisi Kerajinan Tradisional</h4>
                        <p className="text-sm text-neutral-dark">Balai Desa, 13:00 WIT</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          
          <div className="mt-12 text-center">
            <Button 
              className="inline-block bg-primary hover:bg-primary-light text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Lihat Semua Berita
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeri" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Galeri Desa</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Kumpulan foto-foto keindahan dan kehidupan di Desa Pulau Atuka.</p>
          </div>
          
          {/* Gallery Filter */}
          <div className="flex flex-wrap justify-center mb-8">
            <button 
              className={`px-5 py-2 m-1 rounded-full focus:outline-none ${activeGalleryCategory === 'Semua' ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-dark hover:bg-primary hover:text-white'} transition-colors duration-200`}
              onClick={() => setActiveGalleryCategory('Semua')}
            >
              Semua
            </button>
            <button 
              className={`px-5 py-2 m-1 rounded-full focus:outline-none ${activeGalleryCategory === 'Alam' ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-dark hover:bg-primary hover:text-white'} transition-colors duration-200`}
              onClick={() => setActiveGalleryCategory('Alam')}
            >
              Alam
            </button>
            <button 
              className={`px-5 py-2 m-1 rounded-full focus:outline-none ${activeGalleryCategory === 'Budaya' ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-dark hover:bg-primary hover:text-white'} transition-colors duration-200`}
              onClick={() => setActiveGalleryCategory('Budaya')}
            >
              Budaya
            </button>
            <button 
              className={`px-5 py-2 m-1 rounded-full focus:outline-none ${activeGalleryCategory === 'Masyarakat' ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-dark hover:bg-primary hover:text-white'} transition-colors duration-200`}
              onClick={() => setActiveGalleryCategory('Masyarakat')}
            >
              Masyarakat
            </button>
            <button 
              className={`px-5 py-2 m-1 rounded-full focus:outline-none ${activeGalleryCategory === 'Wisata' ? 'bg-primary text-white' : 'bg-neutral-light text-neutral-dark hover:bg-primary hover:text-white'} transition-colors duration-200`}
              onClick={() => setActiveGalleryCategory('Wisata')}
            >
              Wisata
            </button>
          </div>
          
          {/* Gallery Grid */}
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {filteredGalleryImages().map((image: GalleryImage) => (
              <GalleryItem
                key={image.id}
                imageUrl={image.imageUrl}
                title={image.title}
              />
            ))}
          </div>
          
          <div className="mt-8 text-center">
            <Button 
              className="inline-block bg-primary hover:bg-primary-light text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Lihat Lebih Banyak
            </Button>
          </div>
        </div>
      </section>

      {/* Village Data Section */}
      <section id="data" className="py-16 px-4 bg-neutral-light">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-primary mb-4">Data Desa</h2>
            <div className="w-20 h-1 bg-accent mx-auto mb-6"></div>
            <p className="max-w-2xl mx-auto text-lg">Informasi statistik dan data demografis tentang Desa Pulau Atuka.</p>
          </div>
          
          {/* Data Tabs */}
          <div className="mb-10">
            <DataTabs 
              options={[
                { value: 'demografi', label: 'Demografi' },
                { value: 'pendidikan', label: 'Pendidikan' },
                { value: 'ekonomi', label: 'Ekonomi' },
                { value: 'infrastruktur', label: 'Infrastruktur' }
              ]}
              defaultValue={activeTab}
              onChange={setActiveTab}
            >
              {/* Demographics Tab */}
              <TabContent value="demografi" activeTab={activeTab}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Populasi Desa</h3>
                    <div className="bg-neutral-light p-4 rounded-lg mb-4">
                      {filterVillageDataByCategory('demografi')
                        .filter(data => ['Total Penduduk', 'Jumlah Keluarga', 'Kepadatan', 'Luas Wilayah'].includes(data.dataKey))
                        .map((data, index) => (
                          <div key={data.id} className="flex justify-between mb-2">
                            <span className="font-medium">{data.dataKey}:</span>
                            <span>{data.dataValue}</span>
                          </div>
                        ))}
                    </div>
                    
                    <h4 className="font-medium text-lg mb-2">Distribusi Usia</h4>
                    <div className="space-y-3 mb-6">
                      {filterVillageDataByCategory('demografi')
                        .filter(data => ['Usia 0-14 tahun', 'Usia 15-24 tahun', 'Usia 25-54 tahun', 'Usia 55+ tahun'].includes(data.dataKey))
                        .map((data, index) => (
                          <DataProgressBar
                            key={data.id}
                            label={data.dataKey}
                            value={parseInt(data.dataValue)}
                            bgColor="bg-primary"
                          />
                        ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Informasi Demografis</h3>
                    
                    <h4 className="font-medium text-lg mb-2">Komposisi Gender</h4>
                    <div className="bg-neutral-light p-4 rounded-lg mb-6 flex">
                      <div className="w-1/2 text-center p-2">
                        <Users className="h-8 w-8 text-primary mx-auto mb-2" />
                        <div className="font-bold text-xl">
                          {filterVillageDataByCategory('demografi').find(data => data.dataKey === 'Pria')?.dataValue}%
                        </div>
                        <div className="text-sm">
                          {filterVillageDataByCategory('demografi').find(data => data.dataKey === 'Pria Total')?.dataValue} Pria
                        </div>
                      </div>
                      <div className="w-1/2 text-center p-2">
                        <Users className="h-8 w-8 text-accent mx-auto mb-2" />
                        <div className="font-bold text-xl">
                          {filterVillageDataByCategory('demografi').find(data => data.dataKey === 'Wanita')?.dataValue}%
                        </div>
                        <div className="text-sm">
                          {filterVillageDataByCategory('demografi').find(data => data.dataKey === 'Wanita Total')?.dataValue} Wanita
                        </div>
                      </div>
                    </div>
                    
                    <h4 className="font-medium text-lg mb-2">Agama</h4>
                    <div className="space-y-3 mb-6">
                      {filterVillageDataByCategory('demografi')
                        .filter(data => ['Protestan', 'Katolik', 'Islam', 'Lainnya'].includes(data.dataKey))
                        .map((data, index) => (
                          <DataProgressBar
                            key={data.id}
                            label={data.dataKey}
                            value={parseInt(data.dataValue)}
                            bgColor="bg-secondary"
                          />
                        ))}
                    </div>
                  </div>
                </div>
              </TabContent>
              
              {/* Education Tab */}
              <TabContent value="pendidikan" activeTab={activeTab}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Tingkat Pendidikan</h3>
                    <div className="space-y-3 mb-6">
                      {filterVillageDataByCategory('pendidikan')
                        .filter(data => ['Tidak Sekolah', 'SD/Sederajat', 'SMP/Sederajat', 'SMA/Sederajat', 'Diploma/Sarjana'].includes(data.dataKey))
                        .map((data, index) => {
                          const colors = ['bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500', 'bg-blue-500'];
                          return (
                            <DataProgressBar
                              key={data.id}
                              label={data.dataKey}
                              value={parseInt(data.dataValue)}
                              bgColor={colors[index % colors.length]}
                            />
                          );
                        })}
                    </div>
                    
                    <h4 className="font-medium text-lg mb-2">Angka Melek Huruf</h4>
                    <div className="bg-neutral-light p-4 rounded-lg mb-6">
                      {filterVillageDataByCategory('pendidikan')
                        .filter(data => ['Angka Melek Huruf Total', 'Angka Melek Huruf Laki-laki', 'Angka Melek Huruf Perempuan'].includes(data.dataKey))
                        .map((data, index) => (
                          <div key={data.id} className="flex justify-between mb-2">
                            <span className="font-medium">{data.dataKey.replace('Angka Melek Huruf ', '')}:</span>
                            <span>{data.dataValue}%</span>
                          </div>
                        ))}
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Fasilitas Pendidikan</h3>
                    <div className="space-y-4">
                      <InfoItem
                        icon={<School size={20} />}
                        title="Sekolah Dasar"
                        value={filterVillageDataByCategory('pendidikan').find(data => data.dataKey === 'Sekolah Dasar')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<Building size={20} />}
                        title="Sekolah Menengah Pertama"
                        value={filterVillageDataByCategory('pendidikan').find(data => data.dataKey === 'Sekolah Menengah Pertama')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<BookOpen size={20} />}
                        title="Perpustakaan Desa"
                        value={filterVillageDataByCategory('pendidikan').find(data => data.dataKey === 'Perpustakaan Desa')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<Laptop size={20} />}
                        title="Pusat Komputer Desa"
                        value={filterVillageDataByCategory('pendidikan').find(data => data.dataKey === 'Pusat Komputer Desa')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                    </div>
                  </div>
                </div>
              </TabContent>
              
              {/* Economy Tab */}
              <TabContent value="ekonomi" activeTab={activeTab}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Mata Pencaharian</h3>
                    <div className="space-y-3 mb-6">
                      {filterVillageDataByCategory('ekonomi')
                        .filter(data => ['Nelayan', 'Petani', 'Pengrajin', 'Jasa/Perdagangan', 'PNS/Pegawai', 'Lainnya'].includes(data.dataKey))
                        .map((data, index) => {
                          const colors = ['bg-blue-500', 'bg-green-500', 'bg-yellow-500', 'bg-orange-500', 'bg-red-500', 'bg-purple-500'];
                          return (
                            <DataProgressBar
                              key={data.id}
                              label={data.dataKey}
                              value={parseInt(data.dataValue)}
                              bgColor={colors[index % colors.length]}
                            />
                          );
                        })}
                    </div>
                    
                    <h4 className="font-medium text-lg mb-2">Pendapatan Rata-rata</h4>
                    <div className="bg-neutral-light p-4 rounded-lg">
                      <div className="flex justify-between mb-2">
                        <span className="font-medium">Pendapatan per Kapita:</span>
                        <span>{filterVillageDataByCategory('ekonomi').find(data => data.dataKey === 'Pendapatan per Kapita')?.dataValue}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Potensi Ekonomi Desa</h3>
                    
                    <div className="space-y-4">
                      <InfoItem
                        icon={<Fish size={20} />}
                        title="Perikanan"
                        value={filterVillageDataByCategory('ekonomi').find(data => data.dataKey === 'Perikanan')?.dataValue || ''}
                        iconBgColor="bg-blue-500"
                      />
                      
                      <InfoItem
                        icon={<Leaf size={20} />}
                        title="Pertanian"
                        value={filterVillageDataByCategory('ekonomi').find(data => data.dataKey === 'Pertanian')?.dataValue || ''}
                        iconBgColor="bg-green-500"
                      />
                      
                      <InfoItem
                        icon={<div className="flex justify-center">🤲</div>}
                        title="Kerajinan Tradisional"
                        value={filterVillageDataByCategory('ekonomi').find(data => data.dataKey === 'Kerajinan Tradisional')?.dataValue || ''}
                        iconBgColor="bg-yellow-500"
                      />
                      
                      <InfoItem
                        icon={<Umbrella size={20} />}
                        title="Pariwisata"
                        value={filterVillageDataByCategory('ekonomi').find(data => data.dataKey === 'Pariwisata')?.dataValue || ''}
                        iconBgColor="bg-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </TabContent>
              
              {/* Infrastructure Tab */}
              <TabContent value="infrastruktur" activeTab={activeTab}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Fasilitas Umum</h3>
                    
                    <div className="space-y-4 mb-6">
                      <InfoItem
                        icon={<Building size={20} />}
                        title="Kantor Desa"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Kantor Desa')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<Hospital size={20} />}
                        title="Pusat Kesehatan"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Pusat Kesehatan')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<Church size={20} />}
                        title="Tempat Ibadah"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Tempat Ibadah')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                      
                      <InfoItem
                        icon={<Volleyball size={20} />}
                        title="Fasilitas Olahraga"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Fasilitas Olahraga')?.dataValue || ''}
                        iconBgColor="bg-primary"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="font-heading font-semibold text-xl mb-4 text-primary-dark">Akses dan Utilitas</h3>
                    
                    <div className="space-y-3 mb-6">
                      {filterVillageDataByCategory('infrastruktur')
                        .filter(data => ['Akses Air Bersih', 'Akses Listrik', 'Sanitasi Layak', 'Jaringan Telepon', 'Akses Internet'].includes(data.dataKey))
                        .map((data, index) => {
                          const colors = ['bg-blue-500', 'bg-yellow-500', 'bg-green-500', 'bg-red-500', 'bg-purple-500'];
                          return (
                            <DataProgressBar
                              key={data.id}
                              label={data.dataKey}
                              value={parseInt(data.dataValue)}
                              bgColor={colors[index % colors.length]}
                            />
                          );
                        })}
                    </div>
                    
                    <h4 className="font-medium text-lg mb-2">Transportasi</h4>
                    <div className="space-y-4">
                      <InfoItem
                        icon={<Ship size={20} />}
                        title="Transportasi Laut"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Transportasi Laut')?.dataValue || ''}
                        iconBgColor="bg-secondary"
                      />
                      
                      <InfoItem
                        icon={<TrafficCone size={20} />}
                        title="Jalan Desa"
                        value={filterVillageDataByCategory('infrastruktur').find(data => data.dataKey === 'Jalan Desa')?.dataValue || ''}
                        iconBgColor="bg-secondary"
                      />
                    </div>
                  </div>
                </div>
              </TabContent>
            </DataTabs>
          </div>
          
          <div className="text-center">
            <Button 
              className="inline-block bg-primary hover:bg-primary-light text-white font-medium py-3 px-8 rounded-lg transition-colors duration-300"
            >
              Unduh Data Lengkap (PDF)
            </Button>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 px-4 bg-primary hero-pattern">
        <div className="container mx-auto text-center">
          <h2 className="font-heading font-bold text-3xl md:text-4xl text-white mb-6">Kunjungi Desa Pulau Atuka</h2>
          <p className="text-white text-lg max-w-3xl mx-auto mb-10">Nikmati keindahan alam, budaya, dan keramahan penduduk Desa Pulau Atuka. Jadikan liburan Anda pengalaman yang tak terlupakan di jantung Papua Tengah.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              asChild
              className="bg-white text-primary hover:bg-neutral-light font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg"
            >
              <a href="#wisata">Jelajahi Destinasi Wisata</a>
            </Button>
            <Button 
              asChild
              className="bg-accent hover:bg-accent-light text-white font-bold py-3 px-8 rounded-lg transition-colors duration-300 shadow-lg"
            >
              <a href="#lokasi">Lihat Lokasi</a>
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
