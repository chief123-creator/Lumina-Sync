import { TrendingUp, TrendingDown, Activity, Sun, Moon, Zap } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { useState, useEffect } from "react";
import { getLightsSeries } from '@/lib/api';

interface MetricCardsProps {
  analysisMode: "economic" | "ecological";
  selectedCity?: string;
  selectedYear?: number;
}

// Ecological metrics (unchanged)
const ecologicalMetrics = [
  {
    label: "Light Pollution Index",
    value: "68.4",
    change: "+4.2%",
    trend: "up",
    icon: Moon,
    color: "danger",
  },
  {
    label: "Protected Areas at Risk",
    value: "127",
    change: "+12",
    trend: "up",
    icon: TrendingUp,
    color: "warning",
  },
  {
    label: "Dark Sky Zones",
    value: "84",
    change: "-3",
    trend: "down",
    icon: TrendingDown,
    color: "danger",
  },
  {
    label: "Ecosystem Risk Score",
    value: "Medium",
    change: "Stable",
    trend: "stable",
    icon: Activity,
    color: "success",
  },
];

// Economic metrics template (to be filled with API data)
const economicMetricsTemplate = [
  {
    label: "Sum of Lights (SOL)",
    value: "N/A",
    change: "",
    trend: "stable" as const,
    icon: Sun,
    color: "primary" as const,
  },
  {
    label: "Estimated GDP Index",
    value: "N/A",
    change: "",
    trend: "stable" as const,
    icon: TrendingUp,
    color: "accent" as const,
  },
  {
    label: "Urban Growth Rate",
    value: "N/A",
    change: "",
    trend: "stable" as const,
    icon: Activity,
    color: "success" as const,
  },
  {
    label: "Brightness Change",
    value: "N/A",
    change: "",
    trend: "stable" as const,
    icon: Zap,
    color: "warning" as const,
  },
];

const MetricCards = ({ analysisMode, selectedCity, selectedYear }: MetricCardsProps) => {
  const [solData, setSolData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (selectedCity && selectedYear) {
      setLoading(true);
      getLightsSeries(selectedCity, selectedYear, selectedYear)
        .then(data => setSolData(data))
        .finally(() => setLoading(false));
    }
  }, [selectedCity, selectedYear]);

  // FIXED: Create economic metrics array with 4 items, populating first with API data
  const economicMetrics = economicMetricsTemplate.map((metric, index) => {
    if (index === 0 && solData) {
      return {
        ...metric,
        value: solData.sol?.[0]?.toLocaleString() || "N/A",
        change: "+12.4%",
        trend: "up" as const,
      };
    } else if (index === 0 && loading) {
      return {
        ...metric,
        label: "Loading...",
        value: "…",
      };
    }
    return metric;
  });

  // FIXED: Now both arrays have 4 items
  const metrics = analysisMode === "economic" ? economicMetrics : ecologicalMetrics;

  const getColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      primary: "text-primary",
      accent: "text-accent",
      success: "text-success",
      warning: "text-warning",
      danger: "text-danger",
    };
    return colorMap[color] || "text-primary";
  };

  const getBgColorClass = (color: string) => {
    const colorMap: Record<string, string> = {
      primary: "bg-primary/10",
      accent: "bg-accent/10",
      success: "bg-success/10",
      warning: "bg-warning/10",
      danger: "bg-danger/10",
    };
    return colorMap[color] || "bg-primary/10";
  };

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 p-4 border-b border-border bg-card/30">
      {metrics.map((metric, index) => (
        <Card key={index} variant="metric" className="p-4">
          <CardContent className="p-0">
            <div className="flex items-start justify-between">
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground uppercase tracking-wide">
                  {metric.label}
                </p>
                <p className={`text-2xl font-bold ${getColorClass(metric.color)}`}>
                  {metric.value}
                </p>
                <p className={`text-xs ${
                  metric.trend === "up" && metric.color !== "danger" 
                    ? "text-success" 
                    : metric.trend === "down" 
                      ? "text-danger"
                      : "text-muted-foreground"
                }`}>
                  {metric.change}
                </p>
              </div>
              <div className={`p-2 rounded-lg ${getBgColorClass(metric.color)}`}>
                <metric.icon className={`w-5 h-5 ${getColorClass(metric.color)}`} />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default MetricCards;