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

// Interface untuk data pemimpin
interface Leader {
  id: number | null;
  name: string;
  position: string;
  description: string;
  imageUrl: string;
}

export default function AdminLeaders() {
  const { toast } = useToast();
  const [leaderData, setLeaderData] = useState<Leader>({
    id: null,
    name: "",
    position: "",
    description: "",
    imageUrl: "",
  });
  const [leaders, setLeaders] = useState<Leader[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  // Ambil data pemimpin dari API
  const fetchLeaders = async () => {
    try {
      const res = await fetch("/api/leaders");
      if (!res.ok) throw new Error("Gagal memuat data pemimpin");
      const data = await res.json();
      setLeaders(data);
      setErrorMessage(""); // Clear error jika berhasil
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : "Gagal memuat data pemimpin";
      setErrorMessage("❌ " + errorMsg);
      toast({ title: "Gagal", description: errorMsg, variant: "destructive" });
    }
  };

  useEffect(() => {
    fetchLeaders();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setLeaderData({
      ...leaderData,
      [name]: value,
    });
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    
    // Validasi form
    if (!leaderData.name.trim()) {
      setErrorMessage("❌ Nama pemimpin wajib diisi!");
      toast({ title: "Gagal", description: "Nama pemimpin wajib diisi!", variant: "destructive" });
      return;
    }
    if (!leaderData.position.trim()) {
      setErrorMessage("❌ Jabatan wajib diisi!");
      toast({ title: "Gagal", description: "Jabatan wajib diisi!", variant: "destructive" });
      return;
    }
    if (!leaderData.description.trim()) {
      setErrorMessage("❌ Deskripsi wajib diisi!");
      toast({ title: "Gagal", description: "Deskripsi wajib diisi!", variant: "destructive" });
      return;
    }
    if (!leaderData.imageUrl.trim()) {
      setErrorMessage("❌ URL gambar wajib diisi!");
      toast({ title: "Gagal", description: "URL gambar wajib diisi!", variant: "destructive" });
      return;
    }
    
    // Validasi URL gambar sederhana
    try {
      new URL(leaderData.imageUrl);
    } catch {
      setErrorMessage("❌ URL gambar tidak valid!");
      toast({ title: "Gagal", description: "URL gambar tidak valid!", variant: "destructive" });
      return;
    }

    const method = isEditing ? "PUT" : "POST";
    const url = isEditing
      ? `/api/leaders/${leaderData.id}`
      : "/api/leaders";
    
    try {
      console.log('Payload yang dikirim:', leaderData); // DEBUG
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(leaderData),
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
        throw new Error(result.message || errorMsg || `Gagal ${isEditing ? "memperbarui" : "menyimpan"} pemimpin`);
      }
      
      const successMsg = isEditing
        ? "✅ Data pemimpin berhasil diperbarui!"
        : "✅ Data pemimpin berhasil ditambahkan!";
      setSuccessMessage(successMsg);
      setErrorMessage("");
      toast({ title: "Berhasil", description: successMsg, variant: "default" });
      resetForm();
      fetchLeaders();
    } catch (error) {
      const errorMessage = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMessage);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus data pemimpin ini?")) return;
    
    try {
      const res = await fetch(`/api/leaders/${id}`, {
        method: "DELETE",
      });
      
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal menghapus pemimpin");
      }
      
      setSuccessMessage("✅ Data pemimpin berhasil dihapus!");
      setErrorMessage("");
      toast({ title: "Berhasil", description: "Data pemimpin berhasil dihapus!", variant: "default" });
      fetchLeaders();
    } catch (error) {
      const errorMessage = "❌ " + (error instanceof Error ? error.message : "Terjadi kesalahan");
      setErrorMessage(errorMessage);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const handleEdit = (leader: Leader) => {
    setLeaderData(leader);
    setIsEditing(true);
    setShowForm(true);
  };

  const resetForm = () => {
    setLeaderData({
      id: null,
      name: "",
      position: "",
      description: "",
      imageUrl: "",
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
            <CardTitle className="text-2xl text-gray-800">Kelola Data Pemimpin</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {!showForm ? (
              <>
                <Button onClick={() => setShowForm(true)} className="mb-6 bg-blue-500 hover:bg-blue-600 text-white">
                  + Tambah Pemimpin
                </Button>

                {errorMessage && <p className="mt-2 text-red-600">{errorMessage}</p>}
                {successMessage && <p className="mt-2 text-green-600">{successMessage}</p>}

                {/* Tabel Data Pemimpin */}
                <div className="overflow-x-auto rounded-md shadow-sm">
                  <table className="min-w-full table-auto text-left border-collapse">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-3">Nama</th>
                        <th className="px-4 py-3">Jabatan</th>
                        <th className="px-4 py-3">Deskripsi</th>
                        <th className="px-4 py-3">Foto</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {leaders.map((leader: Leader) => (
                        <tr key={leader.id!} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium">{leader.name}</td>
                          <td className="px-4 py-3">{leader.position}</td>
                          <td className="px-4 py-3">
                            <div className="max-w-xs truncate" title={leader.description}>
                              {leader.description}
                            </div>
                          </td>
                          <td className="px-4 py-3">
                            <a href={leader.imageUrl} target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">
                              Lihat Foto
                            </a>
                          </td>
                          <td className="px-4 py-3 space-x-2">
                            <Button
                              size="sm"
                              className="bg-yellow-400 hover:bg-yellow-500 text-black"
                              onClick={() => handleEdit(leader)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleDelete(leader.id!)}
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
                  {isEditing ? "Edit Data Pemimpin" : "Tambah Pemimpin Baru"}
                </h3>

                {/* Input Fields */}
                <div>
                  <label className="block text-sm font-medium text-gray-700">Nama Lengkap</label>
                  <input
                    name="name"
                    value={leaderData.name}
                    onChange={handleInputChange}
                    placeholder="Masukkan nama lengkap pemimpin"
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Jabatan</label>
                  <select
                    name="position"
                    value={leaderData.position}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="">Pilih Jabatan</option>
                    <option value="Kepala Desa">Kepala Desa</option>
                    <option value="Sekretaris Desa">Sekretaris Desa</option>
                    <option value="Bendahara Desa">Bendahara Desa</option>
                    <option value="Kepala Urusan Umum">Kepala Urusan Umum</option>
                    <option value="Kepala Urusan Pembangunan">Kepala Urusan Pembangunan</option>
                    <option value="Kepala Urusan Kesejahteraan Rakyat">Kepala Urusan Kesejahteraan Rakyat</option>
                    <option value="Ketua BPD">Ketua BPD</option>
                    <option value="Anggota BPD">Anggota BPD</option>
                    <option value="Ketua RT">Ketua RT</option>
                    <option value="Tokoh Adat">Tokoh Adat</option>
                    <option value="Tokoh Masyarakat">Tokoh Masyarakat</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Deskripsi</label>
                  <textarea
                    name="description"
                    value={leaderData.description}
                    onChange={handleInputChange}
                    rows={4}
                    placeholder="Masukkan deskripsi singkat tentang pemimpin"
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">URL Foto</label>
                  <input
                    name="imageUrl"
                    value={leaderData.imageUrl}
                    onChange={handleInputChange}
                    placeholder="https://example.com/foto-pemimpin.jpg"
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                  <p className="mt-1 text-sm text-gray-500">
                    Masukkan URL foto pemimpin yang valid
                  </p>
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
