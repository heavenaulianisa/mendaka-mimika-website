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

// Tambahkan tipe untuk data destinasi wisata
interface TourismSpot {
  id: number | null;
  name: string;
  description: string;
  imageUrl: string;
  category: string;
  location: string;
  isPopular: boolean;
}

export default function AdminWisata() {
  const { toast } = useToast();
  const [wisataData, setWisataData] = useState<TourismSpot>({
    id: null,
    name: "",
    description: "",
    imageUrl: "",
    category: "",
    location: "",
    isPopular: false,
  });
  const [destinations, setDestinations] = useState<TourismSpot[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Ambil data wisata dari API
  const fetchDestinations = async () => {
    try {
      const res = await fetch("/api/tourism-spots");
      if (!res.ok) throw new Error("Gagal memuat destinasi wisata");
      const data = await res.json();
      setDestinations(data);
      setErrorMessage(""); // Clear error jika berhasil
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Gagal memuat destinasi wisata";
      setErrorMessage("❌ " + errorMsg);
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchDestinations();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    setWisataData({
      ...wisataData,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validasi form
    if (!wisataData.name.trim()) {
      setErrorMessage("❌ Nama destinasi wajib diisi!");
      toast({ title: "Gagal", description: "Nama destinasi wajib diisi!", variant: "destructive" });
      return;
    }
    if (!wisataData.description.trim()) {
      setErrorMessage("❌ Deskripsi wajib diisi!");
      toast({ title: "Gagal", description: "Deskripsi wajib diisi!", variant: "destructive" });
      return;
    }
    if (!wisataData.imageUrl.trim()) {
      setErrorMessage("❌ URL gambar wajib diisi!");
      toast({ title: "Gagal", description: "URL gambar wajib diisi!", variant: "destructive" });
      return;
    }
    if (!wisataData.location.trim()) {
      setErrorMessage("❌ Lokasi wajib diisi!");
      toast({ title: "Gagal", description: "Lokasi wajib diisi!", variant: "destructive" });
      return;
    }
    if (!wisataData.category.trim()) {
      setErrorMessage("❌ Kategori wajib diisi!");
      toast({ title: "Gagal", description: "Kategori wajib diisi!", variant: "destructive" });
      return;
    }
    
    // Validasi URL gambar sederhana
    try {
      new URL(wisataData.imageUrl);
    } catch {
      setErrorMessage("❌ URL gambar tidak valid!");
      toast({ title: "Gagal", description: "URL gambar tidak valid!", variant: "destructive" });
      return;
    }

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing
      ? `/api/tourism-spots/${wisataData.id}`
      : "/api/tourism-spots";
    try {
      console.log('Payload yang dikirim:', wisataData); // DEBUG
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(wisataData),
      });
      
      let result: any = {};
      try {
        result = await res.json();
      } catch (jsonErr) {
        // Jika response bukan JSON
        result = { message: await res.text() };
      }
      
      if (!res.ok) {
        // Tampilkan error detail dari backend
        const errorMsg = typeof result === 'object' ? JSON.stringify(result) : String(result);
        throw new Error(result.message || errorMsg || `Gagal ${isEditing ? "memperbarui" : "menyimpan"} destinasi`);
      }
      
      const successMsg = isEditing
        ? "✅ Destinasi wisata berhasil diperbarui!"
        : "✅ Destinasi wisata berhasil ditambahkan!";
      setSuccessMessage(successMsg);
      setErrorMessage("");
      toast({ title: "Berhasil", description: successMsg, variant: "default" });
      resetForm();
      fetchDestinations();
    } catch (error) {
      const errorMessage = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMessage);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus destinasi ini?")) return;
    try {
      const res = await fetch(`/api/tourism-spots/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal menghapus destinasi");
      }
      setSuccessMessage("✅ Destinasi wisata berhasil dihapus!");
      setErrorMessage("");
      toast({ title: "Berhasil", description: "Destinasi wisata berhasil dihapus!", variant: "default" });
      fetchDestinations();
    } catch (error) {
      const errorMessage = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMessage);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const handleEdit = (dest: TourismSpot) => {
    setWisataData(dest);
    setIsEditing(true);
    setShowForm(true);
  };

  const resetForm = () => {
    setWisataData({
      id: null,
      name: "",
      description: "",
      imageUrl: "",
      category: "",
      location: "",
      isPopular: false,
    });
    setIsEditing(false);
    setShowForm(false);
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
            <CardTitle className="text-2xl text-gray-800">Kelola Destinasi Wisata</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {!showForm ? (
              <>
                <Button onClick={() => setShowForm(true)} className="mb-6 bg-blue-500 hover:bg-blue-50 text-white">
                  + Tambah Destinasi
                </Button>

                {errorMessage && <p className="mt-2 text-red-600">{errorMessage}</p>}
                {successMessage && <p className="mt-2 text-green-600">{successMessage}</p>}

                {/* Tabel Destinasi Wisata */}
                <div className="overflow-x-auto rounded-md shadow-sm">
                  <table className="min-w-full table-auto text-left border-collapse">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-3">Nama</th>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">Lokasi</th>
                        <th className="px-4 py-3">Populer</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {destinations.map((dest: TourismSpot) => (
                        <tr key={dest.id!} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium">{dest.name}</td>
                          <td className="px-4 py-3">{dest.category}</td>
                          <td className="px-4 py-3">{dest.location}</td>
                          <td className="px-4 py-3">{dest.isPopular ? "Ya" : "Tidak"}</td>
                          <td className="px-4 py-3 space-x-2">
                            <Button
                              size="sm"
                              className="bg-yellow-400 hover:bg-yellow-500 text-black"
                              onClick={() => handleEdit(dest)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleDelete(dest.id!)}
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
                  {isEditing ? "Edit Destinasi Wisata" : "Tambah Destinasi Baru"}
                </h3>

                {/* Input Fields */}
                {(["name", "location"] as (keyof TourismSpot)[]).map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {field.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                    </label>
                    <input
                      name={field}
                      value={typeof wisataData[field] === 'boolean' ? '' : wisataData[field] ?? ''}
                      onChange={handleInputChange}
                      className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                      required
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-gray-700">Kategori</label>
                  <select
                    name="category"
                    value={wisataData.category}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="Alam">Wisata Alam</option>
                    <option value="Budaya">Wisata Budaya</option>
                    <option value="Pantai">Wisata Pantai</option>
                    <option value="Gunung">Wisata Gunung</option>
                    <option value="Sejarah">Wisata Sejarah</option>
                    <option value="Kuliner">Wisata Kuliner</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                  <textarea
                    name="description"
                    value={wisataData.description}
                    onChange={handleInputChange}
                    rows={4}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">URL Gambar</label>
                  <input
                    name="imageUrl"
                    value={wisataData.imageUrl}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex items-center space-x-2">
                  <input
                    type="checkbox"
                    name="isPopular"
                    id="isPopular"
                    checked={wisataData.isPopular}
                    onChange={handleInputChange}
                    className="rounded text-blue-600 focus:ring-blue-500"
                  />
                  <label htmlFor="isPopular" className="text-gray-700">
                    Jadikan sebagai destinasi populer
                  </label>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white flex-1">
                    {isEditing ? "Perbarui Destinasi" : "Simpan Destinasi"}
                  </Button>
                  <Button
                    type="button"
                    variant="secondary"
                    onClick={resetForm}
                    className="flex-1"
                  >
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