import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '@/context/ThemeContext';
import { cn } from '@/lib/utils';
import { Menu, X, Palmtree, Crown, Home } from 'lucide-react';
import { Button } from '../ui/Button';

export const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', path: '/' },
    { name: 'Riwayat Pesanan', path: '/history' },
  ];

  const themeStyles = {
    tropical: {
      nav: cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      ),
      logo: "font-handwriting text-3xl text-[var(--color-primary)] flex items-center gap-2",
      link: "text-[var(--color-text)] hover:text-[var(--color-primary)] font-medium",
      activeLink: "text-[var(--color-primary)] font-semibold"
    },
    luxury: {
      nav: cn(
        "fixed w-full z-50 transition-all duration-300 border-b",
        isScrolled ? "bg-[#0a0a0a]/95 backdrop-blur-md border-[#333] py-4" : "bg-transparent border-transparent py-6"
      ),
      logo: "font-heading uppercase tracking-[0.2em] text-[var(--color-primary)] flex items-center gap-3 text-xl",
      link: "text-gray-300 hover:text-[var(--color-primary)] uppercase tracking-widest text-xs",
      activeLink: "text-[var(--color-primary)]"
    },
    scandi: {
      nav: cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled ? "bg-white/90 backdrop-blur-md shadow-sm py-4" : "bg-transparent py-6"
      ),
      logo: "font-heading font-bold text-xl text-[var(--color-text)] flex items-center gap-2",
      link: "text-gray-600 hover:text-[var(--color-text)] font-medium",
      activeLink: "text-[var(--color-text)] font-semibold"
    },
    bento: {
      nav: cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled ? "bg-[#F4F7F2]/90 backdrop-blur-md shadow-sm py-3" : "bg-transparent py-5"
      ),
      logo: "font-heading text-2xl font-bold text-[var(--color-primary)] italic flex items-center gap-2",
      link: "text-[var(--color-text)] hover:text-[var(--color-primary)] font-medium",
      activeLink: "text-[var(--color-primary)] font-bold"
    }
  };

  const currentStyle = themeStyles[theme];

  const LogoIcon = () => {
    if (theme === 'tropical') return <Palmtree className="h-8 w-8" />;
    if (theme === 'luxury') return <Crown className="h-6 w-6" />;
    if (theme === 'bento') return <Home className="h-6 w-6" />;
    return <Home className="h-6 w-6" />;
  };

  return (
    <header className={currentStyle.nav}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <Link to="/" className={currentStyle.logo}>
            <LogoIcon />
            <span>Villa Amarta</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  currentStyle.link,
                  location.pathname === link.path && currentStyle.activeLink
                )}
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 mr-4 border-r border-gray-300 pr-4">
              <button onClick={() => setTheme('tropical')} className={cn("w-6 h-6 rounded-full bg-[#2d6a4f] border-2", theme === 'tropical' ? "border-white ring-2 ring-[#2d6a4f]" : "border-transparent")} title="Tropical" />
              <button onClick={() => setTheme('luxury')} className={cn("w-6 h-6 rounded-none bg-[#d4af37] border-2", theme === 'luxury' ? "border-black ring-2 ring-[#d4af37]" : "border-transparent")} title="Luxury" />
              <button onClick={() => setTheme('scandi')} className={cn("w-6 h-6 rounded-md bg-[#4a5568] border-2", theme === 'scandi' ? "border-white ring-2 ring-[#4a5568]" : "border-transparent")} title="Scandi" />
              <button onClick={() => setTheme('bento')} className={cn("w-6 h-6 rounded-[8px] bg-[#2D5A27] border-2", theme === 'bento' ? "border-white ring-2 ring-[#2D5A27]" : "border-transparent")} title="Bento" />
            </div>
            <Link to="/login">
              <Button variant="outline" size="sm">Masuk</Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-[var(--color-text)]"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden absolute top-full left-0 w-full bg-[var(--color-background)] border-b border-[var(--color-secondary)] shadow-lg py-4 px-4 flex flex-col gap-4">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                currentStyle.link,
                "block py-2",
                location.pathname === link.path && currentStyle.activeLink
              )}
              onClick={() => setIsMobileMenuOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="flex items-center gap-4 py-2">
            <span className="text-sm text-[var(--color-text-muted)]">Tema:</span>
            <button onClick={() => setTheme('tropical')} className="w-6 h-6 rounded-full bg-[#2d6a4f]" />
            <button onClick={() => setTheme('luxury')} className="w-6 h-6 rounded-none bg-[#d4af37]" />
            <button onClick={() => setTheme('scandi')} className="w-6 h-6 rounded-md bg-[#4a5568]" />
            <button onClick={() => setTheme('bento')} className="w-6 h-6 rounded-[8px] bg-[#2D5A27]" />
          </div>
          <Link to="/login" onClick={() => setIsMobileMenuOpen(false)}>
            <Button variant="primary" className="w-full">Masuk</Button>
          </Link>
        </div>
      )}
    </header>
  );
};
