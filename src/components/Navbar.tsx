import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useAuth } from "@/contexts/AuthContext";
import { 
  Home, 
  Sprout, 
  Bug, 
  TrendingUp, 
  CloudRain, 
  Languages,
  Menu,
  LogIn,
  UserPlus,
  LogOut,
  User,
  Users
} from "lucide-react";

const navigationItems = [
  { href: "/crop-advisory", label: "Crop Advisory", icon: Sprout },
  { href: "/disease-detection", label: "Disease Detection", icon: Bug },
  { href: "/marketplace", label: "Marketplace", icon: TrendingUp },
  { href: "/weather", label: "Weather & Alerts", icon: CloudRain },
  { href: "/community", label: "Community", icon: Users }, // 👈 new nav item
];

// Safe navigation component that works without router context
export const Navbar = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [language, setLanguage] = useState('English');
  const { user, signOut } = useAuth();
  const navigate = useNavigate();
  
  // Get current path from window.location for active state
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '/';
  const isActive = (path: string) => currentPath === path;

  const handleSignOut = async () => {
    await signOut();
    navigate('/');
  };

  const handleAuthAction = () => {
    navigate('/auth');
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        {/* Logo */}
        <Link to="/" className="flex items-center space-x-2">
          <div className="h-8 w-8 mr-2 rounded-lg bg-gradient-hero flex items-center justify-center">
            <Sprout className="h-5 w-5 text-white" />
          </div>
          <span className="font-bold text-xl text-primary">AgriGuru</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-1">
          {navigationItems.map((item) => {
            const IconComponent = item.icon;
            return (
              <Link key={item.href} to={item.href}>
                <Button 
                  variant={isActive(item.href) ? "default" : "ghost"}
                  size="sm"
                  className="flex items-center space-x-2 text-base"
                >
                  <IconComponent className="h-4 w-4" />
                  <span>{item.label}</span>
                </Button>
              </Link>
            );
          })}
        </div>

        {/* Desktop Actions */}
        <div className="hidden md:flex items-center space-x-2">
          <Select value={language} onValueChange={setLanguage}>
            <SelectTrigger className="w-[140px]">
              <Languages className="h-4 w-4 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="English">English</SelectItem>
              <SelectItem value="Hindi">हिन्दी</SelectItem>
              <SelectItem value="Bengali">বাংলা</SelectItem>
            </SelectContent>
          </Select>
          
          {user ? (
            <>
              <Button variant="ghost" size="sm" className="text-base">
                <User className="h-4 w-4 mr-2" />
                {user.user_metadata?.full_name || user.email}
              </Button>
              <Button variant="ghost" size="sm" className="text-base" onClick={handleSignOut}>
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="text-base" onClick={handleAuthAction}>
                <LogIn className="h-4 w-4 mr-2" />
                Login
              </Button>
              <Button size="sm" className="text-base" onClick={handleAuthAction}>
                <UserPlus className="h-4 w-4 mr-2" />
                Sign Up
              </Button>
            </>
          )}
        </div>

        {/* Mobile Menu */}
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden">
            <Button variant="ghost" size="sm">
              <Menu className="h-5 w-5" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="w-80">
            <div className="flex flex-col space-y-4 mt-8">
              {navigationItems.map((item) => {
                const IconComponent = item.icon;
                return (
                  <Link 
                    key={item.href} 
                    to={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <Button 
                      variant={isActive(item.href) ? "default" : "ghost"}
                      className="w-full justify-start text-lg py-6"
                    >
                      <IconComponent className="h-5 w-5 mr-3" />
                      {item.label}
                    </Button>
                  </Link>
                );
              })}
              <hr className="my-4" />
              <div className="px-2 py-2">
                <label className="text-sm font-medium mb-2 block">Language</label>
                <Select value={language} onValueChange={setLanguage}>
                  <SelectTrigger className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="English">English</SelectItem>
                    <SelectItem value="Hindi">हिन्दी</SelectItem>
                    <SelectItem value="Bengali">বাংলা</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              {user ? (
                <>
                  <Button variant="ghost" className="w-full justify-start text-lg py-6">
                    <User className="h-5 w-5 mr-3" />
                    {user.user_metadata?.full_name || user.email}
                  </Button>
                  <Button variant="ghost" className="w-full justify-start text-lg py-6" onClick={handleSignOut}>
                    <LogOut className="h-5 w-5 mr-3" />
                    Logout
                  </Button>
                </>
              ) : (
                <>
                  <Button variant="ghost" className="w-full justify-start text-lg py-6" onClick={handleAuthAction}>
                    <LogIn className="h-5 w-5 mr-3" />
                    Login
                  </Button>
                  <Button className="w-full text-lg py-6" onClick={handleAuthAction}>
                    <UserPlus className="h-5 w-5 mr-3" />
                    Sign Up
                  </Button>
                </>
              )}
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  );
};