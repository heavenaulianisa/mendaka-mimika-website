// src/pages/admin-panel.tsx
import { Link } from "wouter";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "../components/ui/card";

export default function AdminPanel() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-50 to-blue-100 pb-16">
      {/* Navbar */}
      <nav className="bg-blue-500 text-white px-6 py-4 shadow-lg flex items-center justify-between">
        <Link href="/admin" className="text-2xl font-bold tracking-wide hover:opacity-90 transition-opacity">
          Admin Dashboard
        </Link>
        <div className="flex gap-8 items-center text-sm font-medium">
          <Link href="/admin/artikel" className="hover:text-blue-200 transition-colors">Artikel</Link>
          <Link href="/admin/galeri" className="hover:text-blue-200 transition-colors">Galeri</Link>
          <Link href="/admin/wisata" className="hover:text-blue-200 transition-colors">Wisata</Link>
          <Link href="/admin/data" className="hover:text-blue-200 transition-colors">Data</Link>
        </div>
      </nav>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto mt-12 px-4 sm:px-6 lg:px-8">
        <Card className="shadow-xl border border-gray-200 rounded-lg overflow-hidden mb-10">
          <CardHeader className="text-center bg-blue-50 border-b">
            <CardTitle className="text-2xl md:text-3xl font-semibold text-gray-800">
              Selamat Datang di Admin Dashboard
            </CardTitle>
            <CardDescription className="mt-2 text-gray-500">
              Pilih menu di bawah ini untuk mulai mengelola konten website.
            </CardDescription>
          </CardHeader>
        </Card>

        {/* Navigasi Menu Beranda */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/admin/artikel">
            <Card className="border-l-4 border-l-blue-500 hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-xl text-blue-700">Artikel</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Kelola artikel seperti menambah, mengedit, atau menghapus konten artikel.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/galeri">
            <Card className="border-l-4 border-l-green-500 hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-xl text-green-700">Galeri</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Tambahkan foto, edit atau hapus koleksi foto yang ada di galeri.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/wisata">
            <Card className="border-l-4 border-l-yellow-500 hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-xl text-yellow-700">Wisata</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Atur informasi destinasi wisata Kampung Atuka, termasuk deskripsi dan gambar.
                </p>
              </CardContent>
            </Card>
          </Link>

          <Link href="/admin/data">
            <Card className="border-l-4 border-l-purple-500 hover:shadow-md transition-shadow cursor-pointer">
              <CardHeader>
                <CardTitle className="text-xl text-purple-700">Data</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600">
                  Lihat dan kelola data statistik atau informasi lainnya terkait kampung.
                </p>
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  );
}