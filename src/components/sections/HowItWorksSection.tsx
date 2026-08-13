import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

const travelModeSteps = [
  "Long-press the map to drop your destination pin",
  "Tap Start Trip — see your route and live ETA",
  "Get alerted ~10 minutes out, then again on arrival",
];

const groupTravelSteps = [
  "Enter your name and create a new group, or join with a friend's code",
  "Share the invite code or link so friends can join",
  "See everyone as a live colored pin, set a shared destination",
  "Tap any chip for directions to the destination or that member",
];

export const HowItWorksSection = () => {
  return (
    <section className="py-24 px-6 relative bg-secondary/40">
      <div className="container max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            How it <span className="text-primary">works</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Two modes, both built to get you where you're going without watching the map
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="gradient-card border-primary/10">
            <CardHeader>
              <CardTitle className="text-2xl">Travel Mode</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {travelModeSteps.map((step, i) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>

          <Card className="gradient-card border-primary/10">
            <CardHeader>
              <CardTitle className="text-2xl">Group Travel</CardTitle>
            </CardHeader>
            <CardContent>
              <ol className="space-y-4">
                {groupTravelSteps.map((step, i) => (
                  <li key={step} className="flex gap-4 items-start">
                    <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary/10 text-primary font-semibold text-sm flex items-center justify-center">
                      {i + 1}
                    </span>
                    <span className="text-muted-foreground pt-0.5">{step}</span>
                  </li>
                ))}
              </ol>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};
