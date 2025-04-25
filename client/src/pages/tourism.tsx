import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MapPin } from "lucide-react";
import { TourismSpot } from "@shared/schema";

export default function TourismPage() {
  const { data: tourismSpots, isLoading } = useQuery<TourismSpot[]>({
    queryKey: ['/api/tourism-spots']
  });

  // Extract unique categories or provide default categories if data not yet loaded
  const categories = tourismSpots 
    ? Array.from(new Set(tourismSpots.map(spot => spot.category)))
    : ["Alam", "Pantai", "Budaya", "Kuliner", "Kerajinan"];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Wisata Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Jelajahi berbagai destinasi wisata menarik di Desa Pulau Atuka, mulai dari keindahan alam 
          hingga kekayaan budaya yang menawarkan pengalaman autentik Papua. Temukan tempat-tempat 
          menakjubkan dan rencanakan liburan Anda bersama kami.
        </p>
      </div>
      
      <Tabs defaultValue={categories[0] || "Alam"} className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          {categories.map((category, index) => (
            <TabsTrigger key={index} value={category} className="px-6">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        {categories.map((category, index) => (
          <TabsContent key={index} value={category}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {tourismSpots
                ?.filter(spot => spot.category === category)
                .map((spot) => (
                  <Card key={spot.id} className="overflow-hidden h-full flex flex-col">
                    <div className="h-48 overflow-hidden">
                      <img 
                        src={spot.imageUrl} 
                        alt={spot.name}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-110" 
                      />
                    </div>
                    <CardHeader>
                      <CardTitle>{spot.name}</CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow">
                      <p className="text-neutral-dark mb-4">{spot.description}</p>
                      <div className="flex items-center text-sm text-neutral-dark/80">
                        <MapPin className="h-4 w-4 mr-1 text-primary" />
                        <span>{spot.location}</span>
                      </div>
                    </CardContent>
                    <CardFooter>
                      <Button variant="outline" className="w-full">
                        Lihat Detail
                      </Button>
                    </CardFooter>
                  </Card>
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Panduan Wisata</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-medium text-lg text-primary-dark mb-2">Waktu Terbaik untuk Berkunjung</h3>
            <p className="text-neutral-dark">
              Bulan Mei hingga Oktober adalah periode terbaik untuk mengunjungi Desa Pulau Atuka. 
              Cuaca umumnya cerah dengan curah hujan rendah, ideal untuk menikmati semua aktivitas 
              outdoor dan festival budaya tahunan yang biasanya diadakan pada bulan Agustus.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-lg text-primary-dark mb-2">Paket Wisata</h3>
            <p className="text-neutral-dark">
              Kami menawarkan berbagai paket wisata mulai dari 1-3 hari yang mencakup kunjungan ke 
              destinasi populer, penginapan, makan, dan pemandu lokal. Hubungi kantor desa untuk 
              informasi lebih lanjut dan pemesanan.
            </p>
          </div>
          <div>
            <h3 className="font-medium text-lg text-primary-dark mb-2">Aktivitas Populer</h3>
            <ul className="list-disc pl-5 text-neutral-dark space-y-1">
              <li>Snorkeling dan diving di terumbu karang</li>
              <li>Trekking di hutan tropis</li>
              <li>Mengunjungi air terjun Mimiki</li>
              <li>Workshop kerajinan tradisional</li>
              <li>Mengikuti tur kuliner makanan lokal</li>
              <li>Menyaksikan tarian adat dan upacara tradisional</li>
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-lg text-primary-dark mb-2">Tips Perjalanan</h3>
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