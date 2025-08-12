import { useState } from 'react';
import { Link } from 'wouter';
import { Menu } from 'lucide-react';
import logo from "../assets/file.svg";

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
          Selamat Datang di Website Resmi Kampung Atuka
        </div>
      </div>
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-3">
          <Link href="/"
           className="flex items-center">
            <img 
              src={logo} 
              alt="Logo Desa Kampung Atuka" 
              className="h-14 w-14 mr-3"
            />
            <div>
              <h1 className="font-heading font-bold text-xl md:text-2xl gradient-text-primary">Kampung Atuka</h1>
              <p className="text-xs md:text-sm text-neutral-dark">Distrik Mimika Tengah, Mimika, Papua Tengah</p>
            </div>
          </Link>
          
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Beranda
            </Link>
            <Link href="/profil" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Profil Desa
            </Link>
            <Link href="/lokasi" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Lokasi
            </Link>
            <Link href="/wisata" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Wisata
            </Link>
            <Link href="/berita" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Berita
            </Link>
            <Link href="/galeri" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Galeri
            </Link>
            <Link href="/data" className="nav-link font-medium text-neutral-dark hover:text-primary transition-colors duration-200 relative">
              Data Desa
            </Link>
            {/* Ganti href dari "/admin" ke "/login" */}
            <Link href="/login" className="bg-yellow-400 text-white px-4 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow duration-300 font-medium">
              Login Admin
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
            <Link 
              href="/" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Beranda
            </Link>
            <Link 
              href="/profil" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Profil Desa
            </Link>
            <Link 
              href="/lokasi" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Lokasi
            </Link>
            <Link 
              href="/wisata" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Wisata
            </Link>
            <Link 
              href="/berita" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Berita
            </Link>
            <Link 
              href="/galeri" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Galeri
            </Link>
            <Link 
              href="/data" 
              className="py-2 px-4 hover:bg-neutral-light rounded-lg font-medium text-neutral-dark hover:text-primary transition-all duration-200"
              onClick={closeMenu}
            >
              Data Desa
            </Link>
            <Link 
              href="/login" 
              className="mt-2 bg-yellow-500 text-white px-4 py-2 rounded-lg text-center shadow-md hover:shadow-lg transition-shadow duration-300 font-medium"
              onClick={closeMenu}
            >
              Login Admin
            </Link>
          </nav>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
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
        `
      }} />
    </header>
  );
}
