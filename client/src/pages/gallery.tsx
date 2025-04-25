import { useQuery } from "@tanstack/react-query";
import { GalleryItem } from "@/components/ui/gallery-item";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { GalleryImage } from "@shared/schema";
import { GALLERY_CATEGORIES } from "@/lib/constants";

export default function GalleryPage() {
  const { data: galleryImages } = useQuery<GalleryImage[]>({
    queryKey: ['/api/gallery']
  });

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Galeri Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Jelajahi koleksi foto-foto yang menampilkan keindahan alam, kekayaan budaya, kehidupan 
          sehari-hari, dan berbagai kegiatan di Desa Pulau Atuka. Galeri ini memberikan gambaran visual 
          tentang kehidupan dan pesona desa kami.
        </p>
      </div>
      
      <Tabs defaultValue="Semua" className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          <TabsTrigger value="Semua" className="px-6">
            Semua
          </TabsTrigger>
          {GALLERY_CATEGORIES.map((category) => (
            <TabsTrigger key={category} value={category} className="px-6">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="Semua">
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
            {galleryImages?.map((image) => (
              <GalleryItem 
                key={image.id}
                imageUrl={image.imageUrl}
                title={image.title}
                aspectRatio="square"
              />
            ))}
          </div>
        </TabsContent>
        
        {GALLERY_CATEGORIES.map((category) => (
          <TabsContent key={category} value={category}>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
              {galleryImages
                ?.filter(image => image.category === category)
                .map((image) => (
                  <GalleryItem 
                    key={image.id}
                    imageUrl={image.imageUrl}
                    title={image.title}
                    aspectRatio="square"
                  />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Kirim Foto Anda</h2>
        <p className="text-neutral-dark mb-4">
          Apakah Anda memiliki foto menarik dari kunjungan ke Desa Pulau Atuka? Kami mengundang Anda 
          untuk berbagi momen-momen indah yang diabadikan selama perjalanan Anda di desa kami.
        </p>
        <p className="text-neutral-dark mb-4">
          Kirimkan foto Anda ke email <span className="font-medium">galeri@desapulauatuka.go.id</span> dengan 
          subjek "Foto untuk Galeri Desa" beserta deskripsi singkat tentang foto tersebut.
        </p>
        <p className="text-neutral-dark">
          Foto-foto terpilih akan ditampilkan di galeri kami dengan kredit kepada pengirim. Dengan 
          mengirimkan foto, Anda memberikan izin kepada kami untuk menampilkannya di website ini.
        </p>
      </div>
    </div>
  );
}