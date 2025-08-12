import { GoogleMap } from "../components/ui/map";
import { VILLAGE_COORDINATES } from "../lib/constants";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export default function LocationPage() {
  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Lokasi Kampung Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Peta Desa</h2>
        <p className="text-neutral-dark mb-6">
          Kampung Atuka terletak di Distrik Mimika Tengah, Kabupaten Mimika, Provinsi Papua Tengah. Lihat lokasi kami di peta 
          di bawah ini dan temukan cara termudah untuk mengunjungi desa kami.
        </p>
        
        <div className="h-[400px] rounded-lg overflow-hidden mb-4">
          <GoogleMap
            center={VILLAGE_COORDINATES}
            zoom={14}
            markers={[
              { position: VILLAGE_COORDINATES, title: "Kampung Atuka" }
            ]}
            height="400px"
          />
        </div>
        <p className="text-sm text-neutral-dark/70 italic">
          Catatan: Anda membutuhkan Google Maps API Key untuk menampilkan peta dengan benar.
        </p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Informasi Kontak</h2>
          <ul className="space-y-4">
            <li className="flex items-start">
              <MapPin className="h-5 w-5 mt-1 mr-3 text-accent" />
              <span className="text-neutral-dark">
                Kantor Kampung Atuka, Distrik Mimika Tengah, Kabupaten Mimika, Provinsi Papua Tengah
              </span>
            </li>
            <li className="flex items-center">
              <Phone className="h-5 w-5 mr-3 text-accent" />
              <span className="text-neutral-dark">(0123) 456-789</span>
            </li>
            <li className="flex items-center">
              <Mail className="h-5 w-5 mr-3 text-accent" />
              <span className="text-neutral-dark">info@kampungatuka.go.id</span>
            </li>
            <li className="flex items-center">
              <Clock className="h-5 w-5 mr-3 text-accent" />
              <span className="text-neutral-dark">Senin - Jumat: 08:00 - 16:00 WIT</span>
            </li>
          </ul>
        </div>
        
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Akses ke Kampung Atuka</h2>
          <div className="space-y-4">
            <div>
              <h3 className="font-semibold text-lg text-primary-dark mb-2">Dari Kota Mimika</h3>
              <p className="text-neutral-dark">
                Perjalanan darat sejauh 45 km menggunakan kendaraan umum atau pribadi (sekitar 1 jam), 
                dilanjutkan dengan perjalanan perahu motor selama 30 menit.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary-dark mb-2">Dari Bandara Terdekat</h3>
              <p className="text-neutral-dark">
                Dari Bandara Mozes Kilangin di Timika, perjalanan darat sejauh 60 km (sekitar 1,5 jam),
                dilanjutkan dengan perjalanan perahu motor selama 30 menit.
              </p>
            </div>
            <div>
              <h3 className="font-semibold text-lg text-primary-dark mb-2">Transportasi Laut</h3>
              <p className="text-neutral-dark">
                Kapal ferry reguler tersedia dari pelabuhan Mimika dua kali seminggu 
                (Selasa dan Jumat) dengan waktu tempuh sekitar 45 menit.
              </p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="bg-white rounded-lg shadow-md p-6">
        <h2 className="text-2xl font-semibold mb-4 text-primary">Informasi Penting untuk Pengunjung</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Akomodasi</h3>
            <p className="text-neutral-dark">
              Homestay milik warga tersedia dengan harga mulai dari Rp 200.000 per malam. 
              Pemesanan sebaiknya dilakukan minimal 3 hari sebelum kedatangan melalui kantor desa.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Keamanan</h3>
            <p className="text-neutral-dark">
              Kampung Atuka adalah daerah yang aman untuk dikunjungi. Pos keamanan desa beroperasi 
              24 jam dan dapat dihubungi di nomor (0123) 456-780.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Fasilitas Kesehatan</h3>
            <p className="text-neutral-dark">
              Pusat Kesehatan Masyarakat (Puskesmas) terletak di pusat desa dengan tenaga medis 
              yang siap membantu setiap hari kerja dari pukul 08:00 - 16:00 WIT.
            </p>
          </div>
          <div>
            <h3 className="font-semibold text-lg text-primary-dark mb-2">Mata Uang & Pembayaran</h3>
            <p className="text-neutral-dark">
              Tidak ada ATM di desa. Sebaiknya membawa uang tunai secukupnya. Sebagian besar transaksi 
              menggunakan tunai, meskipun beberapa warung sudah menerima pembayaran digital.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}