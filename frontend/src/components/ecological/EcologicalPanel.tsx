import { useState } from "react";
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { AlertTriangle, Shield, TreePine, Moon, TrendingUp, TrendingDown } from "lucide-react";

const pollutionTrend = [
  { year: "2012", pollution: 45, protected: 156 },
  { year: "2014", pollution: 48, protected: 152 },
  { year: "2016", pollution: 52, protected: 148 },
  { year: "2018", pollution: 58, protected: 142 },
  { year: "2020", pollution: 54, protected: 139 },
  { year: "2022", pollution: 62, protected: 135 },
  { year: "2024", pollution: 68, protected: 127 },
];

const encroachmentZones = [
  { name: "Amazon Basin", risk: 78, change: +12, status: "critical" },
  { name: "Borneo Rainforest", risk: 65, change: +8, status: "high" },
  { name: "Congo Basin", risk: 42, change: +5, status: "moderate" },
  { name: "Yellowstone", risk: 28, change: -2, status: "low" },
  { name: "Great Barrier Coast", risk: 35, change: +3, status: "moderate" },
  { name: "Serengeti", risk: 22, change: -1, status: "low" },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-border">
        <p className="text-sm font-medium mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const EcologicalPanel = () => {
  const [timeComparison, setTimeComparison] = useState([2018, 2024]);

  const getRiskColor = (status: string) => {
    switch (status) {
      case "critical": return "text-danger bg-danger/10 border-danger/30";
      case "high": return "text-warning bg-warning/10 border-warning/30";
      case "moderate": return "text-accent bg-accent/10 border-accent/30";
      case "low": return "text-success bg-success/10 border-success/30";
      default: return "text-muted-foreground bg-muted";
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "critical": return <Badge variant="destructive">Critical</Badge>;
      case "high": return <Badge className="bg-warning/20 text-warning border-warning/30">High Risk</Badge>;
      case "moderate": return <Badge className="bg-accent/20 text-accent border-accent/30">Moderate</Badge>;
      case "low": return <Badge className="bg-success/20 text-success border-success/30">Protected</Badge>;
      default: return null;
    }
  };

  return (
    <div className="space-y-6">
      {/* Risk Gauge */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Moon className="w-5 h-5 text-primary" />
            Nocturnal Ecosystem Risk Level
          </CardTitle>
          <CardDescription>Global light pollution impact assessment</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-center py-8">
            <div className="relative w-64 h-32">
              {/* Gauge Background */}
              <svg viewBox="0 0 200 100" className="w-full h-full">
                <defs>
                  <linearGradient id="gaugeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="hsl(142, 76%, 45%)" />
                    <stop offset="50%" stopColor="hsl(55, 100%, 50%)" />
                    <stop offset="100%" stopColor="hsl(0, 84%, 60%)" />
                  </linearGradient>
                </defs>
                {/* Background arc */}
                <path
                  d="M 20 90 A 80 80 0 0 1 180 90"
                  fill="none"
                  stroke="hsl(222, 30%, 18%)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
                {/* Value arc (68% = ~122 degrees out of 180) */}
                <path
                  d="M 20 90 A 80 80 0 0 1 156 42"
                  fill="none"
                  stroke="url(#gaugeGradient)"
                  strokeWidth="16"
                  strokeLinecap="round"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-end pb-2">
                <span className="text-4xl font-bold text-warning">68.4</span>
                <span className="text-sm text-muted-foreground">Medium-High Risk</span>
              </div>
            </div>
          </div>
          <div className="flex justify-between text-xs text-muted-foreground px-8 mt-4">
            <span className="text-success">Low</span>
            <span className="text-accent">Moderate</span>
            <span className="text-danger">Critical</span>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Pollution Trend */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-danger" />
              Light Pollution Trend
            </CardTitle>
            <CardDescription>Historical pollution vs protected areas</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={pollutionTrend}>
                  <defs>
                    <linearGradient id="pollutionGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="hsl(0, 84%, 60%)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                  <XAxis dataKey="year" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                  <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
                  <Tooltip content={<CustomTooltip />} />
                  <Area
                    type="monotone"
                    dataKey="pollution"
                    stroke="hsl(0, 84%, 60%)"
                    fill="url(#pollutionGrad)"
                    strokeWidth={2}
                    name="Pollution Index"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Encroachment Zones */}
        <Card variant="glass">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-warning" />
              Ecological Encroachment Zones
            </CardTitle>
            <CardDescription>Protected areas under light pollution threat</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {encroachmentZones.map((zone, index) => (
                <div
                  key={index}
                  className={`flex items-center justify-between p-3 rounded-lg border ${getRiskColor(zone.status)}`}
                >
                  <div className="flex items-center gap-3">
                    <TreePine className="w-4 h-4" />
                    <span className="font-medium text-sm">{zone.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-mono">{zone.risk}%</span>
                    <span className={`text-xs flex items-center gap-1 ${zone.change > 0 ? 'text-danger' : 'text-success'}`}>
                      {zone.change > 0 ? <TrendingUp className="w-3 h-3" /> : <TrendingDown className="w-3 h-3" />}
                      {zone.change > 0 ? '+' : ''}{zone.change}%
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Before/After Comparison */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-success" />
            Time Comparison Analysis
          </CardTitle>
          <CardDescription>Compare light pollution impact across time periods</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm">Comparison Period</span>
              <span className="font-mono text-primary">{timeComparison[0]} → {timeComparison[1]}</span>
            </div>
            <Slider
              value={timeComparison}
              onValueChange={setTimeComparison}
              min={2012}
              max={2024}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>2012</span>
              <span>2024</span>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="p-4 rounded-lg bg-success/10 border border-success/30">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-1">{timeComparison[0]}</div>
                <div className="text-3xl font-bold text-success">52.4</div>
                <div className="text-xs text-muted-foreground">Pollution Index</div>
              </div>
            </div>
            <div className="p-4 rounded-lg bg-danger/10 border border-danger/30">
              <div className="text-center">
                <div className="text-sm text-muted-foreground mb-1">{timeComparison[1]}</div>
                <div className="text-3xl font-bold text-danger">68.4</div>
                <div className="text-xs text-muted-foreground">Pollution Index</div>
              </div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-2 p-4 rounded-lg bg-warning/10 border border-warning/30">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <span className="text-sm">
              <strong className="text-warning">+30.5% increase</strong> in light pollution over {timeComparison[1] - timeComparison[0]} years
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EcologicalPanel;
