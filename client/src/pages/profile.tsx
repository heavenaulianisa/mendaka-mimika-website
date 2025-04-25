import Layout from "@/components/Layout";

export default function ProfilePage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Profil Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Tentang Desa Kami</h2>
        <p className="text-neutral-dark mb-4">
          Desa Pulau Atuka terletak di Kecamatan Mimiki, Papua Tengah, adalah sebuah permata tersembunyi 
          yang kaya akan keindahan alam dan kearifan budaya lokal. Dengan luas wilayah sekitar 27.8 km², 
          desa ini dihuni oleh sekitar 1,250 jiwa yang mayoritas berasal dari suku Kamoro.
        </p>
        <p className="text-neutral-dark mb-4">
          Masyarakat Desa Pulau Atuka sebagian besar bermata pencaharian sebagai nelayan yang memanfaatkan 
          kekayaan laut sekitar pulau. Selain perikanan, pertanian tradisional dan kerajinan tangan juga 
          menjadi sumber pendapatan penting bagi penduduk.
        </p>
        <p className="text-neutral-dark">
          Dalam beberapa tahun terakhir, Desa Pulau Atuka telah mengembangkan potensi pariwisatanya dengan 
          memanfaatkan keindahan alam dan kekayaan budaya yang dimiliki. Hal ini telah memberikan kontribusi 
          positif bagi perekonomian lokal dan pelestarian tradisi budaya.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Visi</h2>
          <p className="text-neutral-dark">
            "Mewujudkan Desa Pulau Atuka yang mandiri, sejahtera, dan berkelanjutan berdasarkan kearifan lokal
            dan sumber daya alam yang dimiliki."
          </p>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Misi</h2>
          <ul className="list-disc pl-5 text-neutral-dark space-y-2">
            <li>Mengembangkan potensi sumber daya alam secara berkelanjutan</li>
            <li>Meningkatkan kualitas pendidikan dan kesehatan masyarakat</li>
            <li>Melestarikan dan mengembangkan nilai-nilai budaya lokal</li>
            <li>Meningkatkan pemberdayaan ekonomi masyarakat</li>
            <li>Mengembangkan infrastruktur desa yang memadai</li>
          </ul>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Sejarah Desa</h2>
        <p className="text-neutral-dark mb-4">
          Desa Pulau Atuka memiliki sejarah panjang yang berawal dari permukiman nelayan suku Kamoro 
          yang telah mendiami pulau ini selama ratusan tahun. Nama "Atuka" berasal dari bahasa lokal 
          yang berarti "Tempat Berkumpul", merujuk pada fungsi pulau ini sebagai tempat pertemuan antar 
          suku di masa lampau.
        </p>
        <p className="text-neutral-dark mb-4">
          Pada era kolonial Belanda, Pulau Atuka menjadi salah satu pos perdagangan kecil yang 
          menghubungkan wilayah pesisir Papua dengan pulau-pulau lain di sekitarnya. Setelah kemerdekaan 
          Indonesia, desa ini secara resmi menjadi bagian dari wilayah administrasi Papua.
        </p>
        <p className="text-neutral-dark">
          Di era modern, Desa Pulau Atuka terus berkembang dengan berbagai program pembangunan yang 
          berfokus pada peningkatan kesejahteraan masyarakat dan pelestarian lingkungan. Meskipun 
          menghadapi berbagai tantangan, semangat gotong royong dan kearifan lokal terus menjadi 
          kekuatan utama dalam pembangunan desa.
        </p>
      </div>
    </div>
  );
}