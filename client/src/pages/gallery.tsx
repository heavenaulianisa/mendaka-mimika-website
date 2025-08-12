import { useQuery } from "@tanstack/react-query";
import { GalleryItem } from "../components/ui/gallery-item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { GalleryImage } from "../../../shared/schema";
import { GALLERY_CATEGORIES } from "../lib/constants";

export default function GalleryPage() {
  const { data: galleryImages, isLoading } = useQuery<GalleryImage[]>({
    queryKey: ['/api/gallery'],
    queryFn: async () => {
      const res = await fetch('/api/gallery');
      if (!res.ok) throw new Error('Network response was not ok');
      return res.json();
    },
  });

  if (isLoading) {
    return (
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Galeri Desa Kampung Atuka</h1>
        <div className="text-center py-8">
          <div className="text-gray-500">Memuat galeri...</div>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Galeri Desa Kampung Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-1">
          Jelajahi koleksi foto-foto yang menampilkan keindahan alam, kekayaan budaya, kehidupan 
          sehari-hari, dan berbagai kegiatan di Kampung Atuka. Galeri ini memberikan gambaran visual 
          tentang kehidupan dan pesona desa kami.
        </p>
      </div>
      
      <Tabs defaultValue="Semua" className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          {GALLERY_CATEGORIES.map((category) => (
            <TabsTrigger key={category} value={category} className="px-6">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="Semua">
          {galleryImages && galleryImages.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
              {galleryImages.map((image) => (
                <GalleryItem 
                  key={image.id}
                  imageUrl={image.imageUrl}
                  title={image.title}
                  aspectRatio="square"
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              Belum ada foto di galeri.
            </div>
          )}
        </TabsContent>
        
        {GALLERY_CATEGORIES.map((category) => (
          <TabsContent key={category} value={category}>
            {(() => {
              const filteredImages = galleryImages?.filter(image => image.category === category) || [];
              return filteredImages.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
                  {filteredImages.map((image) => (
                    <GalleryItem 
                      key={image.id}
                      imageUrl={image.imageUrl}
                      title={image.title}
                      aspectRatio="square"
                    />
                  ))}
                </div>
              ) : (
                <div className="text-center py-8 text-gray-500">
                  Belum ada foto dalam kategori {category}.
                </div>
              );
            })()}
          </TabsContent>
        ))}
      </Tabs>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Kirim Foto Anda</h2>
        <p className="text-neutral-dark mb-4">
          Apakah Anda memiliki foto menarik dari kunjungan ke Kampung Atuka? Kami mengundang Anda 
          untuk berbagi momen-momen indah yang diabadikan selama perjalanan Anda di desa kami.
        </p>
        <p className="text-neutral-dark mb-4">
          Kirimkan foto Anda ke email <span className="font-medium">galeri@kampunngatuka.go.id</span> dengan 
          subjek "Foto untuk Galeri Kampung Atuka" beserta deskripsi singkat tentang foto tersebut.
        </p>
        <p className="text-neutral-dark">
          Foto-foto terpilih akan ditampilkan di galeri kami dengan kredit kepada pengirim. Dengan 
          mengirimkan foto, Anda memberikan izin kepada kami untuk menampilkannya di website ini.
        </p>
      </div>
    </div>
  );
}