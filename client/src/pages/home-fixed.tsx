import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { 
  Calendar, 
  Users, 
  MapPin, 
  ArrowRight,
  Award,
  Heart,
  Globe,
  Star,
  TrendingUp,
  Shield,
  Camera,
  Music,
  Eye,
} from 'lucide-react';
import { Clock } from '../components/ui/clock';
import { Phone } from '../components/ui/phone';
import { Button } from '../components/ui/button';
import { StatCard, DataProgressBar, InfoItem } from '../components/ui/stats-card';
import { LeaderCard } from '../components/ui/leader-card';
import { TourismCard } from '../components/ui/tourism-card';
import { NewsCardFeatured, NewsCardSmall } from '../components/ui/news-card';
import { GalleryItem } from '../components/ui/gallery-item';
import { DataTabs, TabContent } from '../components/ui/data-tabs';
import { Badge } from '../components/ui/badge';
import { Leader, TourismSpot, Article, GalleryImage, VillageData } from '../../../shared/schema';

export default function Home() {
  const [activeTab, setActiveTab] = useState('demografi');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('Semua');

  // Data fetching with React Query
  const { data: leaders } = useQuery<Leader[]>({
    queryKey: ['/api/leaders'],
    queryFn: () => fetch('/api/leaders').then(res => res.json()),
  });

  const { data: tourismSpots } = useQuery<TourismSpot[]>({
    queryKey: ['/api/tourism'],
    queryFn: () => fetch('/api/tourism').then(res => res.json()),
  });

  const { data: articles } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
    queryFn: () => fetch('/api/articles').then(res => res.json()),
  });

  const { data: galleryImages } = useQuery<GalleryImage[]>({
    queryKey: ['/api/gallery'],
    queryFn: () => fetch('/api/gallery').then(res => res.json()),
  });

  const { data: villageData } = useQuery<VillageData[]>({
    queryKey: ['/api/village-data'],
    queryFn: () => fetch('/api/village-data').then(res => res.json()),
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
    <div className="min-h-screen bg-gray-50">
      {/* Enhanced Hero Section with Government Style */}
      <section id="beranda" className="relative overflow-hidden">
        <div 
          className="hero-image relative h-[90vh] bg-cover bg-center bg-fixed" 
          style={{ 
            backgroundImage: "linear-gradient(to right, rgba(14, 142, 190, 0.85), rgba(58, 201, 105, 0.75)), url('/src/assets/images/Atuka Menmik.jpg')"
          }}
        >
          {/* Professional Pattern Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>
          
          {/* Enhanced Wave Effect */}
          <div className="absolute bottom-0 left-0 right-0">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320" className="w-full">
              <path 
                fill="rgba(255,255,255,0.9)" 
                d="M0,192L48,197.3C96,203,192,213,288,229.3C384,245,480,267,576,250.7C672,235,768,181,864,181.3C960,181,1056,235,1152,234.7C1248,235,1344,181,1392,154.7L1440,128L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
              />
            </svg>
          </div>
          
          {/* Government Badges */}
          <div className="absolute top-6 left-6 flex flex-col space-y-3 z-20">
            <div className="bg-white/95 backdrop-blur-sm py-2 px-4 rounded-full shadow-xl border border-white/20">
              <div className="flex items-center space-x-2">
                <Shield className="h-5 w-5 text-red-600" />
                <span className="text-gray-800 font-bold text-sm">Pemerintah Resmi</span>
              </div>
            </div>
            <div className="bg-white/95 backdrop-blur-sm py-2 px-4 rounded-full shadow-xl border border-white/20">
              <div className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-yellow-600" />
                <span className="text-gray-800 font-bold text-sm">Desa Wisata Terdepan</span>
              </div>
            </div>
          </div>
          
          <div className="absolute inset-0 flex items-center justify-center px-4 z-10">
            <div className="text-center max-w-5xl mx-auto">
              <div className="inline-flex items-center bg-white/20 backdrop-blur-md px-6 py-3 rounded-full mb-8 border border-white/30">
                <Globe className="h-5 w-5 text-white mr-2" />
                <span className="text-white font-semibold">Portal Resmi Kampung Atuka</span>
              </div>
              
              <h1 className="font-heading font-black text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-white mb-6 leading-tight drop-shadow-2xl">
                Selamat Datang di
                <span className="block bg-gradient-to-r from-yellow-300 via-yellow-200 to-yellow-300 bg-clip-text text-transparent">
                  Kampung Atuka
                </span>
              </h1>
              
              <p className="text-xl sm:text-2xl md:text-3xl text-white/95 mb-4 font-light drop-shadow-lg max-w-4xl mx-auto leading-relaxed">
                Desa Wisata dengan Keindahan Alam Papua Tengah yang Memukau
              </p>
              
              <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-3xl mx-auto drop-shadow-md">
                Menyaksikan harmoni tradisi leluhur dengan kemajuan modern di jantung Mimika, Papua Tengah
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                <Button 
                  asChild
                  className="bg-gradient-to-r from-red-500 to-red-600 hover:from-red-600 hover:to-red-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 text-lg"
                >
                  <a href="#profil" className="flex items-center justify-center">
                    <Heart className="mr-2 h-5 w-5" />
                    Jelajahi Desa
                  </a>
                </Button>
                
                <Button 
                  asChild
                  className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 text-lg"
                >
                  <a href="#data" className="flex items-center justify-center">
                    <TrendingUp className="mr-2 h-5 w-5" />
                    Data Desa
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        {/* Premium Statistics Cards */}
        <div className="relative -mt-24 px-4 z-20">
          <div className="container mx-auto max-w-7xl">
            <div className="bg-white/98 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                
                {/* Stat Card 1 - Population */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-primary/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-2xl mb-4 shadow-lg">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">1,250+</div>
                    <div className="text-gray-600 font-medium">Total Penduduk</div>
                    <div className="text-sm text-gray-500 mt-1">Jiwa</div>
                  </div>
                </div>

                {/* Stat Card 2 - Tourism */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-2xl mb-4 shadow-lg">
                      <MapPin className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">12</div>
                    <div className="text-gray-600 font-medium">Destinasi Wisata</div>
                    <div className="text-sm text-gray-500 mt-1">Lokasi</div>
                  </div>
                </div>

                {/* Stat Card 3 - Culture */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-2xl mb-4 shadow-lg">
                      <Calendar className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-orange-600 mb-2">7</div>
                    <div className="text-gray-600 font-medium">Festival Budaya</div>
                    <div className="text-sm text-gray-500 mt-1">Tahunan</div>
                  </div>
                </div>

                {/* Stat Card 4 - Area */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-4 rounded-2xl mb-4 shadow-lg">
                      <Globe className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-purple-600 mb-2">27.8</div>
                    <div className="text-gray-600 font-medium">Luas Wilayah</div>
                    <div className="text-sm text-gray-500 mt-1">km²</div>
                  </div>
                </div>
              </div>
              
              {/* Achievement Banner */}
              <div className="mt-8 bg-gradient-to-r from-blue-50 via-green-50 to-orange-50 rounded-2xl p-6 text-center">
                <div className="flex items-center justify-center mb-3">
                  <Star className="h-6 w-6 text-yellow-500 mr-2" />
                  <span className="text-lg font-bold text-gray-800">Prestasi Desa</span>
                  <Star className="h-6 w-6 text-yellow-500 ml-2" />
                </div>
                <p className="text-gray-700 font-medium">Desa Wisata Terbaik Papua Tengah 2023 • Desa Bersih dan Sehat • Desa Sadar Hukum</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Enhanced Profile Section */}
      <section id="profil" className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 px-6 py-2 rounded-full mb-6">
              <Shield className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-blue-600 font-semibold">Profil Resmi</span>
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl lg:text-5xl text-gray-800 mb-6">Profil Kampung Atuka</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">Mengenal lebih dekat kehidupan, budaya, dan sejarah masyarakat Kampung Atuka di Mimika, Papua Tengah yang memadukan tradisi leluhur dengan kemajuan modern.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-start">
            <div className="space-y-8">
              {/* Enhanced Content Cards */}
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-red-500 to-red-600 p-6">
                  <h3 className="font-heading font-bold text-2xl text-white flex items-center">
                    <Heart className="mr-3 h-6 w-6" />
                    Sejarah Desa
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>Kampung Atuka memiliki sejarah yang kaya dan panjang, berawal dari komunitas nelayan kecil pada abad ke-18. Desa ini didirikan oleh suku asli Papua yang mencari tempat bermukim yang subur dengan akses ke laut.</p>
                    <p>Selama bertahun-tahun, desa ini telah mempertahankan tradisi dan budaya mereka, sambil beradaptasi dengan perubahan modern. Masyarakat desa terus melestarikan kearifan lokal yang telah diturunkan dari generasi ke generasi.</p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
                  <h3 className="font-heading font-bold text-2xl text-white flex items-center">
                    <Music className="mr-3 h-6 w-6" />
                    Budaya
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>Masyarakat Kampung Atuka memiliki tradisi yang kaya, dengan berbagai festival dan upacara adat yang masih dipertahankan hingga saat ini. Seni ukir kayu dan kerajinan tangan tradisional menjadi ciri khas komunitas ini.</p>
                    <p>Bahasa lokal Papua masih aktif digunakan dalam kehidupan sehari-hari, berdampingan dengan Bahasa Indonesia sebagai bahasa nasional.</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-green-500 to-green-600 p-6">
                  <h3 className="font-heading font-bold text-2xl text-white flex items-center">
                    <Star className="mr-3 h-6 w-6" />
                    Tradisi
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>Tradisi suku Kamoro masih sangat kental di kehidupan sehari-hari. Festival tahunan seperti upacara adat masih rutin diadakan dengan partisipasi seluruh warga desa.</p>
                    <p>Kerajinan tradisional seperti anyaman dan ukiran kayu menjadi identitas budaya yang terus dilestarikan dan dikembangkan sebagai potensi ekonomi masyarakat.</p>
                  </div>
                </div>
              </div>
            </div>
            
            {/* Enhanced Gallery Grid */}
            <div>
              <div className="bg-white rounded-2xl shadow-xl p-6 mb-6">
                <h3 className="font-heading font-bold text-xl text-gray-800 mb-4 flex items-center">
                  <Camera className="mr-2 h-5 w-5 text-blue-600" />
                  Galeri Foto Desa
                </h3>
                <div className="grid grid-cols-2 gap-4">
                  <GalleryItem 
                    imageUrl="/src/assets/images/Gapura.jpg" 
                    title="Selamat Datang di Kampung Atuka"
                  />
                  <GalleryItem 
                    imageUrl="/src/assets/images/UkiranKamoro.jpg" 
                    title="Ukiran Suku Kamoro"
                  />
                  <GalleryItem 
                    imageUrl="/src/assets/images/Gereja.jpg" 
                    title="Gereja Katholik"
                  />
                  <GalleryItem 
                    imageUrl="/src/assets/images/RumahWarga.jpg" 
                    title="Rumah Warga"
                  />
                </div>
              </div>
            </div>
          </div>
          
          {/* Enhanced Village Leaders */}
          <div className="mt-16">
            <div className="text-center mb-12">
              <div className="inline-flex items-center bg-blue-100 px-6 py-2 rounded-full mb-6">
                <Award className="h-5 w-5 text-blue-600 mr-2" />
                <span className="text-blue-600 font-semibold">Kepemimpinan</span>
              </div>
              <h2 className="font-heading font-bold text-2xl md:text-3xl lg:text-4xl text-gray-800 mb-6">Pemimpin di Kampung Atuka</h2>
              <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mx-auto mb-6"></div>
              <p className="max-w-2xl mx-auto text-gray-700">Kepemimpinan yang berpengalaman dan berdedikasi untuk kemajuan masyarakat</p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {leaders?.map((leader: Leader, index: number) => (
                <div key={leader.id}>
                  <LeaderCard
                    name={leader.name}
                    position={leader.position}
                    description={leader.description}
                    imageUrl={leader.imageUrl}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section id="lokasi" className="py-12 sm:py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Lokasi Desa</h2>
            <div className="w-16 sm:w-20 h-1 bg-blue-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Kampung Atuka terletak di Distrik Mimika Tengah, Kab. Mimika, Prov. Papua Tengah dengan keindahan alam yang menakjubkan.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="aspect-w-16 aspect-h-9 relative">
                  <img 
                    src="/src/assets/images/maps_atuka.png" 
                    alt="Peta Kampung Atuka" 
                    className="w-full h-64 sm:h-80 object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="font-heading font-bold text-lg sm:text-xl mb-2">Peta Lokasi</h3>
                  <p className="text-gray-600 text-sm sm:text-base">Kampung Atuka berada di lokasi strategis yang mudah dijangkau dari berbagai arah.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-4 sm:space-y-6">
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
                <h4 className="font-bold text-base sm:text-lg mb-3 text-gray-800">Informasi Lokasi</h4>
                <div className="space-y-2 sm:space-y-3 text-sm sm:text-base">
                  <p><span className="font-semibold">Distrik:</span> Mimika Tengah</p>
                  <p><span className="font-semibold">Kabupaten:</span> Mimika</p>
                  <p><span className="font-semibold">Provinsi:</span> Papua Tengah</p>
                  <p><span className="font-semibold">Kode Pos:</span> 99962</p>
                </div>
              </div>
              
              <div className="bg-white p-4 sm:p-6 rounded-xl shadow-lg">
                <h4 className="font-bold text-base sm:text-lg mb-3 text-gray-800">Akses Transportasi</h4>
                <div className="space-y-2 text-sm sm:text-base text-gray-600">
                  <p>• Bandara Mopah Merauke (2 jam)</p>
                  <p>• Pelabuhan Timika (45 menit)</p>
                  <p>• Jalan darat dari Timika</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Tourism Section */}
      <section id="wisata" className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Destinasi Wisata</h2>
            <div className="w-16 sm:w-20 h-1 bg-green-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Jelajahi keindahan alam dan kekayaan budaya Kampung Atuka yang memukau.</p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {Array.isArray(tourismSpots) && 
              tourismSpots.slice(0, 6).map((spot: TourismSpot, index: number) => (
                <div key={spot.id}>
                  <TourismCard
                    id={spot.id}
                    name={spot.name}
                    description={spot.description}
                    imageUrl={spot.imageUrl}
                    location={spot.location}
                    isPopular={spot.isPopular ?? false}
                  />
                </div>
              ))}
          </div>
          
          <div className="text-center mt-8 sm:mt-12">
            <Button asChild className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-2 sm:py-3">
              <a href="/tourism">
                Lihat Semua Wisata <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="berita" className="py-12 sm:py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Berita Terkini</h2>
            <div className="w-16 sm:w-20 h-1 bg-orange-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Ikuti perkembangan terbaru dan berita penting dari Kampung Atuka.</p>
          </div>
          
          {Array.isArray(articles) && articles.length > 0 && (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
              <div className="lg:col-span-2">
                <NewsCardFeatured
                  id={articles[0].id}
                  title={articles[0].title}
                  summary={articles[0].summary}
                  imageUrl={articles[0].imageUrl}
                  publishedAt={articles[0].publishedAt}
                  category={articles[0].category}
                />
              </div>
              
              <div className="space-y-4 sm:space-y-6">
                {articles.slice(1, 4).map((article: Article) => (
                  <NewsCardSmall
                    key={article.id}
                    id={article.id}
                    title={article.title}
                    summary={article.summary}
                    imageUrl={article.imageUrl}
                    publishedAt={article.publishedAt}
                    category={article.category}
                  />
                ))}
              </div>
            </div>
          )}
          
          <div className="text-center mt-8 sm:mt-12">
            <Button asChild className="bg-orange-600 hover:bg-orange-700 text-white px-6 sm:px-8 py-2 sm:py-3">
              <a href="/news">
                Lihat Semua Berita <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="galeri" className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Galeri Foto</h2>
            <div className="w-16 sm:w-20 h-1 bg-purple-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Koleksi foto-foto terbaik yang menampilkan keindahan dan kehidupan di Kampung Atuka.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
            {['Semua', 'Alam', 'Budaya', 'Kegiatan', 'Infrastruktur'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveGalleryCategory(category)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  activeGalleryCategory === category
                    ? 'bg-purple-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {filteredGalleryImages().slice(0, 8).map((image: GalleryImage) => (
              <GalleryItem
                key={image.id}
                imageUrl={image.imageUrl}
                title={image.title}
              />
            ))}
          </div>
          
          <div className="text-center mt-8 sm:mt-12">
            <Button asChild className="bg-purple-600 hover:bg-purple-700 text-white px-6 sm:px-8 py-2 sm:py-3">
              <a href="/gallery">
                Lihat Semua Foto <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Hubungi Kami</h2>
            <div className="w-16 sm:w-20 h-1 bg-blue-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Kami siap membantu Anda dengan informasi lebih lanjut tentang Kampung Atuka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Alamat</h3>
              <p className="text-gray-600 text-sm">Kampung Atuka, Distrik Mimika Tengah, Kabupaten Mimika, Papua Tengah</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Telepon</h3>
              <p className="text-gray-600 text-sm">+62 901 xxxx xxxx</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="h-6 w-6 text-orange-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Jam Layanan</h3>
              <p className="text-gray-600 text-sm">Senin - Jumat<br />08:00 - 16:00 WIT</p>
            </div>
            
            <div className="bg-white p-6 rounded-xl shadow-lg text-center">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Eye className="h-6 w-6 text-purple-600" />
              </div>
              <h3 className="font-bold text-lg mb-2">Kunjungan</h3>
              <p className="text-gray-600 text-sm">Reservasi diperlukan untuk kunjungan wisata</p>
            </div>
          </div>
        </div>
      </section>

      {/* Data Section */}
      <section id="data" className="py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-800 mb-6">Data Kampung Atuka</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg text-gray-700">Informasi lengkap mengenai demografis, pendidikan, ekonomi, dan infrastruktur Kampung Atuka.</p>
          </div>
          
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
            <TabContent value={activeTab} activeTab={activeTab}>
              {filterVillageDataByCategory(activeTab).map((item: VillageData) => (
                <div key={item.id} className="mb-4 p-4 bg-gray-50 rounded-lg">
                  <h4 className="font-semibold text-gray-800">{item.sub_category}</h4>
                  <p className="text-gray-600">{item.dataKey}: {item.dataValue}</p>
                </div>
              ))}
            </TabContent>
          </DataTabs>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-blue-600">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6">
            Jelajahi Keindahan Kampung Atuka
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Rasakan pengalaman tak terlupakan di desa wisata yang memadukan tradisi dan modernitas
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <a href="/tourism">Mulai Petualangan</a>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <a href="#data">Lihat Data Lengkap</a>
            </Button>
          </div>
        </div>
      </section>

      {/* Partnership Section */}
      <section className="py-12 sm:py-16 px-4 bg-white border-t border-gray-100">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-xl sm:text-2xl md:text-3xl text-gray-800 mb-4">
              Didukung Oleh
            </h2>
            <div className="w-16 h-1 bg-gray-400 mx-auto mb-6"></div>
          </div>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12">
            <div className="flex items-center space-x-4">
              <img 
                src="/plts.jpg" 
                alt="PT Freeport Indonesia" 
                className="h-12 sm:h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
              <div className="text-center sm:text-left">
                <h3 className="font-bold text-base sm:text-lg text-gray-800">PT Freeport Indonesia</h3>
                <p className="text-sm text-gray-600">Mitra Pembangunan</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8 sm:mt-12 max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg px-4">
              Pengembangan Kampung Atuka terwujud berkat dukungan penuh dari PT Freeport Indonesia. 
              Kami sangat berterima kasih atas komitmen berkelanjutan dalam memajukan kesejahteraan 
              dan pembangunan infrastruktur masyarakat Kampung Atuka.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
