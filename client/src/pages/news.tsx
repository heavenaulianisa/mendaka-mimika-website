import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { NewsCardSmall, NewsCardFeatured } from "@/components/ui/news-card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Article } from "@shared/schema";
import { format } from "date-fns";

export default function NewsPage() {
  const { data: articles } = useQuery<Article[]>({
    queryKey: ['/api/articles']
  });
  
  const { data: featuredArticle } = useQuery<Article>({
    queryKey: ['/api/articles/featured']
  });

  // Get unique categories from articles
  const categories = articles
    ? [...new Set(articles.map(article => article.category))]
    : ["Desa", "Pemerintahan", "Kesehatan", "Pembangunan", "Budaya"];

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary">Berita Desa Pulau Atuka</h1>
      
      <div className="bg-white rounded-lg shadow-md p-6 mb-8">
        <p className="text-neutral-dark mb-6">
          Temukan berita dan informasi terbaru tentang kegiatan, kebijakan, dan perkembangan di Desa Pulau Atuka. 
          Kami secara rutin memperbarui halaman ini dengan berita-berita penting yang relevan bagi masyarakat desa 
          dan pengunjung kami.
        </p>
      </div>
      
      {featuredArticle && (
        <div className="mb-8">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Berita Utama</h2>
          <NewsCardFeatured 
            id={featuredArticle.id}
            title={featuredArticle.title}
            summary={featuredArticle.summary}
            imageUrl={featuredArticle.imageUrl}
            category={featuredArticle.category}
            publishedAt={format(new Date(featuredArticle.publishedAt), 'dd MMMM yyyy')}
          />
        </div>
      )}
      
      <Tabs defaultValue="Semua" className="mb-8">
        <TabsList className="w-full justify-start overflow-auto py-4 px-0">
          <TabsTrigger value="Semua" className="px-6">
            Semua
          </TabsTrigger>
          {categories.map((category, index) => (
            <TabsTrigger key={index} value={category} className="px-6">
              {category}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="Semua">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
            {articles?.map((article) => (
              <NewsCardSmall 
                key={article.id}
                id={article.id}
                title={article.title}
                summary={article.summary}
                imageUrl={article.imageUrl}
                category={article.category}
                publishedAt={format(new Date(article.publishedAt), 'dd MMMM yyyy')}
              />
            ))}
          </div>
        </TabsContent>
        
        {categories.map((category, index) => (
          <TabsContent key={index} value={category}>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-6">
              {articles
                ?.filter(article => article.category === category)
                .map((article) => (
                  <NewsCardSmall 
                    key={article.id}
                    id={article.id}
                    title={article.title}
                    summary={article.summary}
                    imageUrl={article.imageUrl}
                    category={article.category}
                    publishedAt={format(new Date(article.publishedAt), 'dd MMMM yyyy')}
                  />
                ))}
            </div>
          </TabsContent>
        ))}
      </Tabs>
      
      <div className="text-center">
        <Button>Muat Lebih Banyak</Button>
      </div>
    </div>
  );
}