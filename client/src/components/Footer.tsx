import { Link } from 'wouter';
import { Facebook, Twitter, Instagram, Youtube, MapPin, Phone, Mail, Clock, Send } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

export default function Footer() {
  return (
    <footer className="bg-neutral-dark text-white pt-16 pb-8 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center mb-4">
              <img 
                src="https://images.unsplash.com/photo-1617137519030-89afcf82a958?auto=format&fit=crop&w=50&h=50&q=80" 
                alt="Logo Desa Pulau Atuka" 
                className="h-12 w-12 rounded-full mr-3"
              />
              <div>
                <h3 className="font-heading font-bold text-xl text-white">Desa Pulau Atuka</h3>
                <p className="text-xs text-gray-400">Mimiki, Papua Tengah</p>
              </div>
            </div>
            <p className="text-gray-300 mb-4">
              Website resmi Desa Pulau Atuka yang menyajikan informasi dan layanan desa untuk masyarakat dan pengunjung.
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
                <Link href="#beranda">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Beranda</a>
                </Link>
              </li>
              <li>
                <Link href="#profil">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Profil Desa</a>
                </Link>
              </li>
              <li>
                <Link href="#lokasi">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Lokasi</a>
                </Link>
              </li>
              <li>
                <Link href="#wisata">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Wisata</a>
                </Link>
              </li>
              <li>
                <Link href="#berita">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Berita</a>
                </Link>
              </li>
              <li>
                <Link href="#galeri">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Galeri</a>
                </Link>
              </li>
              <li>
                <Link href="#data">
                  <a className="text-gray-300 hover:text-accent transition-colors duration-200">Data Desa</a>
                </Link>
              </li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-heading font-bold text-xl mb-4 text-white">Layanan Desa</h3>
            <ul className="space-y-2">
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
                  Administrasi Kependudukan
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
                  Layanan Kesehatan
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
                  Pendidikan
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
                  Program Bantuan
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
                  Pengaduan Masyarakat
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-300 hover:text-accent transition-colors duration-200">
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
                <span className="text-gray-300">
                  Kantor Desa Pulau Atuka, Kecamatan Mimiki, Papua Tengah
                </span>
              </li>
              <li className="flex items-center">
                <Phone className="h-5 w-5 mr-3 text-accent" />
                <span className="text-gray-300">(0123) 456-789</span>
              </li>
              <li className="flex items-center">
                <Mail className="h-5 w-5 mr-3 text-accent" />
                <span className="text-gray-300">info@desapulauatuka.go.id</span>
              </li>
              <li className="flex items-center">
                <Clock className="h-5 w-5 mr-3 text-accent" />
                <span className="text-gray-300">Senin - Jumat: 08:00 - 16:00 WIT</span>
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
        
        <div className="border-t border-gray-700 pt-8 mt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} Pemerintah Desa Pulau Atuka. Hak Cipta Dilindungi.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-accent text-sm transition-colors duration-200">
                Kebijakan Privasi
              </a>
              <a href="#" className="text-gray-400 hover:text-accent text-sm transition-colors duration-200">
                Syarat & Ketentuan
              </a>
              <a href="#" className="text-gray-400 hover:text-accent text-sm transition-colors duration-200">
                Peta Situs
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
