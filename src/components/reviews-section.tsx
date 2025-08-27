import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Star } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";


const reviews = [
  {
    name: "Jessica L.",
    handle: "@jess_in_the_city",
    review: "Absolutely essential service for anyone apartment hunting from out of state. Ray was so thorough and showed me everything I asked for. Saved me a flight!",
    avatar: "JL",
  },
  {
    name: "Mike P.",
    handle: "@mp_codes",
    review: "I couldn't take time off work to see a place in Brooklyn. This was a lifesaver. The video quality was great and the turnaround was super fast. Highly recommend.",
    avatar: "MP",
  },
  {
    name: "Chloe B.",
    handle: "@chloebruns",
    review: "Found a no-fee apartment on StreetEasy but was skeptical. The tour gave me the confidence to apply immediately. 10/10 service.",
    avatar: "CB",
  },
  {
    name: "David R.",
    handle: "@davidrentz",
    review: "The peace of mind is worth every penny. Way better than relying on a broker's 15-second video. You get to see the real deal.",
    avatar: "DR",
  },
];

export default function ReviewsSection() {
  return (
    <section id="reviews" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">What Renters Are Saying</h2>
          <p className="mt-4 text-lg text-muted-foreground">Real reviews from real clients.</p>
        </div>
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full max-w-4xl mx-auto"
        >
          <CarouselContent>
            {reviews.map((item, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/2">
                <div className="p-1">
                  <Card className="h-full flex flex-col justify-between p-6 border-2 border-primary/10 shadow-lg">
                    <div>
                      <div className="flex mb-4">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 text-accent fill-accent" />
                        ))}
                      </div>
                      <CardContent className="p-0 text-muted-foreground">
                        <p>"{item.review}"</p>
                      </CardContent>
                    </div>
                    <div className="flex items-center mt-6 pt-6 border-t border-border">
                        <Avatar>
                            <AvatarImage src={`https://picsum.photos/seed/${item.avatar}/40/40`} />
                            <AvatarFallback>{item.avatar}</AvatarFallback>
                        </Avatar>
                      <div className="ml-4">
                        <p className="font-bold text-primary">{item.name}</p>
                        <p className="text-sm text-muted-foreground">{item.handle}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="shadow-md border-primary/20" />
          <CarouselNext className="shadow-md border-primary/20" />
        </Carousel>
      </div>
    </section>
  );
}
