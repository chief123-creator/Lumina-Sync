import { ArrowRight, Satellite } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import GlobeVisualization from "./GlobeVisualization";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Effects */}
      <div className="absolute inset-0 data-grid opacity-30" />
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 80% 50% at 50% -20%, hsl(186 100% 50% / 0.15), transparent)"
        }}
      />
      
      {/* Globe Visualization */}
      <div className="absolute inset-0 flex items-center justify-center opacity-60">
        <GlobeVisualization />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 text-center">
        <div className="max-w-4xl mx-auto space-y-8">
          {/* Badge */}
          <div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/80 backdrop-blur-sm border border-border/50 animate-fade-in"
            style={{ animationDelay: "0.1s" }}
          >
            <Satellite className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-muted-foreground">
              Powered by NASA Black Marble Data
            </span>
          </div>

          {/* Title */}
          <h1 
            className="text-5xl md:text-7xl font-bold tracking-tight opacity-0 animate-fade-in"
            style={{ animationDelay: "0.2s" }}
          >
            <span className="gradient-text">LuminaSync</span>
          </h1>

          {/* Subtitle */}
          <p 
            className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto leading-relaxed opacity-0 animate-fade-in"
            style={{ animationDelay: "0.3s" }}
          >
            Nightlight Intelligence for Economic & Ecological Insights
          </p>

          {/* Description */}
          <p 
            className="text-base text-muted-foreground/80 max-w-xl mx-auto opacity-0 animate-fade-in"
            style={{ animationDelay: "0.4s" }}
          >
            Harness satellite-based Sum of Lights (SOL) analytics to forecast economic 
            activity and monitor ecological light pollution with unprecedented accuracy.
          </p>

          {/* CTA Buttons */}
          <div 
            className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 opacity-0 animate-fade-in"
            style={{ animationDelay: "0.5s" }}
          >
            <Button asChild variant="glow" size="xl">
              <Link to="/dashboard">
                Launch Dashboard
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="glass" size="xl">
              <Link to="/economic">
                Explore Analytics
              </Link>
            </Button>
          </div>

          {/* Stats */}
          <div 
            className="grid grid-cols-3 gap-8 pt-16 max-w-2xl mx-auto opacity-0 animate-fade-in"
            style={{ animationDelay: "0.6s" }}
          >
            {[
              { value: "195+", label: "Countries Monitored" },
              { value: "15Yr", label: "Historical Data" },
              { value: "99.9%", label: "Data Accuracy" },
            ].map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-3xl md:text-4xl font-bold gradient-text">{stat.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
