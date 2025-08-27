'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import Logo from '@/components/logo';
import { cn } from '@/lib/utils';
import { Menu, X } from 'lucide-react';

const navLinks = [
  { href: '#how-it-works', label: 'How It Works' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#samples', label: 'Samples' },
  { href: '#reviews', label: 'Reviews' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  return (
    <header
      className={cn(
        'sticky top-0 z-50 transition-all duration-300',
        scrolled ? 'bg-background/95 shadow-md backdrop-blur-sm' : 'bg-transparent'
      )}
    >
      <div className="container mx-auto px-4">
        <div className="flex h-20 items-center justify-between">
          <Link href="/" className="flex items-center gap-2" onClick={() => isMenuOpen && setIsMenuOpen(false)}>
            <Logo className={cn('h-8 w-8', scrolled ? 'text-primary' : 'text-primary-foreground md:text-primary')} />
            <span className={cn('font-bold text-lg font-headline', scrolled ? 'text-primary' : 'text-primary-foreground md:text-primary')}>
              Doorstep Tours
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={cn(
                  'text-sm font-medium transition-colors hover:text-accent',
                  scrolled ? 'text-foreground' : 'text-primary-foreground'
                )}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          
          <div className="hidden md:block">
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-[4px_4px_0px_0px_hsl(var(--primary))] hover:shadow-[2px_2px_0px_0px_hsl(var(--primary))] transition-shadow">
              <Link href="#book">Book Now</Link>
            </Button>
          </div>

          <div className="md:hidden">
            <Button onClick={toggleMenu} variant="ghost" size="icon" className={cn(scrolled ? 'text-primary' : 'text-primary-foreground')}>
              {isMenuOpen ? <X /> : <Menu />}
              <span className="sr-only">Toggle menu</span>
            </Button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden bg-background/95 pb-4">
          <nav className="flex flex-col items-center gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-foreground font-medium transition-colors hover:text-accent"
                onClick={toggleMenu}
              >
                {link.label}
              </Link>
            ))}
            <Button asChild className="mt-4 bg-accent text-accent-foreground hover:bg-accent/90 shadow-[4px_4px_0px_0px_hsl(var(--primary))]">
              <Link href="#book" onClick={toggleMenu}>Book Now</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
