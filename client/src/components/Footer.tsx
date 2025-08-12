import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-[#0A2342] text-white pt-16 pb-8 px-4 shadow-2xl">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://picsum.photos/id/17/50/50" 
                alt="Logo Desa Kampung Atuka" 
                className="h-12 w-12 rounded-full mr-3 border-2 border-accent"
              />
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Kampung Atuka</h3>
                <p className="text-xs text-white opacity-80">Distrik Mimika Tengah, Mimika, Papua Tengah</p>
              </div>
            </div>
            <p className="text-white opacity-90 mb-4">
              Website resmi Kampung Atuka yang menyajikan informasi dan layanan desa untuk masyarakat dan pengunjung.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white hover:text-accent transition-colors duration-200" aria-label="Facebook">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors duration-200" aria-label="Twitter">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors duration-200" aria-label="Instagram">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-white hover:text-accent transition-colors duration-200" aria-label="YouTube">
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-white">Tautan Cepat</h3>
            <ul className="space-y-2">
              <li>
                <Link href="/" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/profil" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Profil Desa
                </Link>
              </li>
              <li>
                <Link href="/lokasi" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Lokasi
                </Link>
              </li>
              <li>
                <Link href="/wisata" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Wisata
                </Link>
              </li>
              <li>
                <Link href="/berita" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Berita
                </Link>
              </li>
              <li>
                <Link href="/galeri" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Galeri
                </Link>
              </li>
              <li>
                <Link href="/data" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Data Desa
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-white">Layanan Desa</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Administrasi Kependudukan
                </a>
              </li>
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Layanan Kesehatan
                </a>
              </li>
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Pendidikan
                </a>
              </li>
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Program Bantuan
                </a>
              </li>
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Pengaduan Masyarakat
                </a>
              </li>
              <li>
                <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 transition-colors duration-200">
                  Informasi Wisata
                </a>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-white">Kontak Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-start">
                <MapPin className="h-5 w-5 mt-1 mr-3 text-accent" />
                <span className="text-white opacity-90">
                  Kantor Desa Kampung Atuka, Distrik Mimika Tengah, Mimika, Papua Tengah
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-accent" />
                <span className="text-white opacity-90">(0123) 456-789</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-accent" />
                <span className="text-white opacity-90">info@kampungpulauatuka.go.id</span>
              </li>
              <li className="flex items-center">
                <Clock className="h-5 w-5 mr-3 text-accent" />
                <span className="text-white opacity-90">Senin - Jumat: 08:00 - 16:00 WIT</span>
              </li>
            </ul>
            
            <div className="mt-6">
              <h4 className="font-medium text-white mb-2">Langganan Berita</h4>
              <div className="flex">
                <Input 
                  type="email" 
                  placeholder="Email Anda" 
                  className="rounded-r-none focus:ring-accent focus:border-accent text-neutral-dark"
                />
                <Button 
                  type="submit" 
                  className="bg-accent hover:bg-accent-light px-4 py-2 rounded-l-none"
                >
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
        
        <div className="border-t border-blue-800 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-white opacity-90 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} KKN-PPM UGM Mendaka Mimika. Hak Cipta Dilindungi.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 text-sm transition-colors duration-200">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 text-sm transition-colors duration-200">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-white opacity-90 hover:text-accent hover:opacity-100 text-sm transition-colors duration-200">
                Peta Situs
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
