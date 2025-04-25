import { useState } from 'react';
import { Link } from 'wouter';
import { Menu } from 'lucide-react';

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
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link href="/">
            <a className="flex items-center">
              <img 
                src="https://images.unsplash.com/photo-1617137519030-89afcf82a958?auto=format&fit=crop&w=50&h=50&q=80" 
                alt="Logo Desa Pulau Atuka" 
                className="h-12 w-12 rounded-full mr-3"
              />
              <div>
                <h1 className="font-heading font-bold text-xl md:text-2xl text-primary">Desa Pulau Atuka</h1>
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
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Beranda
              </a>
            </Link>
            <Link href="#profil">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Profil Desa
              </a>
            </Link>
            <Link href="#lokasi">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Lokasi
              </a>
            </Link>
            <Link href="#wisata">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Wisata
              </a>
            </Link>
            <Link href="#berita">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Berita
              </a>
            </Link>
            <Link href="#galeri">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Galeri
              </a>
            </Link>
            <Link href="#data">
              <a className="py-2 px-4 hover:bg-neutral-light rounded font-medium text-neutral-dark hover:text-primary" onClick={closeMenu}>
                Data Desa
              </a>
            </Link>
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
