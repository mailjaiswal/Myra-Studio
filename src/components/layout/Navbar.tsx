import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, ShoppingBag, Menu, X, ChevronDown } from 'lucide-react';
import { useCart } from '../../store/useCart';
import { collections } from '../../data/collections';
import { SearchDialog } from './SearchDialog';
import { CartDrawer } from './CartDrawer';

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCollectionsDropdownOpen, setIsCollectionsDropdownOpen] = useState(false);
  const location = useLocation();

  const { getItemCount, openCart } = useCart();
  const itemCount = getItemCount();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close menus on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsCollectionsDropdownOpen(false);
  }, [location.pathname, location.search]);

  return (
    <>
      {/* Top Banner */}
      <div className="bg-charcoal text-warm-cream py-2 px-4 text-center text-[11px] font-sans tracking-[0.2em] uppercase transition-colors">
        <span>Complimentary Pan-India Delivery On Orders Above ₹15,000 · Flagships in Delhi & Bengaluru</span>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-background/90 backdrop-blur-md border-b border-border shadow-sm'
            : 'bg-background/80 backdrop-blur-sm border-b border-border/40'
        }`}
      >
        <div className="container-full">
          <div className="flex items-center justify-between h-20">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden p-2 text-foreground hover:text-primary transition-colors -ml-2"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>

            {/* Desktop Navigation Links (Left) */}
            <nav className="hidden lg:flex items-center space-x-8 text-xs font-sans tracking-[0.18em] uppercase text-muted-foreground">
              <Link
                to="/products?collection=lighting"
                className={`transition-colors hover:text-foreground ${
                  location.search.includes('collection=lighting') ? 'text-primary font-medium' : ''
                }`}
              >
                Lighting
              </Link>
              <Link
                to="/products?collection=ceramics"
                className={`transition-colors hover:text-foreground ${
                  location.search.includes('collection=ceramics') ? 'text-primary font-medium' : ''
                }`}
              >
                Ceramics
              </Link>
              <Link
                to="/products?collection=furniture"
                className={`transition-colors hover:text-foreground ${
                  location.search.includes('collection=furniture') ? 'text-primary font-medium' : ''
                }`}
              >
                Furniture
              </Link>
              <Link
                to="/products?collection=textiles"
                className={`transition-colors hover:text-foreground ${
                  location.search.includes('collection=textiles') ? 'text-primary font-medium' : ''
                }`}
              >
                Textiles
              </Link>

              {/* Collections Dropdown */}
              <div
                className="relative"
                onMouseEnter={() => setIsCollectionsDropdownOpen(true)}
                onMouseLeave={() => setIsCollectionsDropdownOpen(false)}
              >
                <button
                  onClick={() => setIsCollectionsDropdownOpen(!isCollectionsDropdownOpen)}
                  className="flex items-center gap-1 hover:text-foreground py-2 transition-colors uppercase tracking-[0.18em]"
                >
                  <span>Collections</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-60" />
                </button>

                {isCollectionsDropdownOpen && (
                  <div className="absolute top-full left-0 w-80 bg-background border border-border shadow-xl p-4 grid grid-cols-1 gap-1 z-50 animate-fade-in">
                    <p className="text-[10px] font-semibold tracking-[0.25em] text-muted-foreground uppercase px-3 py-1 border-b border-border mb-1">
                      Curated Categories
                    </p>
                    {collections.map((c) => (
                      <Link
                        key={c.id}
                        to={`/products?collection=${c.slug}`}
                        className="px-3 py-2 text-xs text-foreground/80 hover:text-foreground hover:bg-muted/50 flex items-center justify-between transition-colors"
                      >
                        <span className="font-medium tracking-normal capitalize">{c.name}</span>
                        <span className="text-[10px] text-muted-foreground tracking-wider uppercase">View</span>
                      </Link>
                    ))}
                    <div className="border-t border-border mt-2 pt-2">
                      <Link
                        to="/products"
                        className="block px-3 py-1 text-xs text-primary font-medium hover:underline text-center tracking-widest uppercase"
                      >
                        Browse All Pieces →
                      </Link>
                    </div>
                  </div>
                )}
              </div>

              <Link
                to="/about"
                className={`transition-colors hover:text-foreground ${
                  location.pathname === '/about' ? 'text-primary font-medium' : ''
                }`}
              >
                About Atelier
              </Link>
            </nav>

            {/* Brand Logo (Center) */}
            <div className="text-center">
              <Link
                to="/"
                className="font-serif text-2xl sm:text-3xl lg:text-3xl tracking-[0.25em] uppercase text-foreground font-medium hover:opacity-90 transition-opacity"
              >
                MYRA STUDIO
              </Link>
            </div>

            {/* Actions (Right) */}
            <div className="flex items-center space-x-5 sm:space-x-6">
              <button
                onClick={() => setIsSearchOpen(true)}
                className="p-1.5 text-foreground/80 hover:text-primary transition-colors"
                title="Search (Cmd+K)"
              >
                <Search className="w-5 h-5" />
              </button>

              <button
                onClick={openCart}
                className="p-1.5 text-foreground/80 hover:text-primary transition-colors relative"
                title="Shopping Bag"
              >
                <ShoppingBag className="w-5 h-5" />
                {itemCount > 0 && (
                  <span className="absolute -top-1 -right-1.5 bg-primary text-primary-foreground text-[10px] font-semibold w-4 h-4 rounded-full flex items-center justify-center">
                    {itemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden border-t border-border bg-background px-6 py-8 space-y-6 animate-fade-in">
            <div className="space-y-4">
              <p className="text-[10px] font-semibold tracking-[0.25em] text-muted-foreground uppercase">
                Explore Collections
              </p>
              <div className="grid grid-cols-2 gap-3 text-sm">
                {collections.map((c) => (
                  <Link
                    key={c.id}
                    to={`/products?collection=${c.slug}`}
                    className="p-2 bg-secondary/30 text-foreground font-medium text-xs hover:bg-secondary transition-colors"
                  >
                    {c.name}
                  </Link>
                ))}
              </div>
            </div>

            <div className="border-t border-border pt-4 space-y-3 text-xs tracking-[0.2em] uppercase text-muted-foreground">
              <Link to="/products" className="block py-2 hover:text-foreground font-medium">
                All Products
              </Link>
              <Link to="/about" className="block py-2 hover:text-foreground font-medium">
                About The Atelier
              </Link>
              <Link to="/cart" className="block py-2 hover:text-foreground font-medium">
                Shopping Bag ({itemCount})
              </Link>
            </div>
          </div>
        )}
      </header>

      {/* Search and Cart Modals */}
      <SearchDialog isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      <CartDrawer />
    </>
  );
};
