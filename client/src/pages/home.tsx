import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'wouter';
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
  ChevronRight,
  BookOpen,
  TreePine,
  GraduationCap,
  Building,
  User,
  Utensils,
  Home as HomeIcon,
  Info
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
import { Leader, TourismSpot, Article, GalleryImage, VillageData, RTDemographics } from '../../../shared/schema';

export default function Home() {
  const [activeTab, setActiveTab] = useState('demografi');
  const [activeGalleryCategory, setActiveGalleryCategory] = useState('Semua');

  // Data fetching with React Query
  const { data: leaders } = useQuery<Leader[]>({
    queryKey: ['/api/leaders'],
    queryFn: () => fetch('/api/leaders').then(res => res.json()),
  });

  const { data: tourismSpots } = useQuery<TourismSpot[]>({
    queryKey: ['/api/tourism-spots'],
    queryFn: () => fetch('/api/tourism-spots').then(res => res.json()),
  });

  const { data: articles } = useQuery<Article[]>({
    queryKey: ['/api/articles'],
    queryFn: () => fetch('/api/articles').then(res => res.json()),
  });

  const { data: galleryImages } = useQuery<GalleryImage[]>({
    queryKey: ['/api/gallery'],
    queryFn: () => fetch('/api/gallery').then(res => res.json()),
  });

  // Fetch village data from database
  const { data: villageData } = useQuery<VillageData[]>({
    queryKey: ['/api/village-data'],
    queryFn: () => fetch('/api/village-data').then(res => res.json()),
  });

  // Fetch RT demographics data
  const { data: rtData } = useQuery<RTDemographics[]>({
    queryKey: ['/api/rt-demographics'],
    queryFn: () => fetch('/api/rt-demographics').then(res => res.json()),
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
            backgroundImage: "linear-gradient(to right, rgba(14, 142, 190, 0.4), rgba(58, 201, 105, 0.3)), url('/src/assets/images/Atuka Menmik.jpg')"
          }}
        >
          {/* Professional Pattern Overlay */}
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/10 to-black/20"></div>
          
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
                Surga Tersembunyi di Jantung Papua Tengah yang Memukau
              </p>
              
              <p className="text-lg sm:text-xl text-white/90 mb-10 max-w-3xl mx-auto drop-shadow-md">
                Menemukan keajaiban alam dan tradisi leluhur di pedalaman Mimika yang masih terjaga keasliannya
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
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
                  className="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-4 px-8 rounded-full transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-2 text-lg"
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
        <div className="relative -mt-16 px-4 z-20">
          <div className="container mx-auto max-w-7xl">
            <div className="bg-white/98 backdrop-blur-xl rounded-3xl shadow-2xl border border-gray-100 p-8">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                
                {/* Stat Card 1 - Population */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-2xl mb-4 shadow-lg flex items-center justify-center">
                      <Users className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">1416</div>
                    <div className="text-gray-600 font-medium">Total Penduduk</div>
                    <div className="text-sm text-gray-500 mt-1">Jiwa</div>
                  </div>
                </div>

                {/* Stat Card 2 - Tourism */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-green-500 to-green-600 p-4 rounded-2xl mb-4 shadow-lg flex items-center justify-center">
                      <MapPin className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-green-600 mb-2">5+</div>
                    <div className="text-gray-600 font-medium">Potensi Wisata</div>
                    <div className="text-sm text-gray-500 mt-1">Lokasi</div>
                  </div>
                </div>

                {/* Stat Card 3 - Culture */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-orange-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-4 rounded-2xl mb-4 shadow-lg flex items-center justify-center">
                      <Calendar className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-orange-600 mb-2">7</div>
                    <div className="text-gray-600 font-medium">Festival Budaya</div>
                    <div className="text-sm text-gray-500 mt-1">Tahunan</div>
                  </div>
                </div>

                {/* Stat Card 4 - Area */}
                <div className="flex flex-col items-center text-center py-6 group relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-4 rounded-2xl mb-4 shadow-lg flex items-center justify-center">
                      <Globe className="h-10 w-10 text-white" />
                    </div>
                    <div className="text-3xl font-bold text-blue-600 mb-2">27.8</div>
                    <div className="text-gray-600 font-medium">Luas Wilayah</div>
                    <div className="text-sm text-gray-500 mt-1">km²</div>
                  </div>
                </div>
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
            <p className="max-w-3xl mx-auto text-lg text-gray-700 leading-relaxed">Mengenal lebih dekat kehidupan, budaya, dan sejarah masyarakat Kampung Atuka yang tersembunyi di pedalaman Mimika, Papua Tengah - sebuah permata yang memadukan kearifan tradisional dengan kehidupan modern.</p>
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
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 italic flex items-center">
                      <Shield className="h-4 w-4 mr-2" />
                      Sumber: Wawancara dengan Tetua Adat Kampung Atuka & Arsip Desa 2023
                    </p>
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
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 italic flex items-center">
                      <Music className="h-4 w-4 mr-2" />
                      Sumber: Dokumentasi Budaya Suku Kamoro oleh Lembaga Kebudayaan Papua 2024
                    </p>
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
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 italic flex items-center">
                      <Star className="h-4 w-4 mr-2" />
                      Sumber: Penelitian Tradisi Kamoro oleh Universitas Cenderawasih & Antropolog Papua 2023
                    </p>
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
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-2">Lokasi Desa</h2>
            <div className="w-16 sm:w-20 h-1 bg-blue-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Kampung Atuka terletak di pedalaman Distrik Mimika Tengah, Kab. Mimika, Prov. Papua Tengah - sebuah surga tersembunyi dengan keindahan alam yang masih asri dan terjaga.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="lg:col-span-2">
              <div className="bg-white rounded-xl shadow-lg overflow-hidden">
                <div className="relative h-64 sm:h-80 overflow-hidden bg-gray-100">
                  <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120937.33439989084!2d136.52071329464312!3d-4.7661605935642015!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x6824719cb2f4b2af%3A0x41b201c6605f5a86!2sAtuka%2C%20Mimika%20Tengah%2C%20Mimika%20Regency%2C%20Papua!5e1!3m2!1sen!2sid!4v1753709230506!5m2!1sen!2sid" 
                    width="100%" 
                    height="100%" 
                    style={{border: 0}}
                    allowFullScreen={true}
                    loading="lazy" 
                    referrerPolicy="no-referrer-when-downgrade"
                    className="absolute inset-0 w-full h-full"
                  />
                  <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-2 rounded-full text-xs font-medium text-gray-700 shadow-md pointer-events-none">
                    �️ Google Maps Interaktif
                  </div>
                </div>
                <div className="p-4 sm:p-6">
                  <h3 className="font-heading font-bold text-lg sm:text-xl mb-2">Peta Lokasi Google Maps</h3>
                  <p className="text-gray-600 text-sm sm:text-base">Kampung Atuka berada di lokasi strategis yang mudah dijangkau dari berbagai arah. Gunakan Google Maps untuk navigasi dan zoom interaktif.</p>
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
                  <p>• Dari Pelabuhan Pomako ditempuh menggunakan perahu selama 2 jam</p>
                </div>
              </div>
            </div>
          </div>
        </div>s
      </section>

      {/* Tourism Section */}
      <section id="wisata" className="py-12 sm:py-16 px-4">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-2">Potensi Wisata</h2>
            <div className="w-16 sm:w-20 h-1 bg-green-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Jelajahi kekayaan potensi wisata alam pedalaman dan budaya Kampung Atuka yang masih terjaga keasliannya.</p>
          </div>
          
          {Array.isArray(tourismSpots) && tourismSpots.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {tourismSpots.slice(0, 3).map((spot: TourismSpot) => (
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
          ) : (
            <div className="text-center py-12">
              <div className="text-gray-500 mb-4">
                <Globe className="h-16 w-16 mx-auto mb-4 opacity-50" />
                <p className="text-lg">Belum ada data wisata tersedia</p>
                <p className="text-sm">Data wisata sedang dalam proses pemuatan dari database</p>
              </div>
            </div>
          )}
          
          <div className="text-center mt-8 sm:mt-12">
            <Button asChild className="bg-green-600 hover:bg-green-700 text-white px-6 sm:px-8 py-2 sm:py-3">
              <a href="/wisata">
                Lihat Semua Potensi Wisata <ArrowRight className="ml-2 h-4 w-4" />
              </a>
            </Button>
          </div>
        </div>
      </section>

      {/* Learn Kamoro Language Section */}
      <section id="belajar-bahasa" className="py-12 sm:py-16 px-4 bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <div className="inline-flex items-center bg-purple-100 px-6 py-2 rounded-full mb-6">
              <Music className="h-5 w-5 text-purple-600 mr-2" />
              <span className="text-purple-600 font-semibold">Bahasa Tradisional</span>
            </div>
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-4">Belajar Bahasa Kamoro</h2>
            <div className="w-16 sm:w-20 h-1 bg-purple-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Pelajari bahasa asli suku Kamoro yang kaya akan makna dan filosofi hidup masyarakat Papua Tengah.</p>
          </div>
          
          <div className="grid grid-cols-1 gap-8 sm:gap-12">
            {/* Language Learning Cards */}
            <div className="space-y-6">
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6">
                  <h3 className="font-heading font-bold text-xl text-white flex items-center">
                    <Globe className="mr-3 h-6 w-6" />
                    Kata-kata Dasar
                  </h3>
                </div>
                <div className="p-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x lg:divide-gray-300">
                    <div className="bg-gradient-to-br from-indigo-50 to-indigo-100 p-6 rounded-xl shadow-sm border border-indigo-200 lg:pr-8">
                      <h4 className="font-bold text-indigo-900 mb-4 text-xl text-center border-b border-indigo-300 pb-2">Keluarga</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Ayah:</span>
                          <span className="text-indigo-800 font-medium">Bai/Nikia</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Ibu:</span>
                          <span className="text-indigo-800 font-medium">Inai</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Kakek:</span>
                          <span className="text-indigo-800 font-medium">Tete</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Nenek:</span>
                          <span className="text-indigo-800 font-medium">Kaokatoa/atao</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Suami:</span>
                          <span className="text-indigo-800 font-medium">Amiyao</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Istri:</span>
                          <span className="text-indigo-800 font-medium">Kaokapoka</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-pink-50 to-pink-100 p-6 rounded-xl shadow-sm border border-pink-200 lg:px-8">
                      <h4 className="font-bold text-pink-900 mb-4 text-xl text-center border-b border-pink-300 pb-2">Alam & Lingkungan</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Air:</span>
                          <span className="text-pink-800 font-medium">Bu</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Air naik:</span>
                          <span className="text-pink-800 font-medium">Bupatea</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Laut:</span>
                          <span className="text-pink-800 font-medium">Tiri</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Hutan:</span>
                          <span className="text-pink-800 font-medium">Ikawa</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Pantai:</span>
                          <span className="text-pink-800 font-medium">Eani</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Daun:</span>
                          <span className="text-pink-800 font-medium">Ee</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Rumah:</span>
                          <span className="text-pink-800 font-medium">Kame</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Gereja:</span>
                          <span className="text-pink-800 font-medium">Kamepatea</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-green-50 to-green-100 p-6 rounded-xl shadow-sm border border-green-200 lg:px-8">
                      <h4 className="font-bold text-green-900 mb-4 text-xl text-center border-b border-green-300 pb-2">Kata Tanya</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Apa:</span>
                          <span className="text-green-800 font-medium">Etae/Etama</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Siapa:</span>
                          <span className="text-green-800 font-medium">Orowekarema</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Dimana:</span>
                          <span className="text-green-800 font-medium">Okarema</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Ya:</span>
                          <span className="text-green-800 font-medium">Yok</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-yellow-50 to-yellow-100 p-6 rounded-xl shadow-sm border border-yellow-200 lg:pl-8">
                      <h4 className="font-bold text-yellow-900 mb-4 text-xl text-center border-b border-yellow-300 pb-2">Hewan</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Ikan:</span>
                          <span className="text-yellow-800 font-medium">Eraka</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Kepiting/Karaka:</span>
                          <span className="text-yellow-800 font-medium">Pea</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Ulat Sagu:</span>
                          <span className="text-yellow-800 font-medium">Koo</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Burung:</span>
                          <span className="text-yellow-800 font-medium">Paturu</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Siput Darat:</span>
                          <span className="text-yellow-800 font-medium">Yaoo</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Biawak:</span>
                          <span className="text-yellow-800 font-medium">Inamoko</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 divide-x-0 lg:divide-x lg:divide-gray-300 mt-8">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 p-6 rounded-xl shadow-sm border border-blue-200 lg:pr-8">
                      <h4 className="font-bold text-blue-900 mb-4 text-xl text-center border-b border-blue-300 pb-2">Kata Penting</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Tangan:</span>
                          <span className="text-blue-800 font-medium">Bare</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Noken:</span>
                          <span className="text-blue-800 font-medium">Etaee</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Tifa:</span>
                          <span className="text-blue-800 font-medium">Eme</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Pohon Waru:</span>
                          <span className="text-blue-800 font-medium">Iwae</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Hidup:</span>
                          <span className="text-blue-800 font-medium">Kamoro</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-red-50 to-red-100 p-6 rounded-xl shadow-sm border border-red-200 lg:px-8">
                      <h4 className="font-bold text-red-900 mb-4 text-xl text-center border-b border-red-300 pb-2">Angka 1-5</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">1:</span>
                          <span className="text-red-800 font-medium">Enakoa</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">2:</span>
                          <span className="text-red-800 font-medium">Yamane</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">3:</span>
                          <span className="text-red-800 font-medium">Tigiji</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">4:</span>
                          <span className="text-red-800 font-medium">Empatiji</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">5:</span>
                          <span className="text-red-800 font-medium">Limiji</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-orange-50 to-orange-100 p-6 rounded-xl shadow-sm border border-orange-200 lg:px-8">
                      <h4 className="font-bold text-orange-900 mb-4 text-xl text-center border-b border-orange-300 pb-2">Angka 6-10</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">6:</span>
                          <span className="text-orange-800 font-medium">Enamiji</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">7:</span>
                          <span className="text-orange-800 font-medium">Tujuji</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">8:</span>
                          <span className="text-orange-800 font-medium">Delapaniji</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">9:</span>
                          <span className="text-orange-800 font-medium">Sembilaniji </span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">10:</span>
                          <span className="text-orange-800 font-medium">Sepuluhji</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="bg-gradient-to-br from-teal-50 to-teal-100 p-6 rounded-xl shadow-sm border border-teal-200 lg:pl-8">
                      <h4 className="font-bold text-teal-900 mb-4 text-xl text-center border-b border-teal-300 pb-2">Sapaan</h4>
                      <div className="space-y-3">
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Selamat pagi:</span>
                          <span className="text-teal-800 font-medium">Maporo</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Terima kasih:</span>
                          <span className="text-teal-800 font-medium">Tabe</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Sampai jumpa:</span>
                          <span className="text-teal-800 font-medium">Amo nao</span>
                        </div>
                        <div className="flex justify-between items-center">
                          <span className="font-semibold text-gray-700 min-w-[120px]">Halo:</span>
                          <span className="text-teal-800 font-medium">Wae</span>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="mt-6 pt-4 border-t border-gray-200">
                    <p className="text-sm text-gray-500 italic flex items-center">
                      <Music className="h-4 w-4 mr-2" />
                      Sumber: Kamus Bahasa Kamoro Akuare Ndaata oleh Pemerintah Kabupaten Mimika Dinas Dasar dan Kebudayaan Tahun 2016
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-r from-indigo-500 to-indigo-600 p-6">
                  <h3 className="font-heading font-bold text-xl text-white flex items-center">
                    <Heart className="mr-3 h-6 w-6" />
                    Filosofi Bahasa
                  </h3>
                </div>
                <div className="p-6">
                  <div className="space-y-4 text-gray-700 leading-relaxed">
                    <p>Bahasa Kamoro tidak hanya alat komunikasi, tetapi juga cerminan mendalam dari hubungan spiritual masyarakat dengan alam sekitar.</p>
                    <p>Setiap kata dalam bahasa Kamoro memiliki makna yang terhubung dengan filosofi hidup, tradisi leluhur, dan kearifan lokal yang telah diturunkan secara turun-temurun.</p>
                  </div>
                  
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* News Section */}
      <section id="berita" className="py-12 sm:py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-2">Berita Terkini</h2>
            <div className="w-16 sm:w-20 h-1 bg-orange-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Ikuti perkembangan terbaru dan berita penting dari surga tersembunyi Kampung Atuka.</p>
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
              <a href="/berita">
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
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-2">Galeri Foto</h2>
            <div className="w-16 sm:w-20 h-1 bg-blue-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Koleksi foto-foto terbaik yang menampilkan pesona tersembunyi dan kehidupan autentik di Kampung Atuka.</p>
          </div>
          
          <div className="flex flex-wrap justify-center gap-2 sm:gap-4 mb-6 sm:mb-8">
            {['Semua', 'Alam', 'Budaya', 'Masyarakat', 'Pendidikan', 'Fasilitas'].map((category) => (
              <button
                key={category}
                onClick={() => setActiveGalleryCategory(category)}
                className={`px-3 sm:px-4 py-2 rounded-full text-xs sm:text-sm font-medium transition-colors ${
                  activeGalleryCategory === category
                    ? 'bg-blue-600 text-white'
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
            <Button asChild className="bg-blue-600 hover:bg-blue-700 text-white px-6 sm:px-8 py-2 sm:py-3">
              <a href="/galeri">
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
            <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-gray-800 mb-2">Hubungi Kami</h2>
            <div className="w-16 sm:w-20 h-1 bg-blue-500 mx-auto mb-4 sm:mb-6"></div>
            <p className="max-w-2xl mx-auto text-base sm:text-lg px-4">Kami siap membantu Anda dengan informasi lebih lanjut tentang surga tersembunyi Kampung Atuka.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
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
          </div>
        </div>
      </section>

      {/* Data Section */}
      <section id="data" className="py-16 px-4 bg-gray-100">
        <div className="container mx-auto max-w-7xl">
          <div className="text-center mb-12">
            <div className="inline-flex items-center bg-blue-100 px-6 py-2 rounded-full mb-6">
              <TrendingUp className="h-5 w-5 text-blue-600 mr-2" />
              <span className="text-blue-600 font-semibold">Data & Statistik</span>
            </div>
            <h2 className="font-heading font-bold text-3xl md:text-4xl text-gray-800 mb-6">Data Kampung Atuka</h2>
            <div className="w-24 h-1.5 bg-gradient-to-r from-blue-500 to-green-500 rounded-full mx-auto mb-6"></div>
            <p className="max-w-3xl mx-auto text-lg text-gray-700">Informasi lengkap mengenai demografis, pendidikan, ekonomi, dan infrastruktur Kampung Atuka.</p>
          </div>
          
          {/* Category Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {/* Demografi Card */}
            <div 
              className={`bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                activeTab === 'demografi' 
                  ? 'border-blue-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 hover:border-blue-300 hover:shadow-lg'
              }`}
              onClick={() => setActiveTab('demografi')}
            >
              <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <Users className="h-8 w-8 mb-2" />
                    <h3 className="font-bold text-xl">Demografi</h3>
                  </div>
                  <div className="text-3xl font-bold opacity-80">1,250+</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm">Informasi kependudukan dan struktur sosial masyarakat</p>
                <div className="mt-4 flex items-center text-blue-600 font-semibold text-sm">
                  <span>Lihat Detail</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </div>

            {/* Pendidikan Card */}
            <div 
              className={`bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                activeTab === 'pendidikan' 
                  ? 'border-green-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 hover:border-green-300 hover:shadow-lg'
              }`}
              onClick={() => setActiveTab('pendidikan')}
            >
              <div className="bg-gradient-to-r from-green-500 to-green-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <Award className="h-8 w-8 mb-2" />
                    <h3 className="font-bold text-xl">Pendidikan</h3>
                  </div>
                  <div className="text-3xl font-bold opacity-80">95%</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm">Tingkat literasi dan fasilitas pendidikan</p>
                <div className="mt-4 flex items-center text-green-600 font-semibold text-sm">
                  <span>Lihat Detail</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </div>

            {/* Ekonomi Card */}
            <div 
              className={`bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                activeTab === 'ekonomi' 
                  ? 'border-orange-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 hover:border-orange-300 hover:shadow-lg'
              }`}
              onClick={() => setActiveTab('ekonomi')}
            >
              <div className="bg-gradient-to-r from-orange-500 to-orange-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <TrendingUp className="h-8 w-8 mb-2" />
                    <h3 className="font-bold text-xl">Ekonomi</h3>
                  </div>
                  <div className="text-3xl font-bold opacity-80">78%</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm">Mata pencaharian dan aktivitas ekonomi</p>
                <div className="mt-4 flex items-center text-orange-600 font-semibold text-sm">
                  <span>Lihat Detail</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </div>

            {/* Infrastruktur Card */}
            <div 
              className={`bg-white rounded-2xl shadow-xl border-2 cursor-pointer transition-all duration-300 overflow-hidden ${
                activeTab === 'infrastruktur' 
                  ? 'border-purple-500 shadow-2xl transform scale-105' 
                  : 'border-gray-200 hover:border-purple-300 hover:shadow-lg'
              }`}
              onClick={() => setActiveTab('infrastruktur')}
            >
              <div className="bg-gradient-to-r from-purple-500 to-purple-600 p-6 text-white">
                <div className="flex items-center justify-between">
                  <div>
                    <MapPin className="h-8 w-8 mb-2" />
                    <h3 className="font-bold text-xl">Infrastruktur</h3>
                  </div>
                  <div className="text-3xl font-bold opacity-80">85%</div>
                </div>
              </div>
              <div className="p-6">
                <p className="text-gray-600 text-sm">Fasilitas umum dan sarana prasarana</p>
                <div className="mt-4 flex items-center text-purple-600 font-semibold text-sm">
                  <span>Lihat Detail</span>
                  <ChevronRight className="h-4 w-4 ml-1" />
                </div>
              </div>
            </div>
          </div>

          {/* Data Content */}
          <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 overflow-hidden">
            <div className={`p-8 ${
              activeTab === 'demografi' ? 'bg-gradient-to-r from-blue-500 to-blue-600' :
              activeTab === 'pendidikan' ? 'bg-gradient-to-r from-green-500 to-green-600' :
              activeTab === 'ekonomi' ? 'bg-gradient-to-r from-orange-500 to-orange-600' :
              'bg-gradient-to-r from-purple-500 to-purple-600'
            }`}>
              <h3 className="text-2xl font-bold text-white mb-2">
                {activeTab === 'demografi' && 'Data Demografi'}
                {activeTab === 'pendidikan' && 'Data Pendidikan'}
                {activeTab === 'ekonomi' && 'Data Ekonomi'}
                {activeTab === 'infrastruktur' && 'Data Infrastruktur'}
              </h3>
              <p className="text-white/90">
                {activeTab === 'demografi' && 'Komposisi penduduk berdasarkan usia, jenis kelamin, dan sebaran wilayah'}
                {activeTab === 'pendidikan' && 'Tingkat pendidikan dan fasilitas pembelajaran masyarakat'}
                {activeTab === 'ekonomi' && 'Struktur perekonomian dan mata pencaharian utama'}
                {activeTab === 'infrastruktur' && 'Kondisi sarana dan prasarana penunjang kehidupan'}
              </p>
            </div>
            
            <div className="p-8">
              {/* Data Visualization from Database */}
              {villageData && villageData.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {villageData
                    .filter(item => item.category === activeTab)
                    .filter(item => {
                      // Filter out specific demographic data cards
                      if (activeTab === 'demografi') {
                        const excludeKeys = ['Kepala Keluarga', 'Kartu Keluarga'];
                        const excludeValues = ['724', '49', '39'];
                        return !excludeKeys.some(key => item.dataKey.includes(key)) &&
                               !excludeValues.some(value => item.dataValue.includes(value));
                      }
                      return true;
                    })
                    .slice(0, 6) // Tampilkan maksimal 6 data untuk overview
                    .map((item) => (
                      <div key={item.id} className="bg-blue-50 p-6 rounded-xl border border-blue-100">
                        <div className="flex items-center justify-between mb-4">
                          <h4 className="font-bold text-blue-900">{item.dataKey}</h4>
                          <Users className="h-6 w-6 text-blue-600" />
                        </div>
                        <div className="text-3xl font-bold text-blue-700 mb-2">
                          {item.dataValue}{item.type === 'percentage' ? '%' : ''}
                        </div>
                        <div className="text-sm text-blue-600">{item.sub_category}</div>
                        <div className="mt-4 bg-blue-200 rounded-full h-2">
                          <div 
                            className="bg-blue-600 h-2 rounded-full" 
                            style={{ 
                              width: item.type === 'percentage' 
                                ? `${Math.min(parseInt(item.dataValue), 100)}%` 
                                : '80%' 
                            }}
                          ></div>
                        </div>
                      </div>
                    ))
                  }
                </div>
              ) : (
                <div className="text-center py-12">
                  <div className="text-gray-500 mb-4">
                    <TrendingUp className="h-16 w-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg font-semibold">Data Sedang Dimuat</p>
                    <p className="text-sm">Mengambil data dari database village_data...</p>
                  </div>
                </div>
              )}

              {/* Data Rinci berdasarkan Database village_data */}
              <div className="mt-8 pt-8 border-t border-gray-200">
                <h4 className="font-bold text-gray-800 mb-6">Data Rinci</h4>
                
                {villageData && villageData.length > 0 ? (
                  <div className="space-y-6">
                    {/* Filter data berdasarkan activeTab dan group by subcategory */}
                    {Object.entries(
                      villageData
                        .filter(item => item.category === activeTab)
                        .filter(item => {
                          // Filter out specific demographic data cards
                          if (activeTab === 'demografi') {
                            const excludeKeys = ['Kepala Keluarga', 'Kartu Keluarga'];
                            const excludeValues = ['724', '49', '39'];
                            return !excludeKeys.some(key => item.dataKey.includes(key)) &&
                                   !excludeValues.some(value => item.dataValue.includes(value));
                          }
                          return true;
                        })
                        .reduce((acc: Record<string, VillageData[]>, item) => {
                          if (!acc[item.sub_category]) {
                            acc[item.sub_category] = [];
                          }
                          acc[item.sub_category].push(item);
                          return acc;
                        }, {})
                    ).map(([subcategory, items]) => (
                      <div key={subcategory} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
                        <h5 className="font-bold text-gray-800 text-lg mb-4 border-b border-gray-200 pb-2">
                          {subcategory}
                        </h5>
                        <div className="space-y-3">
                          {(items as VillageData[]).map((item, index) => (
                            <div key={item.id} className={`flex justify-between items-center py-2 ${
                              index < items.length - 1 ? 'border-b border-gray-100' : ''
                            }`}>
                              <span className="font-medium text-gray-700">{item.dataKey}</span>
                              <span className="font-semibold text-gray-800">
                                {item.dataValue}{item.type === 'percentage' ? '%' : ''}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="bg-gray-50 p-6 rounded-xl border border-gray-200">
                    <div className="text-center">
                      <h5 className="font-semibold text-gray-800 mb-2">Data Tidak Tersedia</h5>
                      <p className="text-sm text-gray-600">
                        {activeTab 
                          ? `Data untuk kategori ${activeTab} sedang dimuat atau belum tersedia.`
                          : 'Silakan klik salah satu kategori di atas untuk melihat data rinci dari database village_data'
                        }
                      </p>
                    </div>
                  </div>
                )}
                </div>
              </div>

              {/* Data Source Attribution */}
              <div className="mt-8 pt-6 border-t border-gray-200 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg p-6">
                <h4 className="font-bold text-gray-800 mb-4 flex items-center">
                  <Shield className="h-5 w-5 mr-2 text-blue-600" />
                  Sumber Data
                </h4>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-600">
                  <div className="flex items-start space-x-2">
                    <TrendingUp className="h-4 w-4 mt-1 text-blue-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Data Demografi:</p>
                      <p>BPS Kabupaten Mimika, Sensus Penduduk 2023 & Profil Desa Atuka</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Award className="h-4 w-4 mt-1 text-green-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Data Pendidikan:</p>
                      <p>Dinas Pendidikan Mimika & Survei Literasi Kampung Atuka 2024</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <Users className="h-4 w-4 mt-1 text-orange-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Data Ekonomi:</p>
                      <p>Survei Mata Pencaharian oleh Pemerintah Desa & BPS Mimika 2023</p>
                    </div>
                  </div>
                  <div className="flex items-start space-x-2">
                    <MapPin className="h-4 w-4 mt-1 text-purple-500 flex-shrink-0" />
                    <div>
                      <p className="font-semibold">Data Infrastruktur:</p>
                      <p>Laporan Pembangunan Desa & Dinas PU Kabupaten Mimika 2024</p>
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-300">
                  <p className="text-xs text-gray-500 italic flex items-center">
                    <Calendar className="h-3 w-3 mr-1" />
                    Data terakhir diperbarui: Juli 2024 | Validasi oleh: Kepala Desa Atuka & Tim Statistik Mimika
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 px-4 bg-blue-600">
        <div className="container mx-auto max-w-4xl text-center">
          <h2 className="font-heading font-bold text-2xl sm:text-3xl md:text-4xl text-white mb-4 sm:mb-6">
            Temukan Surga Tersembunyi Kampung Atuka
          </h2>
          <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8 max-w-2xl mx-auto">
            Rasakan pengalaman tak terlupakan di pedalaman Papua yang memadukan tradisi kuno dan keajaiban alam
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-white text-blue-600 hover:bg-gray-100">
              <a href="/wisata">Mulai Petualangan</a>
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
          
          <div className="flex flex-col items-center justify-center gap-6">
            <div className="flex flex-col items-center text-center space-y-4">
              <img 
                src="/assets/images/logo-freeport-indonesia-1.png" 
                alt="PT Freeport Indonesia" 
                className="h-12 sm:h-16 w-auto object-contain grayscale hover:grayscale-0 transition-all duration-300 mx-auto"
              />
              <div className="text-center">
                <h3 className="font-bold text-base sm:text-lg text-gray-800">PT Freeport Indonesia</h3>
                <p className="text-sm text-gray-600">Mitra Pembangunan</p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-8 sm:mt-12 max-w-4xl mx-auto">
            <p className="text-gray-700 leading-relaxed text-sm sm:text-base lg:text-lg px-4">
              Pengembangan Kampung Atuka sebagai surga tersembunyi terwujud berkat dukungan penuh dari PT Freeport Indonesia. 
              Kami sangat berterima kasih atas komitmen berkelanjutan dalam memajukan kesejahteraan 
              dan pembangunan infrastruktur masyarakat di pedalaman Papua Tengah ini.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
