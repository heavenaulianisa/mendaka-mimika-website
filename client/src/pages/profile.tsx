import { useQuery } from "@tanstack/react-query";
import { LeaderCard } from "@/components/ui/leader-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Leader } from "@shared/schema";

export default function ProfilePage() {
  const { data: leaders } = useQuery<Leader[]>({
    queryKey: ['/api/leaders']
  });

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Profil Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Desa Pulau Atuka adalah sebuah desa yang berada di kecamatan Mimiki, Papua Tengah. 
          Desa ini memiliki keindahan alam yang mengagumkan, kekayaan budaya yang beragam, dan 
          masyarakat yang ramah. Halaman ini menyajikan informasi tentang sejarah, visi misi, 
          struktur pemerintahan, dan berbagai aspek penting tentang desa kami.
        </p>
      </div>
      
      <Tabs defaultValue="sejarah" className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          <TabsTrigger value="sejarah" className="px-6">
            Sejarah
          </TabsTrigger>
          <TabsTrigger value="visi-misi" className="px-6">
            Visi & Misi
          </TabsTrigger>
          <TabsTrigger value="demografis" className="px-6">
            Demografis
          </TabsTrigger>
          <TabsTrigger value="ekonomi" className="px-6">
            Ekonomi
          </TabsTrigger>
          <TabsTrigger value="budaya" className="px-6">
            Budaya & Adat
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="sejarah" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Sejarah Desa Pulau Atuka</h2>
          <div className="mb-6">
            <img 
              src="https://picsum.photos/id/1058/800/400" 
              alt="Foto sejarah Desa Pulau Atuka" 
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <p className="text-sm text-neutral-dark/70 italic text-center">
              Perkampungan awal Desa Pulau Atuka di tahun 1950-an
            </p>
          </div>
          <div className="space-y-4 text-neutral-dark">
            <p>
              Desa Pulau Atuka memiliki sejarah panjang yang dimulai pada abad ke-18 ketika sekelompok 
              nelayan dari suku Kamoro pertama kali menetap di wilayah ini. Nama "Atuka" berasal dari 
              bahasa lokal yang berarti "tanah yang diberkati" atau "tempat berlimpah".
            </p>
            <p>
              Pada tahun 1930-an, desa ini mulai berkembang dengan kedatangan misionaris Belanda yang 
              membawa pendidikan dan pelayanan kesehatan. Setelah integrasi Papua ke Indonesia pada 
              tahun 1969, Desa Pulau Atuka secara resmi menjadi bagian dari Republik Indonesia.
            </p>
            <p>
              Selama dekade 1980-an, desa ini mengalami pertumbuhan ekonomi yang signifikan dengan 
              pengembangan sektor perikanan dan pertanian. Pada tahun 2010, Desa Pulau Atuka ditetapkan 
              sebagai desa wisata oleh Pemerintah Provinsi Papua, yang membuka peluang baru bagi 
              pertumbuhan ekonomi lokal.
            </p>
            <p>
              Meskipun menghadapi berbagai tantangan, termasuk bencana alam dan perubahan sosial, 
              masyarakat Desa Pulau Atuka telah menunjukkan ketangguhan luar biasa dalam mempertahankan 
              identitas budaya mereka sambil beradaptasi dengan perkembangan modern.
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="visi-misi" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Visi dan Misi Desa</h2>
          <div className="mb-6">
            <h3 className="text-xl font-medium text-primary-dark mb-2">Visi</h3>
            <div className="bg-primary/5 p-4 rounded-lg border-l-4 border-primary">
              <p className="text-lg font-medium text-neutral-dark italic">
                "Mewujudkan Desa Pulau Atuka yang maju, mandiri, sejahtera, dan berbudaya melalui 
                pemberdayaan masyarakat dan pemanfaatan potensi lokal yang berkelanjutan."
              </p>
            </div>
          </div>
          
          <div className="mb-6">
            <h3 className="text-xl font-medium text-primary-dark mb-2">Misi</h3>
            <ol className="list-decimal pl-5 space-y-2 text-neutral-dark">
              <li>
                Meningkatkan kualitas sumber daya manusia melalui pendidikan dan pelatihan
              </li>
              <li>
                Mengembangkan ekonomi kerakyatan berbasis potensi lokal di bidang perikanan, 
                pertanian, dan pariwisata
              </li>
              <li>
                Membangun infrastruktur desa yang memadai untuk mendukung aktivitas masyarakat 
                dan pertumbuhan ekonomi
              </li>
              <li>
                Melestarikan kearifan lokal dan nilai-nilai budaya sebagai identitas dan kebanggaan 
                masyarakat desa
              </li>
              <li>
                Menciptakan tata kelola pemerintahan desa yang bersih, transparan, dan partisipatif
              </li>
              <li>
                Mengelola sumber daya alam secara berkelanjutan dengan memperhatikan keseimbangan 
                lingkungan
              </li>
            </ol>
          </div>
          
          <div>
            <h3 className="text-xl font-medium text-primary-dark mb-2">Nilai-Nilai Desa</h3>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <li className="bg-neutral-light/50 p-3 rounded-lg">
                <span className="font-medium text-primary-dark">Gotong Royong</span>
                <p className="text-sm text-neutral-dark mt-1">
                  Bekerja bersama untuk kepentingan bersama dan kebaikan komunitas
                </p>
              </li>
              <li className="bg-neutral-light/50 p-3 rounded-lg">
                <span className="font-medium text-primary-dark">Keadilan</span>
                <p className="text-sm text-neutral-dark mt-1">
                  Memperlakukan semua warga desa secara setara dan berkeadilan
                </p>
              </li>
              <li className="bg-neutral-light/50 p-3 rounded-lg">
                <span className="font-medium text-primary-dark">Keberlanjutan</span>
                <p className="text-sm text-neutral-dark mt-1">
                  Mengembangkan desa dengan memperhatikan kelestarian lingkungan
                </p>
              </li>
              <li className="bg-neutral-light/50 p-3 rounded-lg">
                <span className="font-medium text-primary-dark">Inovasi</span>
                <p className="text-sm text-neutral-dark mt-1">
                  Terbuka terhadap ide dan metode baru untuk kemajuan desa
                </p>
              </li>
            </ul>
          </div>
        </TabsContent>
        
        <TabsContent value="demografis" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Demografis Desa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-4">Penduduk & Keluarga</h3>
              <div className="space-y-4 text-neutral-dark">
                <p>
                  Desa Pulau Atuka memiliki populasi sekitar 3.500 jiwa yang terdiri dari 850 kepala 
                  keluarga. Kepadatan penduduk rata-rata adalah 150 jiwa per kilometer persegi.
                </p>
                <p>
                  <strong>Distribusi Usia:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>0-14 tahun: 28%</li>
                  <li>15-64 tahun: 65%</li>
                  <li>65+ tahun: 7%</li>
                </ul>
                <p>
                  <strong>Distribusi Gender:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Laki-laki: 51%</li>
                  <li>Perempuan: 49%</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-4">Etnis & Bahasa</h3>
              <div className="space-y-4 text-neutral-dark">
                <p>
                  Mayoritas penduduk Desa Pulau Atuka berasal dari suku Kamoro (70%) dan Asmat (15%), 
                  dengan kelompok minoritas dari suku Dani, Amungme, dan pendatang dari berbagai wilayah 
                  Indonesia.
                </p>
                <p>
                  <strong>Bahasa:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Bahasa Indonesia (bahasa resmi)</li>
                  <li>Bahasa Kamoro (bahasa daerah dominan)</li>
                  <li>Bahasa Asmat</li>
                  <li>Dialek lokal Papua lainnya</li>
                </ul>
                <p>
                  <strong>Agama:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Kristen Protestan: 65%</li>
                  <li>Katolik: 25%</li>
                  <li>Islam: 8%</li>
                  <li>Kepercayaan tradisional & lainnya: 2%</li>
                </ul>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="ekonomi" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Ekonomi Desa</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-4">Mata Pencaharian</h3>
              <div className="space-y-4 text-neutral-dark">
                <p>
                  Ekonomi Desa Pulau Atuka sebagian besar bergantung pada sektor perikanan, pertanian, dan 
                  pariwisata. Dalam beberapa tahun terakhir, sektor pariwisata mengalami pertumbuhan yang 
                  signifikan, membuka peluang ekonomi baru bagi penduduk.
                </p>
                <p>
                  <strong>Distribusi Mata Pencaharian:</strong>
                </p>
                <ul className="list-disc pl-5 space-y-1">
                  <li>Nelayan: 45%</li>
                  <li>Petani: 30%</li>
                  <li>Sektor pariwisata: 15%</li>
                  <li>Pegawai negeri/swasta: 7%</li>
                  <li>Pekerjaan lainnya: 3%</li>
                </ul>
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-4">Potensi Ekonomi</h3>
              <div className="space-y-4 text-neutral-dark">
                <p>
                  <strong>Perikanan:</strong> Desa memiliki akses ke perairan yang kaya dengan berbagai 
                  jenis ikan dan hasil laut lainnya.
                </p>
                <p>
                  <strong>Pertanian:</strong> Lahan pertanian subur menghasilkan sagu, pisang, kelapa, 
                  dan berbagai sayuran.
                </p>
                <p>
                  <strong>Pariwisata:</strong> Keindahan alam, pantai berpasir putih, terumbu karang, 
                  dan budaya tradisional menarik wisatawan lokal dan internasional.
                </p>
                <p>
                  <strong>Kerajinan tangan:</strong> Ukiran kayu, anyaman, dan tekstil tradisional 
                  menjadi komoditas ekonomi kreatif yang potensial.
                </p>
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="budaya" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Budaya dan Adat Istiadat</h2>
          <div className="mb-6">
            <img 
              src="https://picsum.photos/id/973/800/400" 
              alt="Festival budaya tradisional" 
              className="w-full h-64 object-cover rounded-lg mb-4"
            />
            <p className="text-sm text-neutral-dark/70 italic text-center">
              Festival budaya tradisional tahunan di Desa Pulau Atuka
            </p>
          </div>
          
          <div className="space-y-6 text-neutral-dark">
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-2">Tradisi dan Upacara</h3>
              <p>
                Masyarakat Desa Pulau Atuka memiliki berbagai tradisi dan upacara adat yang masih 
                dilestarikan hingga saat ini. Beberapa upacara penting meliputi:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>
                  <strong>Karapao</strong> - Upacara syukuran panen yang dilakukan setiap tahun 
                  setelah musim panen
                </li>
                <li>
                  <strong>Pesta Kamoro</strong> - Festival budaya besar yang diselenggarakan setiap 
                  dua tahun
                </li>
                <li>
                  <strong>Wor</strong> - Upacara peralihan yang menandai berbagai tahap kehidupan 
                  seperti kelahiran, kedewasaan, dan pernikahan
                </li>
                <li>
                  <strong>Sasi</strong> - Praktik konservasi tradisional untuk melindungi sumber 
                  daya alam
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-2">Seni dan Kerajinan</h3>
              <p>
                Desa Pulau Atuka terkenal dengan berbagai bentuk seni dan kerajinan tangan yang 
                mewakili identitas budaya yang kaya, termasuk:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Ukiran kayu dengan motif khas suku Kamoro</li>
                <li>Anyaman dari daun pandan dan serat tumbuhan lain</li>
                <li>Lukisan kulit kayu dengan pigmen alami</li>
                <li>Tifa (alat musik perkusi tradisional)</li>
                <li>Patung dari kayu dan tulang</li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-xl font-medium text-primary-dark mb-2">Makanan Tradisional</h3>
              <p>
                Kuliner Desa Pulau Atuka mencerminkan kekayaan sumber daya alam sekitar, dengan 
                beberapa makanan khas seperti:
              </p>
              <ul className="list-disc pl-5 space-y-1 mt-2">
                <li>Papeda (makanan pokok dari sagu)</li>
                <li>Ikan bakar dengan bumbu khas Papua</li>
                <li>Ulat sagu (larva kumbang yang hidup di batang sagu)</li>
                <li>Sayur lilin (tumis pakis)</li>
                <li>Sate ulat kayu (ulat pohon yang dipanggang)</li>
              </ul>
            </div>
          </div>
        </TabsContent>
      </Tabs>
      
      <div className="mb-8">
        <h2 className="text-2xl font-semibold mb-6 text-primary">Pemerintah Desa</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {leaders?.map((leader) => (
            <LeaderCard 
              key={leader.id}
              name={leader.name}
              position={leader.position}
              description={leader.description}
              imageUrl={leader.imageUrl}
            />
          ))}
        </div>
      </div>
      
      <div className="bg-primary-light/10 rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Prestasi Desa</h2>
        <div className="space-y-4">
          <div className="border-l-4 border-accent pl-4">
            <h3 className="font-medium text-lg text-primary-dark">Desa Terbaik Tingkat Provinsi 2022</h3>
            <p className="text-neutral-dark">
              Desa Pulau Atuka menerima penghargaan sebagai Desa Terbaik Tingkat Provinsi Papua 
              Tengah dalam kategori Desa Wisata tahun 2022.
            </p>
          </div>
          <div className="border-l-4 border-accent pl-4">
            <h3 className="font-medium text-lg text-primary-dark">Juara I Lomba Desa Sehat 2020</h3>
            <p className="text-neutral-dark">
              Berhasil menjadi juara pertama dalam Lomba Desa Sehat tingkat kabupaten berkat program 
              sanitasi dan kesehatan masyarakat yang inovatif.
            </p>
          </div>
          <div className="border-l-4 border-accent pl-4">
            <h3 className="font-medium text-lg text-primary-dark">Penghargaan Pelestarian Budaya 2019</h3>
            <p className="text-neutral-dark">
              Menerima penghargaan dari Kementerian Pendidikan dan Kebudayaan atas upaya pelestarian 
              budaya dan tradisi lokal.
            </p>
          </div>
          <div className="border-l-4 border-accent pl-4">
            <h3 className="font-medium text-lg text-primary-dark">Peningkatan Ekonomi Lokal 2018</h3>
            <p className="text-neutral-dark">
              Diakui oleh Pemerintah Provinsi sebagai desa dengan pertumbuhan ekonomi tertinggi 
              berkat pengembangan sektor perikanan dan pariwisata.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}