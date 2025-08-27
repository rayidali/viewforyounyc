import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Check } from "lucide-react";
import Link from "next/link";

const features = [
  "Full HD Video Walkthrough",
  "Your Specific Questions Answered",
  "Close-ups of Any Area",
  "Fast Turnaround Time",
];

export default function PricingSection() {
  return (
    <section id="pricing" className="py-20 md:py-32 bg-card">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">Simple, Transparent Pricing</h2>
          <p className="mt-4 text-lg text-muted-foreground">No hidden fees. Just straightforward value.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <Card className="border-2 border-accent shadow-[8px_8px_0px_0px_hsl(var(--accent))] p-6 flex flex-col">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-accent">Single Tour</CardTitle>
              <CardDescription className="text-base">Perfect for when you've found 'the one'.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold text-primary mb-6">$49</div>
              <ul className="space-y-3">
                {features.map((feature, index) => (
                  <li key={index} className="flex items-center">
                    <Check className="h-5 w-5 text-accent mr-3 flex-shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-[4px_4px_0px_0px_hsl(var(--primary))]">
                <Link href="#book">Book a Single Tour</Link>
              </Button>
            </CardFooter>
          </Card>
          
          <Card className="border-2 border-primary/20 p-6 flex flex-col bg-background/50">
            <CardHeader>
              <CardTitle className="text-3xl font-bold text-primary">Custom Bundles</CardTitle>
              <CardDescription className="text-base">Touring multiple apartments? Let's talk.</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <div className="text-5xl font-extrabold text-primary mb-6">Let's Chat</div>
              <p className="text-muted-foreground">
                If you need multiple apartments toured, I can create a custom package tailored to your needs at a discounted rate. Get in touch to discuss your requirements.
              </p>
            </CardContent>
            <CardFooter>
              <Button asChild size="lg" variant="outline" className="w-full border-primary text-primary hover:bg-primary/10 hover:text-primary shadow-[4px_4px_0px_0px_hsl(var(--primary),0.3)]">
                <Link href="#book">Discuss a Bundle</Link>
              </Button>
            </CardFooter>
          </Card>
        </div>
      </div>
    </section>
  );
}
