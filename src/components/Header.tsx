import { Button } from "@/components/ui/button";
import { Menu, X, Phone, Shield, LogOut, User } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { AuthModal } from "@/components/AuthModal";
import { CartDrawer } from "@/components/CartDrawer";
import { ThemeToggle } from "@/components/ui/theme-toggle";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger } from
"@/components/ui/dropdown-menu";

const Header = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const { user, isAdmin, signOut, isLoading } = useAuth();

  const navLinks = [
  { name: "Home", href: "/" },
  { name: "Medicines", href: "/medicines" },
  { name: "Health Products", href: "/health-products" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" }];


  return (
    <>
      <header className="sticky top-0 z-50 w-full bg-card/95 backdrop-blur-md border-b border-border">
        <div className="container mx-auto px-4">
          {/* Top bar */}
          <div className="hidden md:flex items-center justify-between py-2 text-sm border-b border-border/50">
            <div className="flex items-center gap-2 text-muted-foreground">
              <Phone className="h-4 w-4" />
              <span>24/7 Support: +91 (810) 123-4567</span>
            </div>
            <div className="flex items-center gap-4 text-muted-foreground">
              <span>Free delivery on orders over ₹400</span>
            </div>
          </div>

          {/* Main header */}
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <img
                src="/medicell-logo.svg"
                alt="MediCell logo"
                className="h-9 w-9 rounded-md object-contain"
              />
              <span className="text-xl font-bold text-foreground">
                Medi<span className="text-primary">Cell</span>
              </span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center gap-8">
              {navLinks.map((link) =>
              link.href.startsWith("/") ?
              <Link
                key={link.name}
                to={link.href}
                className="text-muted-foreground hover:text-primary transition-colors font-medium">

                    {link.name}
                  </Link> :

              <a
                key={link.name}
                href={link.href}
                className="text-muted-foreground hover:text-primary transition-colors font-medium">

                    {link.name}
                  </a>

              )}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <ThemeToggle className="hidden md:flex" />
              <div className="hidden md:flex">
                <CartDrawer />
              </div>

              {isLoading ?
              <div className="w-20 h-9 bg-secondary animate-pulse rounded-md" /> :
              user ?
              <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="outline" size="sm" className="hidden md:flex gap-2">
                      <User className="h-4 w-4" />
                      <span className="max-w-24 truncate">
                        {user.email?.split("@")[0]}
                      </span>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent align="end" className="w-48">
                    <div className="px-2 py-1.5 text-xs text-muted-foreground truncate">
                      {user.email}
                    </div>
                    <DropdownMenuSeparator />
                    {isAdmin &&
                  <>
                        <DropdownMenuItem asChild>
                          <Link to="/admin" className="flex items-center gap-2 cursor-pointer">
                            <Shield className="h-4 w-4" />
                            Admin Panel
                          </Link>
                        </DropdownMenuItem>
                        <DropdownMenuSeparator />
                      </>
                  }
                    <DropdownMenuItem
                    onClick={signOut}
                    className="text-destructive focus:text-destructive cursor-pointer">

                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu> :

              <Button
                variant="default"
                size="sm"
                className="hidden md:flex"
                onClick={() => setAuthModalOpen(true)}>

                  Sign In
                </Button>
              }

              <button
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>

                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen &&
          <div className="lg:hidden py-4 border-t border-border animate-fade-up">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link) =>
              link.href.startsWith("/") ?
              <Link
                key={link.name}
                to={link.href}
                className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors font-medium"
                onClick={() => setIsMobileMenuOpen(false)}>

                      {link.name}
                    </Link> :

              <a
                key={link.name}
                href={link.href}
                className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors font-medium">

                      {link.name}
                    </a>

              )}
                
                {user && isAdmin &&
              <Link
                to="/admin"
                className="px-4 py-3 text-foreground hover:bg-secondary rounded-lg transition-colors font-medium flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}>

                    <Shield className="h-4 w-4" />
                    Admin Panel
                  </Link>
              }

                <div className="flex gap-2 px-4 pt-4">
                  {user ?
                <Button variant="outline" className="flex-1" onClick={signOut}>
                      <LogOut className="h-4 w-4 mr-2" />
                      Sign Out
                    </Button> :

                <Button
                  variant="default"
                  className="flex-1"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}>

                      Sign In
                    </Button>
                }
                </div>
              </nav>
            </div>
          }
        </div>
      </header>

      <AuthModal open={authModalOpen} onOpenChange={setAuthModalOpen} />
    </>);

};

export default Header;
