import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import Link from "next/link";
import { Instagram, Youtube } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative bg-primary text-primary-foreground py-20 md:py-32 overflow-hidden">
      <div 
        className="absolute inset-0 bg-repeat opacity-5" 
        style={{
          backgroundImage: `url("data:image/svg+xml,%3csvg width='20' height='20' viewBox='0 0 20 20' xmlns='http://www.w3.org/2000/svg'%3e%3cg fill='%23ffffff' fill-opacity='0.4' fill-rule='evenodd'%3e%3crect x='0' y='0' width='1' height='1'/%3e%3c/g%3e%3c/svg%3e")`
        }}>
      </div>
      <div className="container mx-auto px-4 text-center relative z-10">
        <h1 className="text-4xl md:text-6xl font-extrabold font-headline mb-4 leading-tight">
          Never Rent an Apartment Sight Unseen Again.
        </h1>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-primary-foreground/80 mb-8">
          Get a personalized, on-demand video tour of any NYC apartment, straight to your phone. We are your eyes and ears on the ground.
        </p>
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 shadow-[4px_4px_0px_0px_hsl(var(--accent),0.5)] hover:shadow-[6px_6px_0px_0px_hsl(var(--accent),0.5)]">
            <Link href="#book">Book a Tour</Link>
          </Button>
          <Button asChild size="lg" variant="outline" className="text-primary-foreground border-primary-foreground/50 hover:bg-primary-foreground/10 transition-all duration-300 transform hover:scale-105 shadow-[4px_4px_0px_0px_hsl(var(--primary-foreground),0.2)] hover:shadow-[6px_6px_0px_0px_hsl(var(--primary-foreground),0.2)]">
            <Link href="#samples">View TikTok Samples</Link>
          </Button>
        </div>
        <div className="text-sm text-primary-foreground/60">
          <p className="mb-2">Trusted by 100+ renters across the 5 boroughs.</p>
          <div className="flex justify-center gap-4">
             <Link href="#" aria-label="TikTok" className="hover:text-accent transition-colors">
              <Youtube className="w-5 h-5" />
            </Link>
            <Link href="#" aria-label="Instagram" className="hover:text-accent transition-colors">
              <Instagram className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
