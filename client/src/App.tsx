import { Switch, Route, useLocation } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "./components/ui/toaster";
import { TooltipProvider } from "./components/ui/tooltip";
import NotFound from "./pages/not-found";
import Home from "./pages/home";
import ProfilePage from "./pages/profile";
import LocationPage from "./pages/location";
import TourismPage from "./pages/tourism";
import NewsPage from "./pages/news";
import GalleryPage from "./pages/gallery";
import DataPage from "./pages/data";
import AuthPage from "./pages/auth-page";
// import AdminDashboard from "./pages/admin-dashboard";
import Layout from "./components/Layout";
import NewsDetail from "./pages/news-detail";
import TourismDetail from "./pages/TourismDetail"
import AdminArtikel from "./pages/admin-artikel";
import AdminGaleri from "./pages/admin-galeri";
import AdminWisata from "./pages/admin-wisata";
import AdminData from "./pages/admin-data";
import AdminPanel from "./pages/admin-panel";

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
      <Route path="/login" component={AuthPage} />
      <Route path="/admin" component={AdminPanel} />
      <Route path="/berita/:id" component={NewsDetail} />
      <Route path="/tourism/:id" component={TourismDetail} />
      <Route path="/tourism" component={TourismPage} />
      <Route path="/admin/artikel" component={AdminArtikel} />
      <Route path="/admin/galeri" component={AdminGaleri} />
      <Route path="/admin/wisata" component={AdminWisata} />
      <Route path="/admin/data" component={AdminData} />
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
