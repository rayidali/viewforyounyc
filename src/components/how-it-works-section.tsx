import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { MapPin, Video, Send, CreditCard } from "lucide-react";

const steps = [
  {
    icon: <MapPin className="h-10 w-10 text-accent" />,
    title: "1. Book Your Tour",
    description: "Pick a time on Calendly, provide the address, and share any specific instructions or questions you have for the tour.",
  },
  {
    icon: <Video className="h-10 w-10 text-accent" />,
    title: "2. We Get to Work",
    description: "I'll travel to the apartment and record a detailed, personalized video tour focusing on your requests. Pay half before the tour begins.",
  },
  {
    icon: <Send className="h-10 w-10 text-accent" />,
    title: "3. Receive Your Tour",
    description: "Get a comprehensive video walkthrough and all your questions answered. Pay the remaining half only after you have everything you've asked for.",
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-20 md:py-32 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-5xl font-bold font-headline text-primary">How It Works</h2>
          <p className="mt-4 text-lg text-muted-foreground">A simple, transparent process to find your next home.</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="text-center p-8 border-2 border-primary/10 hover:border-primary/30 transition-colors duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-2">
              <CardHeader className="items-center">
                <div className="p-4 bg-accent/10 rounded-full mb-4">
                  {step.icon}
                </div>
                <CardTitle className="text-2xl font-bold text-primary mb-2">{step.title}</CardTitle>
              </CardHeader>
              <CardDescription className="text-base text-muted-foreground">
                {step.description}
              </CardDescription>
            </Card>
          ))}
        </div>
         <div className="mt-12 text-center">
            <div className="inline-flex items-center bg-primary/10 text-primary rounded-lg p-4 border border-primary/20">
                <CreditCard className="h-6 w-6 mr-3" />
                <p className="font-semibold">Flexible Payments: Pay 50% upfront, and 50% upon completion.</p>
            </div>
        </div>
      </div>
    </section>
  );
}
