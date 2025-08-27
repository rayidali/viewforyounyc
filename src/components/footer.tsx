import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary-foreground" />
            <span className="font-bold text-lg">Doorstep Tours NYC</span>
          </div>
          <div className="flex gap-4">
            <Link href="#" aria-label="TikTok" className="hover:text-accent transition-colors">
              <Youtube className="w-6 h-6" />
            </Link>
            <Link href="#" aria-label="Instagram" className="hover:text-accent transition-colors">
              <Instagram className="w-6 h-6" />
            </Link>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-primary-foreground/20 text-center text-sm text-primary-foreground/60">
          <p>&copy; {new Date().getFullYear()} Doorstep Tours NYC. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
