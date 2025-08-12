import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Progress } from "../components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { VillageData } from "../../../shared/schema";

export default function DataPage() {
  const { data: villageData } = useQuery<VillageData[]>({
    queryKey: ['/api/village-data']
  });

  const colorMap: Record<string, string> = {
    //Pendidikan Formal
    "Usia 0-14 tahun": "bg-green-500",
    "Usia 15-24 tahun": "bg-yellow-500",
    "Usia 25-54 tahun": "bg-blue-500",
    "Usia 55+ tahun": "bg-purple-500",
    //Angka Melek Huruf
    "Laki-laki": "bg-cyan-500",
    "Perempuan": "bg-pink-500",
    // Suku
    "Suku Kamoro": "bg-orange-500",
    "Suku Mee": "bg-lime-500",
    "Suku Asmat": "bg-amber-600",
    "Suku Papua lainnya": "bg-teal-500",
    "Suku Lainnya": "bg-gray-500",
    // Pendidikan Formal
    "Tidak Sekolah": "bg-red-400",
    "SD/Sederajat": "bg-yellow-400",
    "SMP/Sederajat": "bg-blue-400",
    "SMA/Sederajat": "bg-indigo-500",
    "Diploma/Sarjana": "bg-green-500",
    // Melek Huruf
    "Angka Melek Huruf Total": "bg-primary", // fallback to default
    "Angka Melek Huruf Laki-laki": "bg-cyan-500",
    "Angka Melek Huruf Perempuan": "bg-pink-500",
    // Mata Pencaharian
    "Nelayan": "bg-sky-500",
    "Petani": "bg-green-600",
    "Pengrajin": "bg-yellow-600",
    "Jasa/Perdagangan": "bg-purple-500",
    "PNS/Pegawai": "bg-blue-600",
    "Lainnya": "bg-gray-400",
    // Tingkat Aksesibilitas
    "Akses Air Bersih": "bg-blue-300",
    "Akses Listrik": "bg-yellow-300",
    "Sanitasi Layak": "bg-emerald-400",
    "Jaringan Telepon": "bg-purple-300",
    "Akses Internet": "bg-red-300",
    // Akses Transportasi (jika ingin diberikan indikator visual)
    "Jalan Desa": "bg-orange-400",
    };``

  const renderDataItem = (item: VillageData) => {
    const colorClass = colorMap[item.dataKey] || "bg-primary";

    if (item.type === "percentage") {
      return (
        <div key={item.id} className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="font-medium text-neutral-dark">{item.dataKey}</span>
            <span className="text-primary font-semibold">{item.dataValue}%</span>
          </div>
          <Progress value={parseInt(item.dataValue)} className="h-2" indicatorClassName={colorClass} />
        </div>
      );
    } else {
      return (
        <div key={item.id} className="mb-4 p-2 border-b border-gray-100 last:border-0">
          <div className="flex justify-between items-center">
            <span className="font-medium text-neutral-dark">{item.dataKey}</span>
            <span className="text-primary">{item.dataValue}</span>
          </div>
        </div>
      );
    }
  };

  const categories = villageData 
    ? [...new Set(villageData.map(item => item.category))] 
    : ['demografi', 'ekonomi', 'pendidikan', 'kesehatan', 'infrastruktur'];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Data Desa Kampung Atuka</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Halaman ini menyajikan data statistik dan informasi faktual tentang Desa Kampung Atuka. 
          Data-data ini diperbarui secara berkala untuk memberikan gambaran yang akurat tentang kondisi 
          demografis, sosial, ekonomi, dan infrastruktur desa kami.
        </p>
      </div>

      <Tabs defaultValue={categories[0]} className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          {categories.map((category, index) => (
            <TabsTrigger key={index} value={category} className="px-6 capitalize">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((category, index) => {
          const categoryData = villageData?.filter(data => data.category === category) || [];
          const subCategories = [...new Set(categoryData.map(d => d.sub_category || 'Umum'))];

          return (
            <TabsContent key={index} value={category}>
              <div className="grid grid-cols-1 gap-6 mt-6">
                {subCategories.map((subCat, idx) => {
                  const subData = categoryData.filter(d => (d.sub_category || 'Umum') === subCat);

                  return (
                    <div key={idx}>
                      <Card>
                        <CardHeader>
                          <CardTitle className="capitalize">{subCat}</CardTitle>
                        </CardHeader>
                        <CardContent>
                          {subData.map(renderDataItem)}
                        </CardContent>
                      </Card>
                    </div>
                  );
                })}
              </div>
            </TabsContent>
          );
        })}
      </Tabs>

      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Sumber Data</h2>
        <p className="text-neutral-dark mb-4">
          Data yang ditampilkan pada halaman ini bersumber dari:
        </p>
        <ul className="list-disc pl-5 text-neutral-dark space-y-2">
          <li>Sensus Desa Tahun 2023 yang dilakukan oleh pemerintah desa</li>
          <li>Data Badan Pusat Statistik (BPS) Kabupaten Mimika</li>
          <li>Laporan tahunan Puskesmas Desa Kampung Atuka</li>
          <li>Laporan perkembangan pendidikan dari sekolah-sekolah di desa</li>
          <li>Data kependudukan dari Kantor Desa Kampung Atuka</li>
        </ul>
        <p className="text-neutral-dark mt-4">
          Pembaruan data dilakukan secara berkala, dengan pembaruan terbesar dilakukan setiap tahun. 
          Tanggal pembaruan terakhir: 10 Januari 2023.
        </p>
      </div>
    </div>
  );
}
