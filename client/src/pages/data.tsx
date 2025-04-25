import { useQuery } from "@tanstack/react-query";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { VillageData } from "@shared/schema";

export default function DataPage() {
  const { data: villageData } = useQuery<VillageData[]>({
    queryKey: ['/api/village-data']
  });

  const renderDataItem = (item: VillageData) => {
    if (item.type === "percentage") {
      return (
        <div key={item.id} className="mb-4">
          <div className="flex justify-between items-center mb-1">
            <span className="font-medium text-neutral-dark">{item.dataKey}</span>
            <span className="text-primary font-semibold">{item.dataValue}%</span>
          </div>
          <Progress value={parseInt(item.dataValue)} className="h-2" />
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

  // Extract unique categories from data
  const categories = villageData 
    ? [...new Set(villageData.map(item => item.category))] 
    : ['demografi', 'ekonomi', 'pendidikan', 'kesehatan', 'infrastruktur'];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Data Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Halaman ini menyajikan data statistik dan informasi faktual tentang Desa Pulau Atuka. 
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
        
        {categories.map((category, index) => (
          <TabsContent key={index} value={category}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
              <Card>
                <CardHeader>
                  <CardTitle className="capitalize">{category}</CardTitle>
                </CardHeader>
                <CardContent>
                  {villageData
                    ?.filter(data => data.category === category && data.type === "percentage")
                    .map(renderDataItem)}
                </CardContent>
              </Card>
              
              <Card>
                <CardHeader>
                  <CardTitle className="capitalize">Informasi {category}</CardTitle>
                </CardHeader>
                <CardContent>
                  {villageData
                    ?.filter(data => data.category === category && data.type === "text")
                    .map(renderDataItem)}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        ))}
      </Tabs>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Sumber Data</h2>
        <p className="text-neutral-dark mb-4">
          Data yang ditampilkan pada halaman ini bersumber dari:
        </p>
        <ul className="list-disc pl-5 text-neutral-dark space-y-2">
          <li>Sensus Desa Tahun 2023 yang dilakukan oleh pemerintah desa</li>
          <li>Data Badan Pusat Statistik (BPS) Kabupaten Mimiki</li>
          <li>Laporan tahunan Puskesmas Desa Pulau Atuka</li>
          <li>Laporan perkembangan pendidikan dari sekolah-sekolah di desa</li>
          <li>Data kependudukan dari Kantor Desa Pulau Atuka</li>
        </ul>
        <p className="text-neutral-dark mt-4">
          Pembaruan data dilakukan secara berkala, dengan pembaruan terbesar dilakukan setiap tahun. 
          Tanggal pembaruan terakhir: 10 Januari 2023.
        </p>
      </div>
    </div>
  );
}