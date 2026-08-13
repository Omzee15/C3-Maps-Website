import { BellRing, Users, MapPinned, Link2, Navigation, Radar } from "lucide-react";
import { FeatureCard } from "@/components/FeatureCard";

const features = [
  {
    icon: BellRing,
    title: "Arrival Alerts",
    description:
      "Drop a pin on your destination and get alerted 10 minutes before you arrive — notification, vibration, and in-app alert.",
  },
  {
    icon: Users,
    title: "Group Travel",
    description:
      "Create a group and travel together. Everyone's live location shows up as a colored pin on a shared map.",
  },
  {
    icon: Link2,
    title: "Instant Invites",
    description:
      "Share a simple invite code or deep link to bring friends into your group in seconds — no accounts required.",
  },
  {
    icon: MapPinned,
    title: "Shared Destination",
    description:
      "Set one final destination for the whole group, visible to everyone, updated in real time.",
  },
  {
    icon: Navigation,
    title: "Directions to Anyone",
    description:
      "Get routing and ETA to the group's destination — or straight to any member of your group.",
  },
  {
    icon: Radar,
    title: "Live ETA Tracking",
    description:
      "Routes and estimated time of arrival update continuously as you move, powered by real-time routing.",
  },
];

export const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 px-6 relative">
      <div className="container max-w-7xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Built for <span className="text-primary">real trips</span>, with real friends
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Everything you need to relax on your commute and stay connected on group trips
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <FeatureCard key={feature.title} {...feature} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};
