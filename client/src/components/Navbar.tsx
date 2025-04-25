import { useState } from 'react';
import { Link } from 'wouter';
import { Menu } from 'lucide-react';
import logo from '../assets/logo.svg';

export default function Navbar() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="bg-gradient-to-r from-primary to-primary-light text-white py-1 px-4 text-center text-sm">
        <div className="container mx-auto">
          Selamat Datang di Website Resmi Desa Pulau Atuka
        </div>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link href="/">
            <a className="flex items-center">
              <img 
                src={logo} 
                alt="Logo Desa Pulau Atuka" 
                className="h-14 w-14 mr-3"
              />
              <div>
                <h1 className="font-heading font-bold text-xl md:text-2xl gradient-text-primary">Desa Pulau Atuka</h1>
                <p className="text-xs md:text-sm text-neutral-dark">Mimiki, Papua Tengah</p>
              </div>
            </a>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#beranda">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Beranda
              </a>
            </Link>
            <Link href="#profil">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Profil Desa
              </a>
            </Link>
            <Link href="#lokasi">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Lokasi
              </a>
            </Link>
            <Link href="#wisata">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Wisata
              </a>
            </Link>
            <Link href="#berita">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Berita
              </a>
            </Link>
            <Link href="#galeri">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Galeri
              </a>
            </Link>
            <Link href="#data">
              <a className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
                Data Desa
              </a>
            </Link>
            <a href="#" className="bg-gradient-to-r from-accent to-accent-light text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 font-medium">
              Login Admin
            </a>
          </nav>
          
          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-neutral-dark p-2 focus:outline-none"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            <Menu className="h-6 w-6" />
          </button>
        </div>
        
        {/* Mobile Navigation */}
        <div className={`md:hidden pb-4 ${isMenuOpen ? 'block' : 'hidden'}`}>
          <nav className="flex flex-col space-y-3">
            <Link href="#beranda">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Beranda
              </a>
            </Link>
            <Link href="#profil">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Profil Desa
              </a>
            </Link>
            <Link href="#lokasi">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Lokasi
              </a>
            </Link>
            <Link href="#wisata">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Wisata
              </a>
            </Link>
            <Link href="#berita">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Berita
              </a>
            </Link>
            <Link href="#galeri">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Galeri
              </a>
            </Link>
            <Link href="#data">
              <a className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200" onClick={closeMenu}>
                Data Desa
              </a>
            </Link>
            <a href="#" className="mt-2 bg-gradient-to-r from-accent to-accent-light text-white px-4 py-2 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow duration-300 font-medium">
              Login Admin
            </a>
          </nav>
        </div>
      </div>

      <style jsx>{`
        .nav-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          left: 0;
          background-color: #F39C12;
          transition: width 0.3s ease;
        }
        
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
    </header>
  );
}
