import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, MapPin } from "lucide-react";
import appIcon from "@/assets/app-icon.png";

export const HeroSection = () => {
  const scrollToFeatures = () => {
    document.getElementById("features")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center px-6 py-20 gradient-hero overflow-hidden">
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      </div>

      <div className="container max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col items-center text-center space-y-8">
          <img
            src={appIcon}
            alt="C3 Maps app icon"
            className="w-20 h-20 rounded-2xl shadow-xl border border-primary/20"
          />

          <Badge
            variant="secondary"
            className="px-4 py-2 text-sm font-medium border border-primary/20 bg-card/50 backdrop-blur-sm"
          >
            <MapPin className="w-3.5 h-3.5 mr-2 text-primary" />
            Never miss your stop again
          </Badge>

          <h1 className="text-5xl md:text-7xl font-bold tracking-tight max-w-4xl">
            Travel smarter with{" "}
            <span className="text-primary bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">
              C3 Maps
            </span>
          </h1>

          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl leading-relaxed">
            Get alerted before your stop, and share live location with friends
            on the way to a shared destination.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Button
              size="lg"
              onClick={scrollToFeatures}
              className="group bg-primary hover:bg-primary/90 text-primary-foreground font-semibold px-8 glow-subtle hover:glow-primary transition-smooth"
            >
              Explore Features
              <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
