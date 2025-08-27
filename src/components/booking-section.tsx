import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Calendar, Info } from "lucide-react";

export default function BookingSection() {
  return (
    <section id="book" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl md:text-5xl font-bold font-headline mb-6 text-primary">Ready for Your Tour?</h2>
        <p className="max-w-3xl mx-auto text-lg md:text-xl text-muted-foreground mb-8">
          Click the button below to schedule your personalized apartment tour. It only takes a minute.
        </p>
        
        <div className="max-w-2xl mx-auto bg-background/50 border-2 border-primary/20 rounded-lg p-6 mb-8 text-left shadow-[4px_4px_0px_0px_hsl(var(--primary-muted))]">
          <div className="flex items-start gap-4">
            <Info className="w-8 h-8 text-primary flex-shrink-0 mt-1" />
            <div>
              <h3 className="font-bold text-lg mb-2 text-primary">What to include in your booking:</h3>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground">
                <li>The full apartment address.</li>
                <li>The broker's name and contact information.</li>
                <li>Any specific things you want me to check or questions to ask.</li>
              </ul>
            </div>
          </div>
        </div>

        <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 transition-all duration-300 transform hover:scale-105 shadow-[4px_4px_0px_0px_hsl(var(--primary))] hover:shadow-[6px_6px_0px_0px_hsl(var(--primary))]">
          <Link href="https://calendly.com/rayidam-g/apartment-tour" target="_blank" rel="noopener noreferrer">
            <Calendar className="mr-2 h-5 w-5" />
            Book a Tour Now
          </Link>
        </Button>
      </div>
    </section>
  );
}
