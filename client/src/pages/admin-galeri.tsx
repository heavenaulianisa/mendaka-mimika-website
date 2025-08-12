import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "../components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "../components/ui/card";
import { useToast } from "../hooks/use-toast";

// Tambahkan tipe untuk data galeri
interface GalleryImage {
  id: number | null;
  imageUrl: string;
  title: string;
  category: string;
}

export default function AdminGaleri() {
  const { toast } = useToast();
  const [gallery, setGallery] = useState<GalleryImage[]>([]);
  const [galleryData, setGalleryData] = useState<GalleryImage>({
    id: null,
    imageUrl: '',
    title: '',
    category: '',
  });
  const [showForm, setShowForm] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Ambil data galeri dari API
  const fetchGallery = async () => {
    try {
      const res = await fetch('/api/gallery');
      if (!res.ok) throw new Error('Gagal mengambil data galeri');
      const data = await res.json();
      setGallery(data);
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Gagal mengambil data galeri';
      setErrorMessage(errorMsg);
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchGallery();
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setGalleryData({ ...galleryData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validasi
    if (!galleryData.title || !galleryData.imageUrl || !galleryData.category) {
      setErrorMessage('❌ Semua field wajib diisi!');
      toast({ title: "Gagal", description: "Semua field wajib diisi!", variant: "destructive" });
      return;
    }
    
    // Validasi URL gambar
    try {
      new URL(galleryData.imageUrl);
    } catch {
      setErrorMessage('❌ URL gambar tidak valid!');
      toast({ title: "Gagal", description: "URL gambar tidak valid!", variant: "destructive" });
      return;
    }

    const method = galleryData.id ? 'PUT' : 'POST';
    const url = galleryData.id 
      ? `/api/gallery/${galleryData.id}` 
      : '/api/gallery';

    try {
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(galleryData),
      });
      
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Gagal menyimpan gambar');
      }
      
      setSuccessMessage(galleryData.id ? '✅ Gambar berhasil diperbarui!' : '✅ Gambar berhasil ditambahkan!');
      setErrorMessage('');
      toast({ title: "Berhasil", description: galleryData.id ? "Gambar berhasil diperbarui!" : "Gambar berhasil ditambahkan!", variant: "default" });
      resetForm();
      fetchGallery();
    } catch (error) {
      const errorMsg = '❌ ' + (error instanceof Error ? error.message : 'Terjadi kesalahan');
      setErrorMessage(errorMsg);
      setSuccessMessage('');
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setGalleryData({ id: null, imageUrl: '', title: '', category: '' });
    setShowForm(false);
  };

  const handleEdit = (image: GalleryImage) => {
    setGalleryData(image);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Apakah Anda yakin ingin menghapus gambar ini?')) return;
    
    try {
      const res = await fetch(`/api/gallery/${id}`, {
        method: 'DELETE',
      });
      
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || 'Gagal menghapus gambar');
      }
      
      setSuccessMessage('✅ Gambar berhasil dihapus!');
      setErrorMessage('');
      toast({ title: "Berhasil", description: "Gambar berhasil dihapus!", variant: "default" });
      fetchGallery();
    } catch (error) {
      const errorMsg = '❌ ' + (error instanceof Error ? error.message : 'Terjadi kesalahan');
      setErrorMessage(errorMsg);
      setSuccessMessage('');
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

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
          <Link href="/admin/leaders" className="hover:text-blue-200 transition-colors">Pemimpin</Link>
        </div>
      </nav>

      {/* Konten Utama */}
      <div className="max-w-6xl mx-auto mt-12 px-4 sm:px-6 lg:px-8">
        <Card className="shadow-xl border border-gray-200 rounded-lg overflow-hidden">
          <CardHeader className="bg-blue-50 border-b">
            <CardTitle className="text-2xl text-gray-800">Kelola Galeri</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {!showForm ? (
              <>
                <Button onClick={() => setShowForm(true)} className="mb-6 bg-blue-500 hover:bg-blue-50 text-white">
                  + Tambah Gambar
                </Button>

                {errorMessage && <p className="mt-2 text-red-600">{errorMessage}</p>}
                {successMessage && <p className="mt-2 text-green-600">{successMessage}</p>}

                {/* Tabel Galeri */}
                <div className="overflow-x-auto rounded-md shadow-sm">
                  <table className="min-w-full table-auto text-left border-collapse">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-3">Judul</th>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">URL Gambar</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {gallery.map((img: GalleryImage) => (
                        <tr key={img.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium">{img.title}</td>
                          <td className="px-4 py-3">{img.category}</td>
                          <td className="px-4 py-3">
                            <a href={img.imageUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                              {img.imageUrl}
                            </a>
                          </td>
                          <td className="px-4 py-3 space-x-2">
                            <Button 
                              size="sm" 
                              className="bg-yellow-400 hover:bg-yellow-500 text-black"
                              onClick={() => handleEdit(img)}
                            >
                              Edit
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleDelete(img.id!)}
                            >
                              Hapus
                            </Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                <h3 className="text-lg font-semibold mb-4">
                  {galleryData.id ? 'Edit Gambar' : 'Tambah Gambar Baru'}
                </h3>

                {/* Input Fields */}
                {(["imageUrl", "title"] as (keyof Omit<GalleryImage, 'id'>)[]).map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {field.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                    </label>
                    <input
                      name={field}
                      value={galleryData[field] ?? ''}
                      onChange={handleChange}
                      className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                      required
                    />
                  </div>
                ))}

                {/* Category Dropdown */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">
                    Kategori
                  </label>
                  <select
                    name="category"
                    value={galleryData.category}
                    onChange={handleChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="Alam">Alam</option>
                    <option value="Budaya">Budaya</option>
                    <option value="Masyarakat">Masyarakat</option>
                    <option value="Wisata">Wisata</option>
                    <option value="Fasilitas">Fasilitas</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white flex-1">
                    {galleryData.id ? 'Perbarui Gambar' : 'Simpan Gambar'}
                  </Button>
                  <Button type="button" variant="secondary" onClick={resetForm} className="flex-1">
                    Batal
                  </Button>
                </div>
              </form>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}