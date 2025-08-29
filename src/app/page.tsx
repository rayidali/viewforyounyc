import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Check, Star, Video, Send, MapPin, Calendar, Info, Youtube, Instagram } from "lucide-react";
import Image from "next/image";
import Logo from "@/components/logo";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground p-2 sm:p-4 font-body flex flex-col gap-4 pixel-border">
      <header className="flex-shrink-0 flex justify-between items-center bg-card p-4 pixel-box-shadow">
        <div className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary hidden sm:block">DOORSTEP TOURS NYC</h1>
            <h1 className="text-xl font-bold text-primary sm:hidden">D T-NYC</h1>
        </div>
        <div className="hidden md:flex items-center gap-4">
            <Button asChild variant="ghost">
                <Link href="https://tiktok.com">TikTok</Link>
            </Button>
             <Button asChild variant="ghost">
                <Link href="https://instagram.com">Instagram</Link>
            </Button>
        </div>
        <Button asChild className="bg-accent text-accent-foreground pixel-box-shadow-hover">
            <Link href="https://calendly.com/rayidam-g/apartment-tour" target="_blank" rel="noopener noreferrer">Book Now</Link>
        </Button>
      </header>

      <main className="flex-grow grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left Column */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Card className="flex-grow flex flex-col pixel-box-shadow">
            <CardHeader>
              <CardTitle>Never Rent an Apartment Sight Unseen Again</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-center items-center text-center gap-4">
                <p className="text-lg text-muted-foreground">
                    Get a personalized, on-demand video tour of any NYC apartment, straight to your phone. We are your eyes and ears on the ground.
                </p>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 w-full">
                   { [
                      { id: 1, hint: "modern kitchen", width: 300, height: 400 },
                      { id: 2, hint: "living room", width: 300, height: 400 },
                      { id: 3, hint: "bedroom view", width: 300, height: 400 },
                      { id: 4, hint: "small bathroom", width: 300, height: 400 },
                    ].map((sample) => (
                        <Link href="#" key={sample.id} className="group block">
                            <Card className="overflow-hidden border-2 border-primary/20 group-hover:border-accent transition-all duration-300 group-hover:pixel-box-shadow-hover">
                                <Image
                                    src={`https://picsum.photos/${sample.width}/${sample.height}?random=${sample.id}`}
                                    alt={`Sample tour thumbnail ${sample.id}`}
                                    data-ai-hint={sample.hint}
                                    width={sample.width}
                                    height={sample.height}
                                    className="w-full h-auto object-cover transition-transform duration-300 group-hover:scale-105"
                                />
                            </Card>
                        </Link>
                    ))}
                </div>
            </CardContent>
          </Card>
          <Card className="pixel-box-shadow">
             <CardHeader>
              <CardTitle>What Renters Are Saying</CardTitle>
            </CardHeader>
            <CardContent className="grid md:grid-cols-2 gap-4">
                 {[
                    { name: "Jessica L.", review: "Absolutely essential service... Saved me a flight!" },
                    { name: "Mike P.", review: "Couldn't take time off work... This was a lifesaver." },
                 ].map((review, i) => (
                    <div key={i} className="flex flex-col gap-2 p-4 border rounded-lg bg-background">
                        <div className="flex">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-accent fill-accent" />)}
                        </div>
                        <p className="text-muted-foreground text-sm">"{review.review}"</p>
                        <p className="font-bold text-primary text-right">- {review.name}</p>
                    </div>
                 ))}
            </CardContent>
          </Card>
        </div>

        {/* Right Column */}
        <div className="lg:col-span-1 flex flex-col gap-4">
          <Card className="pixel-box-shadow">
            <CardHeader>
              <CardTitle>Simple Pricing</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
                <div className="p-4 border-2 border-accent rounded-lg pixel-box-shadow">
                    <h3 className="text-xl font-bold text-accent">Single Tour: $49</h3>
                    <ul className="mt-2 text-sm space-y-1">
                        {[ "Full HD Video", "Your Questions Answered", "Fast Turnaround" ].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-accent" /> {f}</li>)}
                    </ul>
                </div>
                <div className="p-4 border rounded-lg">
                    <h3 className="text-xl font-bold">Custom Bundles</h3>
                    <p className="text-sm text-muted-foreground mt-1">Need multiple tours? Let's chat for a discount.</p>
                </div>
            </CardContent>
          </Card>
           <Card className="flex-grow flex flex-col pixel-box-shadow">
            <CardHeader>
              <CardTitle>How It Works</CardTitle>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-around gap-4">
                {[
                    { icon: <MapPin/>, text: "Book a time & provide apartment details." },
                    { icon: <Video/>, text: "We go, record a detailed video, and answer your questions." },
                    { icon: <Send/>, text: "Receive your personalized tour video." },
                ].map((step, i) => (
                    <div key={i} className="flex items-center gap-4">
                        <div className="bg-primary/20 p-2 rounded-md text-primary">{step.icon}</div>
                        <p className="text-sm flex-1">{step.text}</p>
                    </div>
                ))}
            </CardContent>
          </Card>
           <Card className="pixel-box-shadow">
            <CardHeader>
              <CardTitle>Book Your Tour</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-start gap-3 bg-primary/10 p-3 rounded-lg text-sm mb-4">
                    <Info className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                    <p>Include the address, broker contact, and any specific questions in your booking notes.</p>
                </div>
                <Button asChild size="lg" className="w-full bg-accent text-accent-foreground pixel-box-shadow-hover">
                    <Link href="https://calendly.com/rayidam-g/apartment-tour" target="_blank" rel="noopener noreferrer">
                        <Calendar className="mr-2" />
                        Schedule on Calendly
                    </Link>
                </Button>
            </CardContent>
          </Card>
        </div>
      </main>
        
      <footer className="flex-shrink-0 bg-card p-3 pixel-box-shadow flex justify-between items-center">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Doorstep Tours NYC. All rights reserved.</p>
        <div className="flex items-center gap-3">
            <Link href="#" aria-label="TikTok"><Youtube className="w-5 h-5" /></Link>
            <Link href="#" aria-label="Instagram"><Instagram className="w-5 h-5" /></Link>
        </div>
      </footer>
    </div>
  );
}
