import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, Zap, Calendar, Globe, Settings, Clock, Bell } from "lucide-react";
import { Button } from "@/components/ui/button";

const features = [
  {
    icon: <Zap className="text-primary" size={20} />,
    title: "Smart Scheduling",
    description: "AI-powered suggestions find the best time for all participants.",
    highlight: true
  },
  {
    icon: <Calendar className="text-primary" size={20} />,
    title: "Calendar Sync",
    description: "Seamless integration with Google, Outlook, and Apple calendars.",
  },
  {
    icon: <Globe className="text-primary" size={20} />,
    title: "Timezone Detection",
    description: "Automatic timezone adjustment for global teams.",
  },
  {
    icon: <Settings className="text-primary" size={20} />,
    title: "Custom Availability",
    description: "Set your available hours with precision controls.",
  },
  {
    icon: <Clock className="text-primary" size={20} />,
    title: "Meeting Buffers",
    description: "Add buffers between meetings to avoid back-to-back calls.",
  },
  {
    icon: <Bell className="text-primary" size={20} />,
    title: "Smart Reminders",
    description: "Automated reminders via email or SMS to reduce no-shows.",
  },
];

export default function FeaturesPage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-12 md:mb-16">
        <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight mb-4">
          Powerful Scheduling Features
        </h1>
        <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
          Everything you need to schedule meetings effortlessly
        </p>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {features.map((feature, index) => (
          <Card 
            key={index}
            className={`h-full transition-all hover:shadow-lg ${feature.highlight ? "border-primary border-2" : ""}`}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center space-x-4">
                <div className={`p-2 rounded-lg ${feature.highlight ? "bg-primary/10" : "bg-muted"}`}>
                  {feature.icon}
                </div>
                <CardTitle className="text-lg">{feature.title}</CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{feature.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="mt-16 text-center">
        <div className="bg-secondary/50 rounded-xl p-8 max-w-4xl mx-auto">
          <h3 className="text-2xl font-semibold mb-4">Ready to transform your scheduling?</h3>
          <p className="text-muted-foreground mb-6">
            Join thousands of teams who save hours every week with our smart scheduling platform.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="px-8">
              See Live Demo
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}