
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import Link from "next/link";
import Script from "next/script";
import { Check, Star, Video, Send, MapPin, MessageSquare, Info, Youtube, Instagram, Heart, Trophy, User, Mail } from "lucide-react";
import Image from "next/image";
import Logo from "@/components/logo";
import dynamic from "next/dynamic";

const NYCSkyline3D = dynamic(() => import("@/components/nyc-skyline-3d"), { ssr: false });

const SectionTitle = ({ children }: { children: React.ReactNode }) => (
  <h2 className="text-4xl font-bold text-primary mb-8 text-center uppercase tracking-widest">{children}</h2>
);

const Cloud = ({ style }: { style: React.CSSProperties }) => <div className="cloud" style={style} />;

export default function Home() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-background text-foreground font-body">
      {/* HEADER */}
      <header className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center p-4 bg-background/80 backdrop-blur-sm">
        <Link href="/" className="flex items-center gap-2">
            <Logo className="h-24 w-24" />
            <h1 className="text-2xl font-bold text-primary hidden sm:block">VIEW FOR YOU NYC</h1>
        </Link>
        <div className="flex items-center gap-4">
            <Button asChild variant="ghost">
                <Link href="https://www.tiktok.com/@viewforyounyc?is_from_webapp=1&sender_device=pc" target="_blank">TikTok</Link>
            </Button>
             <Button asChild variant="ghost">
                <Link href="https://instagram.com/justrayid" target="_blank">Instagram</Link>
            </Button>
             <Button onClick={() => setContactOpen(true)} className="bg-accent text-accent-foreground pixel-button hidden md:flex">
                <MessageSquare className="mr-2 h-4 w-4" />
                Get in Touch
            </Button>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8 pt-24">
        {/* HERO */}
        <section className="relative h-[50vh] flex flex-col items-center justify-start text-center overflow-hidden p-4 pt-8 mb-16">
          <div className="absolute inset-0 z-0">
             <Cloud style={{ top: '10%', animationDelay: '0s' }} />
             <Cloud style={{ top: '20%', left: '70vw', width: '120px', animationDelay: '5s' }} />
             <Cloud style={{ top: '50%', left: '20vw', width: '80px', animationDelay: '12s' }} />
             <Cloud style={{ top: '80%', left: '80vw', width: '150px', animationDelay: '8s' }} />
          </div>

          <div className="relative z-10 flex flex-col items-center">
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary">View For You</h1>
            <h1 className="text-5xl md:text-7xl font-bold uppercase tracking-wider text-primary mb-4">NYC</h1>
            <p className="max-w-2xl text-lg mb-8 text-orange-500 whitespace-nowrap">Never rent an apartment sight unseen again. Your eyes and ears on the ground in NYC.</p>
            <Button onClick={() => setContactOpen(true)} size="lg" className="bg-accent text-accent-foreground pixel-button">
                <MessageSquare className="mr-2"/>
                Book Your Tour
            </Button>
          </div>
          <NYCSkyline3D />
        </section>

        {/* WHAT WE DO */}
        <section className="mb-16">
            <SectionTitle>What I Do</SectionTitle>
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
                        <p>Moving to NYC is hard. Finding an apartment you trust, even harder. I will visit any apartment for you, providing detailed video tours and even FaceTime you live from the property so you can rent with confidence from anywhere in the world.</p>
                    </CardContent>
                </Card>
                 <Card className="pixel-border bg-card">
                    <CardHeader className="border-b-2 border-border p-2 px-4 flex-row justify-between items-center">
                        <CardTitle className="text-lg">My Promise</CardTitle>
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
                               "I check your specific concerns.",
                               "Option to FaceTime you live from the property.",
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

        {/* HOW IT WORKS */}
        <section className="mb-16">
            <SectionTitle>How It Works</SectionTitle>
             <div className="relative">
                <div className="absolute left-0 right-0 top-1/2 h-1 bg-primary/20 hidden md:block"></div>
                <div className="relative grid md:grid-cols-3 gap-8 text-center">
                    <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><MapPin className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">1. Reach Out</h3>
                        <p className="text-sm text-foreground/80">DM me on Instagram <Link href="https://ig.me/m/justrayid" target="_blank" className="text-primary underline">@justrayid</Link> with the apartment address and any questions you have.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Video className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">2. I Visit</h3>
                        <p className="text-sm text-foreground/80">I go to the apartment, film a detailed tour, get answers to your questions, and can even FaceTime you from the property.</p>
                    </div>
                     <div className="flex flex-col items-center">
                        <div className="mb-2 p-4 bg-secondary rounded-full border-2 border-primary"><Send className="w-8 h-8 text-primary"/></div>
                        <h3 className="text-xl font-bold mb-2">3. You Decide</h3>
                        <p className="text-sm text-foreground/80">Receive the tour videos and make your decision with confidence.</p>
                    </div>
                </div>
                <p className="text-center text-lg text-muted-foreground mt-8">
                    ⚠️ Disclaimer: I am not a licensed property broker. I am just a dude who lives in NYC providing a viewing service.
                </p>
            </div>
        </section>

        {/* SAMPLES */}
        <section className="mb-16 text-center">
            <SectionTitle>Sample Tours</SectionTitle>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8 justify-items-center">
                <blockquote 
                    className="tiktok-embed" 
                    cite="https://www.tiktok.com/@viewforyounyc/video/7545324771295153422" 
                    data-video-id="7545324771295153422" 
                    style={{maxWidth: "325px", minWidth: "325px"}}
                > 
                    <section> 
                        <a target="_blank" title="@viewforyounyc" href="https://www.tiktok.com/@viewforyounyc?refer=embed">@viewforyounyc</a> tryna start something I toured this apartment for ig:lpablopadres 
                        <a title="nycapartment" target="_blank" href="https://www.tiktok.com/tag/nycapartment?refer=embed">#nycapartment</a> 
                        <a title="apartmenthunting" target="_blank" href="https://www.tiktok.com/tag/apartmenthunting?refer=embed">#apartmenthunting</a> 
                        <a title="nycapartmenttour" target="_blank" href="https://www.tiktok.com/tag/nycapartmenttour?refer=embed">#nycapartmenttour</a> 
                        <a target="_blank" title="♬ original sound - rayid" href="https://www.tiktok.com/music/original-sound-7545324861662055181?refer=embed">♬ original sound - rayid</a> 
                    </section> 
                </blockquote>
                <blockquote 
                    className="tiktok-embed" 
                    cite="https://www.tiktok.com/@viewforyounyc/video/7545327172232154382" 
                    data-video-id="7545327172232154382" 
                    style={{maxWidth: "325px", minWidth: "325px"}}
                > 
                    <section> 
                        <a target="_blank" title="@viewforyounyc" href="https://www.tiktok.com/@viewforyounyc?refer=embed">@viewforyounyc</a> another apartment i toured for ig:sansvisagess 
                        <a title="nycapartment" target="_blank" href="https://www.tiktok.com/tag/nycapartment?refer=embed">#nycapartment</a> 
                        <a title="nycapartmenttour" target="_blank" href="https://www.tiktok.com/tag/nycapartmenttour?refer=embed">#nycapartmenttour</a> 
                        <a title="nycapartmentsearch" target="_blank" href="https://www.tiktok.com/tag/nycapartmentsearch?refer=embed">#nycapartmentsearch</a> 
                        <a title="apartmenthunting" target="_blank" href="https://www.tiktok.com/tag/apartmenthunting?refer=embed">#apartmenthunting</a> 
                        <a target="_blank" title="♬ original sound - rayid" href="https://www.tiktok.com/music/original-sound-7545327259096304397?refer=embed">♬ original sound - rayid</a> 
                    </section> 
                </blockquote>
                <blockquote 
                    className="tiktok-embed" 
                    cite="https://www.tiktok.com/@viewforyounyc/video/7545328670940876045" 
                    data-video-id="7545328670940876045" 
                    style={{maxWidth: "325px", minWidth: "325px"}}
                > 
                    <section> 
                        <a target="_blank" title="@viewforyounyc" href="https://www.tiktok.com/@viewforyounyc?refer=embed">@viewforyounyc</a> another tour i did on behalf of someone who wanted to be anonymous  
                        <a title="nycapartment" target="_blank" href="https://www.tiktok.com/tag/nycapartment?refer=embed">#nycapartment</a> 
                        <a title="nycapartmenttour" target="_blank" href="https://www.tiktok.com/tag/nycapartmenttour?refer=embed">#nycapartmenttour</a> 
                        <a title="nycapartmentsearch" target="_blank" href="https://www.tiktok.com/tag/nycapartmentsearch?refer=embed">#nycapartmentsearch</a> 
                        <a target="_blank" title="♬ original sound - rayid" href="https://www.tiktok.com/music/original-sound-7545328738458258190?refer=embed">♬ original sound - rayid</a> 
                    </section> 
                </blockquote>
                <blockquote 
                    className="tiktok-embed" 
                    cite="https://www.tiktok.com/@viewforyounyc/video/7545331713518439735" 
                    data-video-id="7545331713518439735" 
                    style={{maxWidth: "325px", minWidth: "325px"}}
                > 
                    <section> 
                        <a target="_blank" title="@viewforyounyc" href="https://www.tiktok.com/@viewforyounyc?refer=embed">@viewforyounyc</a> an apartment tour i did on behalf of ig:nicoleoleoe 
                        <a title="nycapartmentsearch" target="_blank" href="https://www.tiktok.com/tag/nycapartmentsearch?refer=embed">#nycapartmentsearch</a> 
                        <a title="nycapartmenttour" target="_blank" href="https://www.tiktok.com/tag/nycapartmenttour?refer=embed">#nycapartmenttour</a> 
                        <a title="nycapartments" target="_blank" href="https://www.tiktok.com/tag/nycapartments?refer=embed">#nycapartments</a> 
                        <a title="apartmenttour" target="_blank" href="https://www.tiktok.com/tag/apartmenttour?refer=embed">#apartmenttour</a> 
                        <a target="_blank" title="♬ original sound rayid" href="https://www.tiktok.com/music/original-sound-rayid-0?refer=embed">♬ original sound rayid</a> 
                    </section> 
                </blockquote>
                <Script async src="https://www.tiktok.com/embed.js"></Script>
            </div>
            <Button asChild className="bg-accent text-accent-foreground pixel-button">
                <Link href="https://www.tiktok.com/@viewforyounyc?is_from_webapp=1&sender_device=pc" target="_blank">
                    <svg role="img" viewBox="0 0 24 24" className="mr-2 h-5 w-5 fill-current" xmlns="http://www.w3.org/2000/svg"><title>TikTok</title><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-2.43.05-4.84-.95-6.6-2.8-1.78-1.88-2.8-4.33-2.8-6.93 0-2.54 1.02-5.02 2.8-6.81 1.77-1.78 4.2-2.76 6.6-2.78.12.56.22 1.12.35 1.68.08.34.15.68.22 1.02-1.16.09-2.29.36-3.3.96-1.02.6-1.88 1.48-2.45 2.59-.58 1.13-.88 2.41-.88 3.72 0 2.47 1.04 4.87 2.85 6.56 1.81 1.7 4.25 2.68 6.78 2.69 2.57 0 4.97-1 6.73-2.71 1.31-1.31 2.1-3.04 2.2-4.85.02-3.23.01-6.46.01-9.69.01-2.19-.04-4.39-.04-6.58-.04-1.46-.48-2.91-1.29-4.14C18.25 1.25 16.03.02 13.43.01c-.31.01-.61.01-.91.02z"/></svg>
                    See More on TikTok
                </Link>
            </Button>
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
                                {[ "Full HD Video", "Your Questions Answered", "Optional FaceTime Call", "Fast Turnaround" ].map(f => <li key={f} className="flex items-center gap-2"><Check className="h-4 w-4 text-primary" /> {f}</li>)}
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
                        { name: "Pablo", review: "View For You helped me and my roommate a lot while looking for a place being from out of town. If you are moving from out of town and don’t know how to look for apartments, try View For You!", insta: "lpablopadres" },
                        { name: "Mia", review: "very honest, reliable, and patient. makes the process very easy. Without him I wouldn't have got an apartment!", insta: "sansvisagess" },
                     ].map((review, i) => (
                        <Card key={i} className="pixel-border">
                            <CardContent className="p-4">
                                <div className="flex mb-2">
                                    {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 text-accent fill-accent" />)}
                                </div>
                                <p className="text-foreground/80 text-sm mb-2">"{review.review}"</p>
                                <div className="text-right">
                                  <p className="font-bold text-primary text-sm">- {review.name}</p>
                                  <Link href={`https://instagram.com/${review.insta}`} target="_blank" className="text-sm text-muted-foreground hover:underline">@{review.insta}</Link>
                                </div>
                            </CardContent>
                        </Card>
                     ))}
                 </div>
                <p className="text-lg text-muted-foreground mt-4 text-center">These are real people, not bots. You can text them on their mentioned Insta to confirm that I'm legit and this is indeed a helpful service.</p>
            </div>
        </section>

      </main>
        
      {/* CONTACT MODAL */}
      <Dialog open={contactOpen} onOpenChange={setContactOpen}>
        <DialogContent className="pixel-border bg-card sm:max-w-md">
          <DialogHeader className="text-center sm:text-center">
            <DialogTitle className="text-2xl font-bold text-primary uppercase tracking-wider">Get in Touch</DialogTitle>
            <DialogDescription className="text-foreground/80">
              The best way to reach me is via Instagram DM.
            </DialogDescription>
          </DialogHeader>
          <div className="flex flex-col gap-4 pt-2">
            <Button asChild size="lg" className="bg-accent text-accent-foreground pixel-button w-full">
              <Link href="https://ig.me/m/justrayid" target="_blank">
                <Instagram className="mr-2 h-5 w-5" />
                DM me @justrayid
              </Link>
            </Button>
            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border" />
              <span className="text-xs text-muted-foreground uppercase tracking-wider">or</span>
              <div className="h-px flex-1 bg-border" />
            </div>
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">{"Don't have Instagram? Email me instead."}</p>
              <Button asChild variant="outline" className="pixel-border w-full">
                <Link href="mailto:rayidam@clemson.edu">
                  <Mail className="mr-2 h-4 w-4" />
                  rayidam@clemson.edu
                </Link>
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <footer className="container mx-auto px-4 py-8 text-center pixel-border-t">
        <p className="text-xs text-muted-foreground">&copy; {new Date().getFullYear()} View For You NYC. All rights reserved.</p>
        <div className="flex items-center justify-center gap-4 mt-2">
            <Link href="https://www.tiktok.com/@viewforyounyc?is_from_webapp=1&sender_device=pc" aria-label="TikTok"><p className="text-sm">TikTok</p></Link>
            <Link href="https://instagram.com/justrayid" aria-label="Instagram"><p className="text-sm">Instagram</p></Link>
        </div>
      </footer>
    </div>
  );
}
    

  
