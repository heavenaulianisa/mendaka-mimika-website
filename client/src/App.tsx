import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import NotFound from "@/pages/not-found";
import Home from "@/pages/home";
import ProfilePage from "@/pages/profile";
import LocationPage from "@/pages/location";
import TourismPage from "@/pages/tourism";
import NewsPage from "@/pages/news";
import GalleryPage from "@/pages/gallery";
import DataPage from "@/pages/data";
import Layout from "@/components/Layout";

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
      <Route path="/profil" component={ProfilePage} />
      <Route path="/lokasi" component={LocationPage} />
      <Route path="/wisata" component={TourismPage} />
      <Route path="/berita" component={NewsPage} />
      <Route path="/galeri" component={GalleryPage} />
      <Route path="/data" component={DataPage} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Layout>
          <Toaster />
          <Router />
        </Layout>
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;
