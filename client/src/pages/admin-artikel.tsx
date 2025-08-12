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

export interface Article {
  id: number | null;
  title: string;
  content: string;
  summary: string;
  imageUrl: string;
  category: string;
  writer: string;
  publishedAt: string;
}

export default function AdminArtikel() {
  const { toast } = useToast();
  const [articles, setArticles] = useState<Article[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [articleData, setArticleData] = useState<Article>({
    id: null,
    title: "",
    content: "",
    summary: "",
    imageUrl: "",
    category: "",
    writer: "Admin",
    publishedAt: "",
  });
  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    fetchArticles();
  }, []);

  const fetchArticles = async () => {
    try {
      const res = await fetch("/api/articles");
      if (!res.ok) throw new Error("Gagal mengambil data artikel");
      const data = await res.json();
      setArticles(data);
    } catch (error) {
      const errorMessage = 
        error instanceof Error ? error.message : "Gagal mengambil data artikel";
      setErrorMessage(errorMessage);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
  setArticleData({ ...articleData, [e.target.name]: e.target.value });
};

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // --- VALIDASI ---
    if (!articleData.title || !articleData.content || !articleData.summary || !articleData.imageUrl || !articleData.category || !articleData.writer || !articleData.publishedAt) {
      setErrorMessage("❌ Semua field wajib diisi!");
      toast({ title: "Gagal", description: "Semua field wajib diisi!", variant: "destructive" });
      return;
    }
    if (articleData.content.length < 10) {
      setErrorMessage("❌ Konten minimal 10 karakter!");
      toast({ title: "Gagal", description: "Konten minimal 10 karakter!", variant: "destructive" });
      return;
    }
    // Validasi URL gambar sederhana
    try {
      new URL(articleData.imageUrl);
    } catch {
      setErrorMessage("❌ URL gambar tidak valid!");
      toast({ title: "Gagal", description: "URL gambar tidak valid!", variant: "destructive" });
      return;
    }
    // Format publishedAt ke ISO string lengkap
    let publishedAtISO = articleData.publishedAt;
    if (!publishedAtISO.endsWith('Z')) {
      // publishedAt dari input: 'YYYY-MM-DDTHH:mm', tambahkan ':00.000Z'
      publishedAtISO = articleData.publishedAt + ':00.000Z';
    }
    const payload = { ...articleData, publishedAt: publishedAtISO };

    const method = articleData.id ? "PUT" : "POST";
    const url = articleData.id
      ? `/api/articles/${articleData.id}`
      : "/api/articles";

    try {
      console.log('Payload yang dikirim:', payload); // DEBUG
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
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
        throw new Error(result.message || errorMsg || "Gagal menyimpan artikel");
      }
      setSuccessMessage(articleData.id ? "✅ Artikel diperbarui!" : "✅ Artikel ditambahkan!");
      setErrorMessage("");
      toast({ title: "Berhasil", description: articleData.id ? "Artikel diperbarui!" : "Artikel ditambahkan!", variant: "default" });
      resetForm();
      fetchArticles();
    } catch (error) {
      const errorMessage = error instanceof Error ? "❌ " + error.message : "❌ Terjadi kesalahan";
      setErrorMessage(errorMessage);
      setSuccessMessage("");
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const resetForm = () => {
    setArticleData({
      id: null,
      title: "",
      content: "",
      summary: "",
      imageUrl: "",
      category: "",
      writer: "Admin",
      publishedAt: "",
    });
    setShowForm(false);
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm("Apakah Anda yakin ingin menghapus artikel ini?")) return;
    try {
      const res = await fetch(`/api/articles/${id}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.message || "Gagal menghapus artikel");
      }
      setSuccessMessage("✅ Artikel berhasil dihapus!");
      toast({ title: "Berhasil", description: "Artikel berhasil dihapus!", variant: "default" });
      fetchArticles();
    } catch (error) {
      const errorMessage =
        error instanceof Error ? "❌ " + error.message : "❌ Terjadi kesalahan";
      setErrorMessage(errorMessage);
      toast({ title: "Gagal", description: errorMessage, variant: "destructive" });
    }
  };

  const handleEdit = (article: Article) => {
    setArticleData({
      ...article,
      publishedAt: new Date(article.publishedAt).toISOString().slice(0, 16),
    });
    setShowForm(true);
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
            <CardTitle className="text-2xl text-gray-800">Kelola Artikel</CardTitle>
          </CardHeader>
          <CardContent className="p-6">
            {!showForm ? (
              <>
                <Button onClick={() => setShowForm(true)} className="mb-6 bg-blue-500 hover:bg-blue-50 text-white">
                  + Tambah Artikel
                </Button>

                {errorMessage && <p className="mt-2 text-red-600">{errorMessage}</p>}
                {successMessage && <p className="mt-2 text-green-600">{successMessage}</p>}

                {/* Tabel Artikel */}
                <div className="overflow-x-auto rounded-md shadow-sm">
                  <table className="min-w-full table-auto text-left border-collapse">
                    <thead className="bg-gray-100 text-gray-700">
                      <tr>
                        <th className="px-4 py-3">Judul</th>
                        <th className="px-4 py-3">Kategori</th>
                        <th className="px-4 py-3">Penulis</th>
                        <th className="px-4 py-3">Tanggal Publikasi</th>
                        <th className="px-4 py-3">Aksi</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {articles.map((article: Article) => (
                        <tr key={article.id} className="hover:bg-gray-50 transition-colors">
                          <td className="px-4 py-3 font-medium">{article.title}</td>
                          <td className="px-4 py-3">{article.category}</td>
                          <td className="px-4 py-3">{article.writer || "Admin"}</td>
                          <td className="px-4 py-3">
                            {new Date(article.publishedAt).toLocaleDateString()}
                          </td>
                          <td className="px-4 py-3 space-x-2">
                            <Button
                              size="sm"
                              className="bg-yellow-400 hover:bg-yellow-500 text-black"
                              onClick={() => handleEdit(article)}
                            >
                              Edit
                            </Button>
                            <Button
                              size="sm"
                              className="bg-red-500 hover:bg-red-600 text-white"
                              onClick={() => handleDelete(article.id!)}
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
                  {articleData.id ? "Edit Artikel" : "Tambah Artikel Baru"}
                </h3>

                {(["title", "imageUrl"] as (keyof Article)[]).map((field) => (
                  <div key={field}>
                    <label className="block text-sm font-medium text-gray-700 capitalize">
                      {field.replace(/([A-Z])/g, " $1").replace(/^./, str => str.toUpperCase())}
                    </label>
                    <input
                      name={field}
                      value={articleData[field] ?? ""}
                      onChange={handleInputChange}
                      className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                      required
                    />
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-medium text-gray-700">Penulis</label>
                  <input
                    name="writer"
                    value={articleData.writer}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Kategori</label>
                  <select
                    name="category"
                    value={articleData.category}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  >
                    <option value="">Pilih Kategori</option>
                    <option value="Pendidikan">Pendidikan</option>
                    <option value="Budaya">Budaya</option>
                    <option value="Masyarakat">Masyarakat</option>
                    <option value="Wisata">Wisata</option>
                    <option value="Pembangunan">Pembangunan</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Tanggal Publikasi</label>
                  <input
                    name="publishedAt"
                    type="datetime-local"
                    value={articleData.publishedAt}
                    onChange={handleInputChange}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Ringkasan</label>
                  <textarea
                    name="summary"
                    value={articleData.summary}
                    onChange={handleInputChange}
                    rows={3}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700">Konten</label>
                  <textarea
                    name="content"
                    value={articleData.content}
                    onChange={handleInputChange}
                    rows={6}
                    className="mt-1 w-full border border-gray-300 rounded-md p-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="bg-green-600 hover:bg-green-700 text-white flex-1">
                    Simpan Artikel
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