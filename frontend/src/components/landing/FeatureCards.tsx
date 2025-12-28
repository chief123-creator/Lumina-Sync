import { TrendingUp, Map, TreePine, BarChart3 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";

const features = [
  {
    icon: TrendingUp,
    title: "Economic Forecasting",
    description: "Predict GDP growth and economic trends using nightlight intensity analysis. Correlate Sum of Lights data with financial indicators.",
    gradient: "from-primary to-blue-400",
  },
  {
    icon: Map,
    title: "Urban Expansion Tracking",
    description: "Monitor city growth patterns and infrastructure development through temporal nightlight comparisons and spatial analysis.",
    gradient: "from-accent to-orange-400",
  },
  {
    icon: TreePine,
    title: "Ecological Monitoring",
    description: "Detect light pollution encroachment near protected forests and dark-sky reserves. Assess nocturnal ecosystem impact.",
    gradient: "from-success to-emerald-400",
  },
  {
    icon: BarChart3,
    title: "Multi-Region Analytics",
    description: "Compare nightlight metrics across cities, regions, and countries. Generate detailed reports with actionable insights.",
    gradient: "from-purple-500 to-pink-400",
  },
];

const FeatureCards = () => {
  return (
    <section className="py-24 relative">
      <div 
        className="absolute inset-0"
        style={{
          background: "radial-gradient(ellipse 60% 40% at 50% 100%, hsl(186 100% 50% / 0.05), transparent)"
        }}
      />
      
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Comprehensive <span className="gradient-text">Analytics Suite</span>
          </h2>
          <p className="text-muted-foreground text-lg">
            Transform satellite nightlight data into actionable economic and ecological intelligence
          </p>
        </div>

        {/* Feature Grid */}
        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              variant="glow"
              className="group cursor-pointer opacity-0 animate-fade-in-up"
              style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: "forwards" }}
            >
              <CardHeader>
                <div className="flex items-start gap-4">
                  <div 
                    className={`p-3 rounded-xl bg-gradient-to-br ${feature.gradient} opacity-90 group-hover:opacity-100 transition-opacity`}
                  >
                    <feature.icon className="w-6 h-6 text-background" />
                  </div>
                  <div className="space-y-1">
                    <CardTitle className="text-xl group-hover:text-primary transition-colors">
                      {feature.title}
                    </CardTitle>
                    <CardDescription className="text-base leading-relaxed">
                      {feature.description}
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeatureCards;
