import { useQuery } from "@tanstack/react-query";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { MapPin, Star } from "lucide-react";
import { TourismSpot } from "../../../shared/schema";
import { Link } from "wouter";

export default function TourismPage() {
  const { data: tourismSpots, isLoading } = useQuery<TourismSpot[]>({
    queryKey: ['/tourism-spots'],
    queryFn: async () => {
      const res = await fetch('/api/tourism-spots');
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    },
  });

  // Separate popular and regular spots
  const popularSpots = tourismSpots?.filter(spot => spot.isPopular) || [];
  const regularSpots = tourismSpots?.filter(spot => !spot.isPopular) || [];

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <div className="text-center">Loading...</div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Potensi Wisata Kampung Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-1">
          Jelajahi berbagai destinasi wisata menarik di Kampung Atuka, mulai dari keindahan alam 
          hingga kekayaan budaya yang menawarkan pengalaman autentik Papua.
        </p>
      </div>
      
      {/* Popular Destinations */}
      {popularSpots.length > 0 && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-primary flex items-center">
            <Star className="h-6 w-6 mr-2 text-yellow-500" />
            Destinasi Populer
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularSpots.map((spot) => (
              <Card key={spot.id} className="overflow-hidden h-full flex flex-col border-yellow-200">
                <div className="h-48 overflow-hidden relative">
                  <img 
                    src={spot.imageUrl} 
                    alt={spot.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                  />
                  <div className="absolute top-2 right-2 bg-yellow-500 text-white px-2 py-1 rounded-full text-xs font-semibold">
                    ⭐ Populer
                  </div>
                </div>
                <CardHeader>
                  <CardTitle className="text-primary-dark">{spot.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="text-neutral-dark mb-4 line-clamp-3">{spot.description}</p>
                  <div className="flex items-center text-sm text-neutral-dark/80">
                    <MapPin className="h-4 w-4 mr-1 text-primary" />
                    <span>{spot.location}</span>
                  </div>
                </CardContent>
                <CardFooter>
                  <Link href={`/tourism/${spot.id}`} className="w-full">
                    <Button variant="outline" className="w-full">
                      Lihat Detail
                    </Button>
                  </Link>
                </CardFooter>
              </Card>
            ))}
          </div>
        </div>
      )}
      
      {/* All Destinations */}
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-primary">
          {popularSpots.length > 0 ? 'Destinasi Lainnya' : 'Semua Destinasi'}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {regularSpots.map((spot) => (
            <Card key={spot.id} className="overflow-hidden h-full flex flex-col">
              <div className="h-48 overflow-hidden">
                <img 
                  src={spot.imageUrl} 
                  alt={spot.name}
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                />
              </div>
              <CardHeader>
                <CardTitle className="text-primary-dark">{spot.name}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-neutral-dark mb-4 line-clamp-3">{spot.description}</p>
                <div className="flex items-center text-sm text-neutral-dark/80">
                  <MapPin className="h-4 w-4 mr-1 text-primary" />
                  <span>{spot.location}</span>
                </div>
              </CardContent>
              <CardFooter>
                <Link href={`/tourism/${spot.id}`} className="w-full">
                  <Button variant="outline" className="w-full">
                    Lihat Detail
                  </Button>
                </Link>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Panduan Wisata</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Waktu Terbaik untuk Berkunjung</h3>
            <p className="text-neutral-dark">
              Bulan Mei hingga Oktober adalah periode terbaik untuk mengunjungi Kampung Atuka. 
              Cuaca umumnya cerah dengan curah hujan rendah, ideal untuk menikmati semua aktivitas 
              outdoor dan festival budaya tahunan yang biasanya diadakan pada bulan Agustus.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Paket Wisata</h3>
            <p className="text-neutral-dark">
              Kami menawarkan berbagai paket wisata mulai dari 1-3 hari yang mencakup kunjungan ke 
              destinasi populer, penginapan, makan, dan pemandu lokal. Hubungi kantor desa untuk 
              informasi lebih lanjut dan pemesanan.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Aktivitas Populer</h3>
            <ul className="list-disc pl-5 text-neutral-dark space-y-1">
              <li>Snorkeling dan diving di terumbu karang</li>
              <li>Trekking di hutan tropis</li>
              <li>Mengunjungi air terjun Mimika</li>
              <li>Workshop kerajinan tradisional</li>
              <li>Mengikuti tur kuliner makanan lokal</li>
              <li>Menyaksikan tarian adat dan upacara tradisional</li>
            </ul>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Tips Perjalanan</h3>
            <ul className="list-disc pl-5 text-neutral-dark space-y-1">
              <li>Gunakan tabir surya dan pakaian yang melindungi dari sinar matahari</li>
              <li>Bawalah obat-obatan pribadi dan P3K dasar</li>
              <li>Hormati adat istiadat lokal dan lingkungan</li>
              <li>Mintalah izin sebelum memotret penduduk lokal</li>
              <li>Gunakan jasa pemandu lokal untuk pengalaman yang lebih autentik</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}