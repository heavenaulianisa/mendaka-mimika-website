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

interface VillageDataItem {
  id: number | null;
  category: string;
  sub_category: string;
  dataKey: string;
  dataValue: string;
  type: string;
}

interface DataFormState {
  id: number | null;
  category: string;
  sub_category: string;
  dataKey: string;
  dataValue: string;
  type: string;
}

export default function AdminData() {
  const { toast } = useToast();
  const [dataForm, setDataForm] = useState<DataFormState>({
    id: null,
    category: "",
    sub_category: "",
    dataKey: "",
    dataValue: "",
    type: "text",
  });
  const [villageData, setVillageData] = useState<VillageDataItem[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Ambil data desa dari API
  const fetchData = async () => {
    try {
      const res = await fetch("/api/village-data");
      if (!res.ok) throw new Error("Gagal memuat data desa");
      const data = await res.json();
      setVillageData(data);
      setErrorMessage(""); // Clear error jika berhasil
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Gagal memuat data desa";
      setErrorMessage("❌ " + errorMsg);
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setDataForm({ ...dataForm, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validasi
    if (!dataForm.category || !dataForm.sub_category || !dataForm.dataKey || !dataForm.dataValue) {
      setErrorMessage("❌ Semua field wajib diisi!");
      toast({ title: "Gagal", description: "Semua field wajib diisi!", variant: "destructive" });
      return;
    }

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing 
      ? `/api/village-data/${dataForm.id}` 
      : "/api/village-data";

    try {
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(dataForm),
      });

      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal menyimpan data");
      }

      const successMsg = isEditing 
        ? "✅ Data berhasil diperbarui!" 
        : "✅ Data berhasil ditambahkan!";
      setSuccessMessage(successMsg);
      setErrorMessage("");
      toast({ title: "Berhasil", description: successMsg, variant: "default" });
      resetForm();
      fetchData();
    } catch (error) {
      const errorMsg = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMsg);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setDataForm({ 
      id: null, 
      category: "", 
      sub_category: "", 
      dataKey: "", 
      dataValue: "", 
      type: "text" 
    });
    setIsEditing(false);
    setShowForm(false);
  };

  const handleEdit = (item: VillageDataItem) => {
    setDataForm(item);
    setIsEditing(true);
    setShowForm(true);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus data ini?")) return;
    
    try {
      const res = await fetch(`/api/village-data/${id}`, {
        method: "DELETE",
      });
      
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal menghapus data");
      }
      
      setSuccessMessage("✅ Data berhasil dihapus!");
      setErrorMessage("");
      toast({ title: "Berhasil", description: "Data berhasil dihapus!", variant: "default" });
      fetchData();
    } catch (error) {
      const errorMsg = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMsg);
      setSuccessMessage("");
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
            <CardTitle className="text-2xl text-gray-800">Kelola Data Desa</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {!showForm ? (
              <>
                <Button onClick={() => setShowForm(true)} className="mb-6 bg-blue-500 hover:bg-blue-50 text-white">
                  + Tambah Data
                </Button>

                {errorMessage && <p className="mt-2 text-red-600">{errorMessage}</p>}
                {successMessage && <p className="mt-2 text-green-600">{successMessage}</p>}

                {/* Tabel Data Desa */}
                <div className="overflow-x-auto rounded-md shadow-sm">
                  <table className="min-w-full table-auto text-left border-collapse">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">Sub Kategori</th>
                        <th className="px-4 py-3">Nama Data</th>
                        <th className="px-4 py-3">Nilai</th>
                        <th className="px-4 py-3">Jenis</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {villageData.map((item: VillageDataItem) => (
                        <tr key={item.id!} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium capitalize">{item.category}</td>
                          <td className="px-4 py-3 capitalize">{item.sub_category}</td>
                          <td className="px-4 py-3">{item.dataKey}</td>
                          <td className="px-4 py-3">{item.dataValue}</td>
                          <td className="px-4 py-3 capitalize">{item.type}</td>
                          <td className="px-4 py-3 space-x-2">
                            <Button 
                              size="sm" 
                              className="bg-yellow-400 hover:bg-yellow-500 text-black"
                              onClick={() => handleEdit(item)}
                            >
                              Edit 
                            </Button>
                            <Button 
                              size="sm" 
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleDelete(item.id!)}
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
                  {isEditing ? "Edit Data" : "Tambah Data Baru"}
                </h3>

                {/* Kategori */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Kategori</label>
                  <select
                    name="category"
                    value={dataForm.category}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="demografi">Demografi</option>
                    <option value="pendidikan">Pendidikan</option>
                    <option value="ekonomi">Ekonomi</option>
                    <option value="infrastruktur">Infrastruktur</option>
                    <option value="sosial">Sosial</option>
                    <option value="budaya">Budaya</option>
                  </select>
                </div>

                {/* Sub Kategori */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Sub Kategori</label>
                  <input
                    name="sub_category"
                    placeholder="Contoh: Jumlah Penduduk"
                    value={dataForm.sub_category}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                {/* Nama Data */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nama Data</label>
                  <input
                    name="dataKey"
                    placeholder="Contoh: Total Penduduk"
                    value={dataForm.dataKey}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                {/* Nilai Data */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nilai Data</label>
                  <input
                    name="dataValue"
                    placeholder="Masukkan nilai data"
                    value={dataForm.dataValue}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                {/* Jenis Data */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Jenis Data</label>
                  <select
                    name="type"
                    value={dataForm.type}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="text">Text</option>
                    <option value="number">Angka</option>
                    <option value="percentage">Persentase</option>
                  </select>
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white flex-1">
                    {isEditing ? "Perbarui Data" : "Simpan Data"}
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