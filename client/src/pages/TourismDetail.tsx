import { useRoute } from "wouter";
import { useQuery } from "@tanstack/react-query";
import { TourismSpot } from "../../../shared/schema";

export default function TourismDetail() {
    const [match, params] = useRoute("/tourism/:id");
    const id = params?.id;

  const { data: spot, isLoading, error } = useQuery<TourismSpot>({
    queryKey: ['tourism-spot', id],
    queryFn: async () => {
      const res = await fetch(`/api/tourism-spots/${id}`);
      if (!res.ok) throw new Error('Gagal mengambil data');
      return res.json();
    },
    enabled: !!id
  });

  if (isLoading) return <div>Loading...</div>;
  if (error || !spot) return <div>Data tidak ditemukan.</div>;

  return (
    <div className="container mx-auto px-4 py-10 max-w-4xl">
      <h1 className="text-3xl font-bold mb-6 text-center">{spot.name}</h1>
      
      {/* Hero Image */}
      <div className="mb-8 flex justify-center">
        <div className="w-full max-w-2xl">
          <img 
            src={spot.imageUrl} 
            alt={spot.name} 
            className="w-full h-80 md:h-96 object-cover rounded-xl shadow-lg" 
          />
        </div>
      </div>
      
      {/* Content */}
      <div className="max-w-3xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 text-primary">Deskripsi</h2>
          <p className="text-neutral-dark leading-relaxed mb-4">{spot.description}</p>
          
          <div className="flex items-center mb-2">
            <span className="font-medium text-primary-dark">Lokasi:</span>
            <span className="ml-2 text-neutral-dark">{spot.location}</span>
          </div>
          
          {spot.isPopular && (
            <div className="inline-flex items-center bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-semibold mt-4">
              ⭐ Destinasi Populer
            </div>
          )}
        </div>
      </div>
    </div>
  );
}


