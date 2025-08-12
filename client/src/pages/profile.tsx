import { useQuery } from "@tanstack/react-query";
import { LeaderCard } from "../components/ui/leader-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Leader, VillageData, RTDemographics } from "../../../shared/schema";

export default function ProfilePage() {
  const { data: leaders, isLoading: leadersLoading } = useQuery<Leader[]>({
    queryKey: ['/api/leaders']
  });

  // Fetch village data from database
  const { data: villageData, isLoading: villageLoading, error: villageError } = useQuery<VillageData[]>({
    queryKey: ['/api/village-data'],
  });

  // Fetch RT demographics data
  const { data: rtData, isLoading: rtLoading } = useQuery<RTDemographics[]>({
    queryKey: ['/api/rt-demographics'],
  });

  console.log('Village Data:', villageData);
  console.log('RT Data:', rtData);
  console.log('Village Loading:', villageLoading);
  console.log('Village Error:', villageError);

  // Helper function to get data by category and subcategory
  const getDataByCategory = (category: string, subCategory?: string) => {
    if (!villageData) return [];
    return villageData.filter(item => {
      const matchesCategory = item.category === category;
      const matchesSubCategory = subCategory ? item.sub_category === subCategory : true;
      return matchesCategory && matchesSubCategory;
    });
  };

  // Helper function to get specific data value
  const getDataValue = (category: string, subCategory: string, dataKey: string) => {
    const data = villageData?.find(item => 
      item.category === category && 
      item.sub_category === subCategory && 
      item.dataKey === dataKey
    );
    return data?.dataValue || null;
  };

  // Helper function to check if data exists
  const hasData = (category: string, subCategory?: string) => {
    if (!villageData) return false;
    return villageData.some(item => {
      const matchesCategory = item.category === category;
      const matchesSubCategory = subCategory ? item.sub_category === subCategory : true;
      return matchesCategory && matchesSubCategory;
    });
  };

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Profil Desa Kampung Atuka</h1>
      
      {/* Debug Information */}
      {process.env.NODE_ENV === 'development' && (
        <div className="bg-gray-100 p-4 rounded-lg mb-6">
          <h3 className="font-bold mb-2">Debug Info:</h3>
          <p>Village Data Loading: {villageLoading ? 'Yes' : 'No'}</p>
          <p>Village Data Count: {villageData?.length || 0}</p>
          <p>RT Data Count: {rtData?.length || 0}</p>
          {villageError && <p className="text-red-600">Error: {villageError.message}</p>}
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Kampung Atuka adalah sebuah kampung yang berada di Kampung Atuka, Distrik Mimika Tengah, Mimika, Papua Tengah. 
          Kampung ini memiliki keindahan alam yang mengagumkan, kekayaan budaya yang beragam, dan 
          masyarakat yang ramah. Halaman ini menyajikan informasi tentang sejarah, visi misi, 
          struktur pemerintahan, dan berbagai aspek penting tentang kampung kami.
        </p>
      </div>
      
      <Tabs defaultValue="sejarah" className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          <TabsTrigger value="sejarah" className="px-6">
            Sejarah
          </TabsTrigger>
          <TabsTrigger value="demografis" className="px-6">
            Demografis
          </TabsTrigger>
          <TabsTrigger value="ekonomi" className="px-6">
            Ekonomi
          </TabsTrigger>
          <TabsTrigger value="pendidikan" className="px-6">
            Pendidikan
          </TabsTrigger>
          <TabsTrigger value="kesehatan" className="px-6">
            Kesehatan
          </TabsTrigger>
          <TabsTrigger value="infrastruktur" className="px-6">
            Infrastruktur
          </TabsTrigger>
          <TabsTrigger value="budaya" className="px-6">
            Budaya & Adat
          </TabsTrigger>
        </TabsList>
        
        <TabsContent value="sejarah" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Sejarah Kampung Atuka</h2>
          <div className="mb-6">
            <img 
              src="https://res.cloudinary.com/ddu1lr0px/image/upload/v1753370516/IMG_20250709_163223_o9stiv.jpg" 
              alt="Foto sejarah Desa Kampung Atuka" 
              className="w-full max-w-lg h-48 mx-auto object-cover rounded-lg mb-4"
            />
          </div>
          <div className="space-y-4 text-neutral-dark">
            <p>
              Kampung Atuka memiliki sejarah panjang yang dimulai pada abad ke-18 ketika sekelompok 
              nelayan dari suku Kamoro pertama kali menetap di wilayah ini. Nama "Atuka" berasal dari 
              bahasa lokal yang berarti "tanah yang diberkati" atau "tempat berlimpah".
            </p>
            <p>
              Pada tahun 1930-an, desa ini mulai berkembang dengan kedatangan misionaris Belanda yang 
              membawa pendidikan dan pelayanan kesehatan. Setelah integrasi Papua ke Indonesia pada 
              tahun 1969, Kampung Atuka secara resmi menjadi bagian dari Republik Indonesia.
            </p>
            <p>
              Selama dekade 1980-an, desa ini mengalami pertumbuhan ekonomi yang signifikan dengan 
              pengembangan sektor perikanan dan pertanian. Pada tahun 2010, Kampung Atuka ditetapkan 
              sebagai desa wisata oleh Pemerintah Provinsi Papua, yang membuka peluang baru bagi 
              pertumbuhan ekonomi lokal.
            </p>
            <p>
              Meskipun menghadapi berbagai tantangan, termasuk bencana alam dan perubahan sosial, 
              masyarakat Kampung Atuka telah menunjukkan ketangguhan luar biasa dalam mempertahankan 
              identitas budaya mereka sambil beradaptasi dengan perkembangan modern.
            </p>
          </div>
        </TabsContent>
        
        <TabsContent value="demografis" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Demografis Kampung Atuka</h2>
          
          {villageLoading ? (
            <div className="text-center py-8">
              <p>Memuat data demografis...</p>
            </div>
          ) : !hasData('demografis') && (!rtData || rtData.length === 0) ? (
            <div className="text-center py-8 text-gray-500">
              <p>Data demografis belum tersedia. Silakan tambahkan data melalui panel admin.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h3 className="text-xl font-semibold text-green-600 mb-4">Penduduk & Keluarga</h3>
                <div className="space-y-4 text-neutral-dark">
                  {hasData('demografis', 'populasi') && (
                    <p>
                      Kampung Atuka memiliki {getDataValue('demografis', 'populasi', 'total_penduduk') && `populasi sebanyak ${getDataValue('demografis', 'populasi', 'total_penduduk')} jiwa`}
                      {getDataValue('demografis', 'populasi', 'total_kk') && ` yang terdiri dari ${getDataValue('demografis', 'populasi', 'total_kk')} kepala keluarga`}.
                      {getDataValue('demografis', 'populasi', 'kepadatan') && ` Kepadatan penduduk rata-rata adalah ${getDataValue('demografis', 'populasi', 'kepadatan')} jiwa per kilometer persegi.`}
                    </p>
                  )}
                  
                  {hasData('demografis', 'gender') && (
                    <>
                      <p><strong>Distribusi Gender:</strong></p>
                      <ul className="list-disc pl-5 space-y-1">
                        {getDataValue('demografis', 'gender', 'laki_laki') && (
                          <li>Laki-laki: {getDataValue('demografis', 'gender', 'laki_laki')} jiwa
                            {getDataValue('demografis', 'gender', 'persentase_laki_laki') && ` (${getDataValue('demografis', 'gender', 'persentase_laki_laki')})`}
                          </li>
                        )}
                        {getDataValue('demografis', 'gender', 'perempuan') && (
                          <li>Perempuan: {getDataValue('demografis', 'gender', 'perempuan')} jiwa
                            {getDataValue('demografis', 'gender', 'persentase_perempuan') && ` (${getDataValue('demografis', 'gender', 'persentase_perempuan')})`}
                          </li>
                        )}
                      </ul>
                    </>
                  )}

                  {(rtData && rtData.length > 0) && (
                    <>
                      <p><strong>Distribusi per RT:</strong></p>
                      <ul className="list-disc pl-5 space-y-1">
                        {rtData.map((rt) => (
                          <li key={rt.id}>RT {rt.rtNumber}: {rt.jumlahKK} Kartu Keluarga</li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>
              </div>
              
              <div>
                <h3 className="text-xl font-semibold text-red-600 mb-4">Etnis & Bahasa</h3>
                <div className="space-y-4 text-neutral-dark">
                  {hasData('demografis', 'etnis') && (
                    <p>
                      Mayoritas penduduk Kampung Atuka berasal dari 
                      {getDataValue('demografis', 'etnis', 'kamoro') && ` suku Kamoro (${getDataValue('demografis', 'etnis', 'kamoro')})`}
                      {getDataValue('demografis', 'etnis', 'asmat') && ` dan Asmat (${getDataValue('demografis', 'etnis', 'asmat')})`}, 
                      {getDataValue('demografis', 'etnis', 'lainnya') && ` dengan kelompok minoritas dari suku Dani, Amungme, dan pendatang dari berbagai wilayah Indonesia (${getDataValue('demografis', 'etnis', 'lainnya')})`}.
                    </p>
                  )}
                  
                  {hasData('demografis', 'bahasa') && (
                    <>
                      <p><strong>Bahasa:</strong></p>
                      <ul className="list-disc pl-5 space-y-1">
                        {getDataByCategory('demografis', 'bahasa').map((item, index) => (
                          <li key={index}>{item.dataValue}</li>
                        ))}
                      </ul>
                    </>
                  )}
                  
                  {hasData('demografis', 'agama') && (
                    <>
                      <p><strong>Agama:</strong></p>
                      <ul className="list-disc pl-5 space-y-1">
                        {getDataValue('demografis', 'agama', 'kristen_protestan') && (
                          <li>Kristen Protestan: {getDataValue('demografis', 'agama', 'kristen_protestan')}</li>
                        )}
                        {getDataValue('demografis', 'agama', 'katolik') && (
                          <li>Katolik: {getDataValue('demografis', 'agama', 'katolik')}</li>
                        )}
                        {getDataValue('demografis', 'agama', 'islam') && (
                          <li>Islam: {getDataValue('demografis', 'agama', 'islam')}</li>
                        )}
                        {getDataValue('demografis', 'agama', 'lainnya') && (
                          <li>Kepercayaan tradisional & lainnya: {getDataValue('demografis', 'agama', 'lainnya')}</li>
                        )}
                      </ul>
                    </>
                  )}
                </div>
              </div>
            </div>
          )}
        </TabsContent>
        
        <TabsContent value="ekonomi" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Ekonomi Kampung Atuka</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-4">Mata Pencaharian</h3>
              <div className="space-y-4 text-neutral-dark">
                {hasData('ekonomi', 'deskripsi') && (
                  <p>
                    {getDataValue('ekonomi', 'deskripsi', 'umum') || 'Ekonomi Kampung Atuka sebagian besar bergantung pada sektor perikanan, pertanian, dan kerajinan. Dalam beberapa tahun terakhir, sektor pariwisata dan UMKM mengalami pertumbuhan yang signifikan.'}
                  </p>
                )}
                
                {hasData('ekonomi', 'mata_pencaharian') && (
                  <>
                    <p><strong>Distribusi Mata Pencaharian:</strong></p>
                    <ul className="list-disc pl-5 space-y-1">
                      {getDataValue('ekonomi', 'mata_pencaharian', 'nelayan') && (
                        <li>Nelayan: {getDataValue('ekonomi', 'mata_pencaharian', 'nelayan')}</li>
                      )}
                      {getDataValue('ekonomi', 'mata_pencaharian', 'petani') && (
                        <li>Petani: {getDataValue('ekonomi', 'mata_pencaharian', 'petani')}</li>
                      )}
                      {getDataValue('ekonomi', 'mata_pencaharian', 'pengrajin') && (
                        <li>Pengrajin: {getDataValue('ekonomi', 'mata_pencaharian', 'pengrajin')}</li>
                      )}
                      {getDataValue('ekonomi', 'mata_pencaharian', 'jasa_perdagangan') && (
                        <li>Jasa/Perdagangan: {getDataValue('ekonomi', 'mata_pencaharian', 'jasa_perdagangan')}</li>
                      )}
                      {getDataValue('ekonomi', 'mata_pencaharian', 'pns_pegawai') && (
                        <li>PNS/Pegawai: {getDataValue('ekonomi', 'mata_pencaharian', 'pns_pegawai')}</li>
                      )}
                      {getDataValue('ekonomi', 'mata_pencaharian', 'lainnya') && (
                        <li>Lainnya: {getDataValue('ekonomi', 'mata_pencaharian', 'lainnya')}</li>
                      )}
                    </ul>
                  </>
                )}
                
                {hasData('ekonomi', 'umkm') && (
                  <>
                    <p><strong>UMKM & Usaha:</strong></p>
                    <ul className="list-disc pl-5 space-y-1">
                      {getDataValue('ekonomi', 'umkm', 'usaha_mikro_kecil') && (
                        <li>Usaha Mikro atau Kecil: {getDataValue('ekonomi', 'umkm', 'usaha_mikro_kecil')} unit</li>
                      )}
                      {getDataValue('ekonomi', 'umkm', 'koperasi') && (
                        <li>Koperasi: {getDataValue('ekonomi', 'umkm', 'koperasi')} unit</li>
                      )}
                    </ul>
                  </>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-red-600 mb-4">Potensi Ekonomi</h3>
              <div className="space-y-4 text-neutral-dark">
                {getDataValue('ekonomi', 'potensi', 'perikanan') && (
                  <p><strong>Perikanan:</strong> {getDataValue('ekonomi', 'potensi', 'perikanan')}</p>
                )}
                {getDataValue('ekonomi', 'potensi', 'pertanian') && (
                  <p><strong>Pertanian:</strong> {getDataValue('ekonomi', 'potensi', 'pertanian')}</p>
                )}
                {getDataValue('ekonomi', 'potensi', 'pariwisata') && (
                  <p><strong>Pariwisata:</strong> {getDataValue('ekonomi', 'potensi', 'pariwisata')}</p>
                )}
                {getDataValue('ekonomi', 'potensi', 'kerajinan') && (
                  <p><strong>Kerajinan tangan:</strong> {getDataValue('ekonomi', 'potensi', 'kerajinan')}</p>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="pendidikan" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Pendidikan Kampung Atuka</h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-blue-600 mb-4">Fasilitas Pendidikan</h3>
              <div className="space-y-4 text-neutral-dark">
                {getDataValue('pendidikan', 'fasilitas', 'sd') && (
                  <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                    <h4 className="font-semibold text-blue-800 mb-2">Sekolah Dasar</h4>
                    <p>Terdapat {getDataValue('pendidikan', 'fasilitas', 'sd')} sekolah dasar
                      {getDataValue('pendidikan', 'nama_sekolah', 'sd_detail') && `, ${getDataValue('pendidikan', 'nama_sekolah', 'sd_detail')}`}
                    </p>
                  </div>
                )}
                
                {getDataValue('pendidikan', 'fasilitas', 'smp') && (
                  <div className="bg-green-50 p-4 rounded-lg border border-green-200">
                    <h4 className="font-semibold text-green-800 mb-2">Sekolah Menengah</h4>
                    <p>Terdapat {getDataValue('pendidikan', 'fasilitas', 'smp')} sekolah
                      {getDataValue('pendidikan', 'nama_sekolah', 'smp_detail') && ` yaitu ${getDataValue('pendidikan', 'nama_sekolah', 'smp_detail')}`}
                    </p>
                  </div>
                )}
                
                {getDataValue('pendidikan', 'fasilitas', 'tk') && (
                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <h4 className="font-semibold text-yellow-800 mb-2">PAUD/TK</h4>
                    <p>Terdapat {getDataValue('pendidikan', 'fasilitas', 'tk')} Taman Kanak Kanak
                      {getDataValue('pendidikan', 'nama_sekolah', 'tk_detail') && ` yaitu ${getDataValue('pendidikan', 'nama_sekolah', 'tk_detail')}`}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="kesehatan" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Kesehatan Kampung Atuka</h2>
          <div className="grid grid-cols-1 md:grid-cols-1 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-red-600 mb-4">Fasilitas Kesehatan</h3>
              <div className="space-y-4 text-neutral-dark">
                {getDataValue('kesehatan', 'fasilitas', 'puskesmas') && (
                  <div className="bg-red-50 p-4 rounded-lg border border-red-200">
                    <h4 className="font-semibold text-red-800 mb-2">Puskesmas</h4>
                    <p>Terdapat {getDataValue('kesehatan', 'fasilitas', 'puskesmas')} puskesmas di Kampung Atuka</p>
                  </div>
                )}
                
                {getDataValue('kesehatan', 'jadwal', 'posyandu') && (
                  <div className="bg-pink-50 p-4 rounded-lg border border-pink-200">
                    <h4 className="font-semibold text-pink-800 mb-2">Posyandu</h4>
                    <p>Diadakan setiap bulan setiap tanggal {getDataValue('kesehatan', 'jadwal', 'posyandu')}</p>
                  </div>
                )}
                
                {getDataValue('kesehatan', 'fasilitas', 'bidan') && (
                  <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
                    <h4 className="font-semibold text-purple-800 mb-2">Bidan Desa</h4>
                    <p>{getDataValue('kesehatan', 'fasilitas', 'bidan')} bidan desa melayani kesehatan ibu dan anak</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="infrastruktur" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Infrastruktur Kampung Atuka</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-4">Akses Dasar</h3>
              <div className="space-y-4 text-neutral-dark">
                {getDataValue('infrastruktur', 'akses_dasar', 'air_bersih') && (
                  <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                    <span className="font-medium">Akses Air Bersih</span>
                    <span className="font-bold text-green-700">{getDataValue('infrastruktur', 'akses_dasar', 'air_bersih')}</span>
                  </div>
                )}
                
                {getDataValue('infrastruktur', 'akses_dasar', 'listrik') && (
                  <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                    <span className="font-medium">Akses Listrik</span>
                    <span className="font-bold text-blue-700">{getDataValue('infrastruktur', 'akses_dasar', 'listrik')}</span>
                  </div>
                )}
                
                {getDataValue('infrastruktur', 'akses_dasar', 'sanitasi') && (
                  <div className="flex justify-between items-center p-3 bg-yellow-50 rounded-lg">
                    <span className="font-medium">Sanitasi Layak</span>
                    <span className="font-bold text-yellow-700">{getDataValue('infrastruktur', 'akses_dasar', 'sanitasi')}</span>
                  </div>
                )}
              </div>
            </div>
            
            <div>
              <h3 className="text-xl font-semibold text-blue-600 mb-4">Komunikasi & Transportasi</h3>
              <div className="space-y-4 text-neutral-dark">
                {getDataValue('infrastruktur', 'komunikasi', 'internet') && (
                  <div className="flex justify-between items-center p-3 bg-indigo-50 rounded-lg">
                    <span className="font-medium">Akses Internet</span>
                    <span className="font-bold text-indigo-700">{getDataValue('infrastruktur', 'komunikasi', 'internet')}</span>
                  </div>
                )}
                
                {getDataValue('infrastruktur', 'transportasi', 'dermaga') && (
                  <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                    <h4 className="font-semibold text-gray-800 mb-2">Dermaga</h4>
                    <p>Terdapat {getDataValue('infrastruktur', 'transportasi', 'dermaga')} dermaga untuk transportasi air</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </TabsContent>
        
        <TabsContent value="budaya" className="p-6 bg-white rounded-lg shadow">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Budaya dan Adat Istiadat</h2>
          <div className="mb-6">
            <img 
              src="https://res.cloudinary.com/ddu1lr0px/image/upload/v1747220090/sejumlah-peserta-menampilkan-tarian-adat-papua-sambil-memukul-tifa_221024215024-171_zki2jq.jpg" 
              alt="Festival budaya tradisional" 
              className="w-full h-full object-cover rounded-lg mb-4"
            />
            <p className="text-sm text-neutral-dark/70 italic text-center">
              Festival budaya tradisional tahunan di Desa Kampung Atuka
            </p>
          </div>
          
          <div className="space-y-6 text-neutral-dark">
            <div>
              <h3 className="text-xl font-semibold text-green-600 mb-2">Tradisi dan Upacara</h3>
              <p>
                Masyarakat Kampung Atuka memiliki berbagai tradisi dan upacara adat yang masih 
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
              <h3 className="text-xl font-semibold text-red-600 mb-2">Seni dan Kerajinan</h3>
              <p>
                Kampung Atuka terkenal dengan berbagai bentuk seni dan kerajinan tangan yang 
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
              <h3 className="text-xl font-semibold text-yellow-600 mb-2">Makanan Tradisional</h3>
              <p>
                Kuliner Kampung Atuka mencerminkan kekayaan sumber daya alam sekitar, dengan 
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
            />
          ))}
        </div>
      </div>
    </div>
  );
}