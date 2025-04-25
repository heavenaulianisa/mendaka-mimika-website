import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useLocation } from "wouter";

export default function AdminDashboard() {
  const [, setLocation] = useLocation();
  
  const handleLogout = () => {
    // For demo, just redirect to home
    setLocation("/");
  };
  
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-3xl font-bold gradient-text-primary">Dashboard Admin</h1>
        <Button variant="outline" onClick={handleLogout}>Logout</Button>
      </div>
      
      <Tabs defaultValue="overview">
        <TabsList className="w-full justify-start overflow-auto py-2">
          <TabsTrigger value="overview">Ikhtisar</TabsTrigger>
          <TabsTrigger value="content">Konten</TabsTrigger>
          <TabsTrigger value="data">Data Desa</TabsTrigger>
          <TabsTrigger value="users">Pengguna</TabsTrigger>
          <TabsTrigger value="settings">Pengaturan</TabsTrigger>
        </TabsList>
        
        <TabsContent value="overview" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">Pengunjung</CardTitle>
                <CardDescription>30 hari terakhir</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">1,248</div>
                <p className="text-sm text-green-600 mt-1">↑ 12% dari bulan lalu</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">Konten</CardTitle>
                <CardDescription>Total konten aktif</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">48</div>
                <p className="text-sm text-neutral-dark mt-1">12 berita, 18 foto, 8 wisata</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-xl">Pembaruan</CardTitle>
                <CardDescription>Perlu perhatian</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="text-3xl font-bold">3</div>
                <p className="text-sm text-orange-600 mt-1">Konten perlu diperbarui</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle>Aktivitas Terbaru</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="border-l-4 border-primary pl-4 py-1">
                    <p className="font-medium">Konten baru ditambahkan</p>
                    <p className="text-sm text-neutral-dark">Berita: "Pelaksanaan Vaksinasi COVID-19 di Desa"</p>
                    <p className="text-xs text-neutral-dark/70">2 jam yang lalu oleh Admin</p>
                  </div>
                  <div className="border-l-4 border-accent pl-4 py-1">
                    <p className="font-medium">Data diperbarui</p>
                    <p className="text-sm text-neutral-dark">Data Demografi: "Jumlah Penduduk 2023"</p>
                    <p className="text-xs text-neutral-dark/70">Kemarin oleh Admin</p>
                  </div>
                  <div className="border-l-4 border-neutral-dark/30 pl-4 py-1">
                    <p className="font-medium">Komentar baru</p>
                    <p className="text-sm text-neutral-dark">Pada berita: "Program Bantuan Sosial 2023"</p>
                    <p className="text-xs text-neutral-dark/70">3 hari yang lalu</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle>Tugas Mendatang</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex gap-3">
                    <div className="h-6 w-6 bg-red-100 text-red-600 rounded flex items-center justify-center text-sm">!</div>
                    <div>
                      <p className="font-medium">Perbarui data anggaran desa</p>
                      <p className="text-sm text-neutral-dark">Deadline: 30 April 2023</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-6 w-6 bg-orange-100 text-orange-600 rounded flex items-center justify-center text-sm">!</div>
                    <div>
                      <p className="font-medium">Upload foto kegiatan gotong royong</p>
                      <p className="text-sm text-neutral-dark">Deadline: 5 Mei 2023</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <div className="h-6 w-6 bg-green-100 text-green-600 rounded flex items-center justify-center text-sm">✓</div>
                    <div>
                      <p className="font-medium">Publikasi jadwal posyandu</p>
                      <p className="text-sm text-neutral-dark">Selesai: 15 April 2023</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="content" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Manajemen Konten</CardTitle>
              <CardDescription>Kelola berita, galeri, dan informasi wisata</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-dark text-center py-8">
                Panel manajemen konten sedang dalam pengembangan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="data" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Data Desa</CardTitle>
              <CardDescription>Kelola data demografis dan statistik desa</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-dark text-center py-8">
                Panel manajemen data desa sedang dalam pengembangan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="users" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Manajemen Pengguna</CardTitle>
              <CardDescription>Kelola akun admin dan hak akses</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-dark text-center py-8">
                Panel manajemen pengguna sedang dalam pengembangan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="settings" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle>Pengaturan</CardTitle>
              <CardDescription>Konfigurasi website dan preferensi</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-neutral-dark text-center py-8">
                Panel pengaturan sedang dalam pengembangan.
              </p>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}