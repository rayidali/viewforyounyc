import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { Check, Star, Video, Send, MapPin, Calendar, Info, Youtube, Instagram, Heart, Trophy, User, MessageSquare } from "lucide-react";
import Image from "next/image";
import Logo from "@/components/logo";

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl font-bold text-primary mb-8 text-center uppercase tracking-widest">{children}</h2>
);

const Cloud = ({ style }: { style: React.CSSProperties }) => <div className="cloud" style={style} />;

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
            <Logo className="h-8 w-8 text-primary" />
            <h1 className="text-2xl font-bold text-primary hidden sm:block">DOORSTEP TOURS NYC</h1>
        </Link>
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost">
                <Link href="https://tiktok.com" target="_blank">TikTok</Link>
            </Button>
             <Button asChild variant="ghost">
                <Link href="https://instagram.com" target="_blank">Instagram</Link>
            </Button>
             <Button asChild className="bg-accent text-accent-foreground pixel-button hidden md:flex">
                <Link href="https://calendly.com/rayidam-g/apartment-tour" target="_blank">Book a Tour</Link>
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pt-24">
        {/* HERO */}
        <section className="relative h-[50vh] flex flex-col items-center justify-center text-center overflow-hidden p-4 mb-16">
          <div className="absolute inset-0">
             <Cloud style={{ top: '10%', animationDelay: '0s' }} />
             <Cloud style={{ top: '20%', left: '70vw', width: '120px', animationDelay: '5s' }} />
             <Cloud style={{ top: '50%', left: '20vw', width: '80px', animationDelay: '12s' }} />
             <Cloud style={{ top: '80%', left: '80vw', width: '150px', animationDelay: '8s' }} />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary">Doorstep</h1>
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary mb-4">Tours NYC</h1>
            <p className="max-w-xl text-lg mb-8 text-foreground/80">Never rent an apartment sight unseen again. Your eyes and ears on the ground in NYC.</p>
            <Button asChild size="lg" className="bg-accent text-accent-foreground pixel-button">
                <Link href="https://calendly.com/rayidam-g/apartment-tour" target="_blank">
                    <Calendar className="mr-2"/>
                    Start Your Tour
                </Link>
            </Button>
          </div>
          <div className="absolute bottom-0 left-0 right-0 h-20 bg-repeat-x bg-[url('/cityscape.svg')] animate-[pan_20s_linear_infinite]" style={{backgroundSize: 'auto 100%'}}></div>
        </section>

        {/* WHAT WE DO */}
        <section className="mb-16">
            <SectionTitle>What We Do</SectionTitle>
            <div className="grid md:grid-cols-2 gap-8 items-center">
                <Card className="pixel-border bg-card">
                    <CardHeader className="border-b-2 border-border p-2 px-4 flex-row justify-between items-center">
                        <CardTitle className="text-lg">Welcome!</CardTitle>
                        <div className="flex gap-1">
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6 text-center">
                        <User className="mx-auto h-16 w-16 text-primary mb-4 p-2 bg-primary/10 rounded-full" />
                        <p>Moving to NYC is hard. Finding an apartment you trust, even harder. We visit any apartment for you, providing detailed video tours so you can rent with confidence from anywhere in the world.</p>
                    </CardContent>
                </Card>
                 <Card className="pixel-border bg-card">
                    <CardHeader className="border-b-2 border-border p-2 px-4 flex-row justify-between items-center">
                        <CardTitle className="text-lg">Our Promise</CardTitle>
                        <div className="flex gap-1">
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                            <span className="w-3 h-3 rounded-full bg-muted"></span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-6">
                        <ul className="space-y-4">
                           {[
                               "Honest, unbiased video walkthroughs.",
                               "We check your specific concerns.",
                               "Fast turnaround, because NYC doesn't wait.",
                           ].map(item => (
                                <li key={item} className="flex items-center gap-3">
                                    <div className="w-4 h-4 border-2 border-primary rounded-sm flex items-center justify-center">
                                        <Check className="w-3 h-3 text-primary"/>
                                    </div>
                                    <span>{item}</span>
                                </li>
                           ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>
        </section>


        {/* SAMPLES */}
        <section className="mb-16">
            <SectionTitle>Sample Tours</SectionTitle>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {[
                    { id: 1, hint: "modern kitchen", width: 300, height: 400 },
                    { id: 2, hint: "living room", width: 300, height: 400 },
                    { id: 3, hint: "bedroom view", width: 300, height: 400 },
                    { id: 4, hint: "small bathroom", width: 300, height: 400 },
                ].map((sample) => (
                    <Link href="#" key={sample.id} className="group block">
                        <Card className="overflow-hidden pixel-border transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
                            <Image
                                src={`https://picsum.photos/${sample.width}/${sample.height}?random=${sample.id}`}
                                alt={`Sample tour thumbnail ${sample.id}`}
                                data-ai-hint={sample.hint}
                                width={sample.width}
                                height={sample.height}
                                className="w-full h-auto object-cover"
                            />
                        </Card>
                    </Link>
                ))}
            </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="mb-16">
            <SectionTitle>How It Works</SectionTitle>
             <div className="relative">
                <div className="absolute left-0 right-0 top-1/2 h-1 bg-primary/20 hidden md:block"></div>
                <div className="relative grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><MapPin className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">1. Book a Tour</h3>
                        <p className="text-sm text-foreground/80">Pick a time on Calendly and provide the apartment address and any questions.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Video className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">2. We Visit</h3>
                        <p className="text-sm text-foreground/80">We go to the apartment, film a detailed tour, and get answers to your questions.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Send className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">3. You Decide</h3>
                        <p className="text-sm text-foreground/80">Receive your private video link and make your decision with confidence.</p>
                    </div>
                </div>
            </div>
        </section>

        {/* PRICING & REVIEWS */}
        <section className="grid md:grid-cols-2 gap-8 mb-16">
            <div>
                <SectionTitle>Pricing</SectionTitle>
                <div className="space-y-4">
                    <Card className="pixel-border bg-secondary/50">
                        <CardContent className="p-6">
                            <h3 className="text-2xl font-bold text-primary">Single Tour</h3>
                            <p className="text-4xl font-bold my-2">$49</p>
                            <ul className="text-sm space-y-1 text-foreground/80">
                                {[ "Full HD Video", "Your Questions Answered", "Fast Turnaround" ].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {f}</li>)}
                            </ul>
                        </CardContent>
                    </Card>
                    <Card className="pixel-border">
                        <CardContent className="p-6">
                             <h3 className="text-2xl font-bold">Custom Bundles</h3>
                             <p className="text-sm text-foreground/80 mt-2">Need multiple tours? Let's chat for a custom package.</p>
                        </CardContent>
                    </Card>
                </div>
            </div>
            <div>
                 <SectionTitle>Reviews</SectionTitle>
                 <div className="space-y-4">
                     {[
                        { name: "Jessica L.", review: "Absolutely essential service... Saved me a flight!" },
                        { name: "Mike P.", review: "Couldn't take time off work... This was a lifesaver." },
                     ].map((review, i) => (
                        <Card key={i} className="pixel-border">
                            <CardContent className="p-4">
                                <div className="flex mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-accent fill-accent" />)}
                                </div>
                                <p className="text-foreground/80 text-sm mb-2">"{review.review}"</p>
                                <p className="font-bold text-primary text-right text-sm">- {review.name}</p>
                            </CardContent>
                        </Card>
                     ))}
                 </div>
            </div>
        </section>

      </main>
        
      <footer className="container mx-auto px-4 py-8 text-center pixel-border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} Doorstep Tours NYC. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 mt-2">
            <Link href="https://tiktok.com" aria-label="TikTok"><p className="text-sm">TikTok</p></Link>
            <Link href="https://instagram.com" aria-label="Instagram"><p className="text-sm">Instagram</p></Link>
        </div>
      </footer>
    </div>
  );
}
