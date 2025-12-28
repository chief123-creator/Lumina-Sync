import { Database, Globe, Shield, Zap } from "lucide-react";

const dataSources = [
  {
    icon: Globe,
    label: "NASA Black Marble",
    description: "VIIRS Day/Night Band",
  },
  {
    icon: Database,
    label: "15+ Years Archive",
    description: "Historical Analysis",
  },
  {
    icon: Zap,
    label: "Real-time Updates",
    description: "Daily Processing",
  },
  {
    icon: Shield,
    label: "Validated Data",
    description: "Quality Assured",
  },
];

const DataSourcesSection = () => {
  return (
    <section className="py-20 border-t border-border/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wider text-muted-foreground mb-2">
            Trusted Data Sources
          </p>
          <h3 className="text-2xl font-semibold">
            Powered by World-Class Satellite Imagery
          </h3>
        </div>

        <div className="flex flex-wrap justify-center gap-8 md:gap-16">
          {dataSources.map((source, index) => (
            <div 
              key={index}
              className="flex flex-col items-center text-center group opacity-0 animate-fade-in"
              style={{ animationDelay: `${0.1 + index * 0.1}s`, animationFillMode: "forwards" }}
            >
              <div className="w-16 h-16 rounded-2xl bg-secondary flex items-center justify-center mb-3 group-hover:bg-secondary/80 transition-colors">
                <source.icon className="w-7 h-7 text-primary" />
              </div>
              <div className="font-medium">{source.label}</div>
              <div className="text-sm text-muted-foreground">{source.description}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DataSourcesSection;
