import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useLocation } from "wouter";
import { 
  Form, 
  FormControl, 
  FormField, 
  FormItem, 
  FormLabel, 
  FormMessage 
} from "../components/ui/form";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Separator } from "../components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Eye, EyeOff, Lock, Mail, User } from "lucide-react";

// Login form schema
const loginSchema = z.object({
  username: z.string().min(3, {
    message: "Username harus minimal 3 karakter",
  }),
  password: z.string().min(6, {
    message: "Password harus minimal 6 karakter",
  }),
});

// Registration form schema
const registerSchema = z.object({
  name: z.string().min(2, {
    message: "Nama harus minimal 2 karakter",
  }),
  username: z.string().min(3, {
    message: "Username harus minimal 3 karakter",
  }),
  email: z.string().email({
    message: "Email tidak valid",
  }),
  password: z.string().min(6, {
    message: "Password harus minimal 6 karakter",
  }),
  confirmPassword: z.string(),
}).refine((data) => data.password === data.confirmPassword, {
  message: "Password dan konfirmasi password tidak cocok",
  path: ["confirmPassword"],
});

type LoginFormValues = z.infer<typeof loginSchema>;
type RegisterFormValues = z.infer<typeof registerSchema>;

export default function AuthPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  
  // Login form
  const loginForm = useForm<LoginFormValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  // Registration form
  const registerForm = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: {
      name: "",
      username: "",
      email: "",
      password: "",
      confirmPassword: "",
    },
  });

  const onLoginSubmit = (data: LoginFormValues) => {
    console.log("Login data:", data);
    // TODO: Implement actual login logic
    // For demo purposes, we'll simulate login
    alert("Login successful (demo only)");
    setIsAuthenticated(true);
  };

  const onRegisterSubmit = (data: RegisterFormValues) => {
    console.log("Register data:", data);
    // TODO: Implement actual registration logic
    // For demo purposes, we'll simulate registration
    alert("Registration successful (demo only)");
    setIsAuthenticated(true);
  };

  // Redirect if authenticated
  const [, setLocation] = useLocation();
  
  // Redirect if authenticated
  if (isAuthenticated) {
    setLocation("/admin");
    return null;
  }

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold mb-6 gradient-text-primary text-center">Admin Portal Desa Kampung Atuka</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center max-w-4xl mx-auto">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <Tabs defaultValue="login" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-6">
              <TabsTrigger value="login">Login</TabsTrigger>
              <TabsTrigger value="register">Register</TabsTrigger>
            </TabsList>
            
            <TabsContent value="login">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-primary mb-2">Selamat Datang Kembali</h2>
                <p className="text-neutral-dark">Login untuk akses panel admin desa</p>
              </div>
              
              <Form {...loginForm}>
                <form onSubmit={loginForm.handleSubmit(onLoginSubmit)} className="space-y-4">
                  <FormField
                    control={loginForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              placeholder="Username Anda" 
                              {...field} 
                              className="pl-10" 
                            />
                            <User className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={loginForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              type={showPassword ? "text" : "password"} 
                              placeholder="Password Anda" 
                              {...field} 
                              className="pl-10 pr-10" 
                            />
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                            <button 
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-neutral-dark/70" />
                              ) : (
                                <Eye className="h-4 w-4 text-neutral-dark/70" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <div className="text-right">
                    <a href="#" className="text-sm text-primary hover:underline">
                      Lupa Password?
                    </a>
                  </div>
                  
                  <Button type="submit" className="w-full bg-gradient-to-r from-primary to-primary-dark">
                    Login
                  </Button>
                </form>
              </Form>
            </TabsContent>
            
            <TabsContent value="register">
              <div className="mb-6">
                <h2 className="text-2xl font-semibold text-primary mb-2">Buat Akun Admin</h2>
                <p className="text-neutral-dark">Daftar untuk mendapatkan akses ke panel admin</p>
              </div>
              
              <Form {...registerForm}>
                <form onSubmit={registerForm.handleSubmit(onRegisterSubmit)} className="space-y-4">
                  <FormField
                    control={registerForm.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Nama Lengkap</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              placeholder="Nama lengkap Anda" 
                              {...field} 
                              className="pl-10" 
                            />
                            <User className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
                    name="username"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Username</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              placeholder="Username Anda" 
                              {...field} 
                              className="pl-10" 
                            />
                            <User className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Email</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              type="email" 
                              placeholder="Email Anda" 
                              {...field} 
                              className="pl-10" 
                            />
                            <Mail className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
                    name="password"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              type={showPassword ? "text" : "password"} 
                              placeholder="Password" 
                              {...field} 
                              className="pl-10 pr-10" 
                            />
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                            <button 
                              type="button"
                              onClick={() => setShowPassword(!showPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showPassword ? (
                                <EyeOff className="h-4 w-4 text-neutral-dark/70" />
                              ) : (
                                <Eye className="h-4 w-4 text-neutral-dark/70" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <FormField
                    control={registerForm.control}
                    name="confirmPassword"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Konfirmasi Password</FormLabel>
                        <FormControl>
                          <div className="relative">
                            <Input 
                              type={showConfirmPassword ? "text" : "password"} 
                              placeholder="Konfirmasi password" 
                              {...field} 
                              className="pl-10 pr-10" 
                            />
                            <Lock className="absolute left-3 top-3 h-4 w-4 text-neutral-dark/70" />
                            <button 
                              type="button"
                              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                              className="absolute right-3 top-3"
                            >
                              {showConfirmPassword ? (
                                <EyeOff className="h-4 w-4 text-neutral-dark/70" />
                              ) : (
                                <Eye className="h-4 w-4 text-neutral-dark/70" />
                              )}
                            </button>
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  
                  <Button type="submit" className="w-full bg-gradient-to-r from-accent to-accent-light">
                    Daftar
                  </Button>
                </form>
              </Form>
            </TabsContent>
          </Tabs>
        </div>
        
        <div className="hidden md:block">
          <div className="bg-gradient-to-br from-primary-light to-primary-dark text-white p-8 rounded-lg shadow-lg">
            <h3 className="text-2xl font-bold mb-4">Portal Admin Desa</h3>
            <p className="mb-6">
              Selamat datang di portal admin Desa Kampung Atuka. Platform ini memungkinkan Anda mengelola:
            </p>
            <ul className="space-y-3">
              <li className="flex items-start">
                <div className="h-6 w-6 bg-white/20 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="text-xs font-bold">1</span>
                </div>
                <div>
                  <h4 className="font-semibold">Konten Website</h4>
                  <p className="text-sm opacity-80">Update berita, galeri foto, dan informasi wisata</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 bg-white/20 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="text-xs font-bold">2</span>
                </div>
                <div>
                  <h4 className="font-semibold">Data Desa</h4>
                  <p className="text-sm opacity-80">Kelola data demografis, ekonomi, dan infrastruktur</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 bg-white/20 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="text-xs font-bold">3</span>
                </div>
                <div>
                  <h4 className="font-semibold">Struktur Pemerintahan</h4>
                  <p className="text-sm opacity-80">Update informasi pejabat desa dan struktur organisasi</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="h-6 w-6 bg-white/20 rounded-full flex items-center justify-center mr-3 mt-0.5">
                  <span className="text-xs font-bold">4</span>
                </div>
                <div>
                  <h4 className="font-semibold">Statistik Website</h4>
                  <p className="text-sm opacity-80">Pantau jumlah pengunjung dan aktivitas di website</p>
                </div>
              </li>
            </ul>
            
            <Separator className="my-6 bg-white/20" />
            
            <div className="text-center">
              <p className="text-sm italic">
                "Digitalisasi adalah kunci transparansi dan efisiensi pemerintahan desa di era modern."
              </p>
              <p className="text-sm mt-2 font-semibold">- Kepala Desa Kampung Atuka</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}