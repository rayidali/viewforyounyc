import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Image from "next/image";
import Link from "next/link";
import { Play, Youtube } from "lucide-react";

const samples = [
  { id: 1, hint: "modern kitchen", width: 600, height: 800 },
  { id: 2, hint: "living room", width: 600, height: 800 },
  { id: 3, hint: "bedroom view", width: 600, height: 800 },
  { id: 4, hint: "small bathroom", width: 600, height: 800 },
];

export default function SamplesSection() {
  return (
    <section id="samples" className="py-20 md:py-32 bg-primary/5">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">See Real Client Tours</h2>
          <p className="mt-4 text-lg text-muted-foreground">Unedited, unfiltered, just like you're there.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-12">
          {samples.map((sample) => (
            <Link href="#" key={sample.id} className="group block">
              <Card className="overflow-hidden border-2 border-primary/20 group-hover:border-accent transition-all duration-300 group-hover:shadow-[6px_6px_0px_0px_hsl(var(--accent))]">
                <CardContent className="p-0 relative">
                  <Image
                    src={`https://picsum.photos/${sample.width}/${sample.height}?random=${sample.id}`}
                    alt={`Sample tour thumbnail ${sample.id}`}
                    data-ai-hint={sample.hint}
                    width={sample.width}
                    height={sample.height}
                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/30 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Play className="h-16 w-16 text-white/80" fill="currentColor" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>

        <div className="text-center">
          <Button asChild size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[4px_4px_0px_0px_hsl(var(--accent))]">
            <Link href="#" target="_blank" rel="noopener noreferrer">
              <Youtube className="mr-2 h-5 w-5" />
              Follow on TikTok for More
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
}
