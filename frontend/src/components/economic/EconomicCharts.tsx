import { useState } from "react";
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TrendingUp, BarChart3, Activity } from "lucide-react";

const solData = [
  { year: "2012", sol: 1850, gdp: 0.82 },
  { year: "2013", sol: 1920, gdp: 0.85 },
  { year: "2014", sol: 2050, gdp: 0.91 },
  { year: "2015", sol: 2180, gdp: 0.95 },
  { year: "2016", sol: 2290, gdp: 0.98 },
  { year: "2017", sol: 2420, gdp: 1.04 },
  { year: "2018", sol: 2580, gdp: 1.12 },
  { year: "2019", sol: 2690, gdp: 1.18 },
  { year: "2020", sol: 2450, gdp: 1.05 },
  { year: "2021", sol: 2620, gdp: 1.15 },
  { year: "2022", sol: 2780, gdp: 1.22 },
  { year: "2023", sol: 2890, gdp: 1.28 },
  { year: "2024", sol: 2980, gdp: 1.34 },
];

const comparisonData = [
  { city: "Tokyo", sol: 3200, growth: 4.2 },
  { city: "Shanghai", sol: 2980, growth: 6.8 },
  { city: "New York", sol: 2840, growth: 2.1 },
  { city: "London", sol: 2650, growth: 1.8 },
  { city: "Mumbai", sol: 2100, growth: 7.2 },
  { city: "São Paulo", sol: 1890, growth: 3.4 },
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="glass-card p-3 border border-border">
        <p className="text-sm font-medium mb-2">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs" style={{ color: entry.color }}>
            {entry.name}: {entry.value.toLocaleString()}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const EconomicCharts = () => {
  const [comparisonView, setComparisonView] = useState<"bar" | "line">("bar");

  return (
    <div className="grid lg:grid-cols-2 gap-6">
      {/* SOL vs Time */}
      <Card variant="glass" className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-primary" />
              Sum of Lights (SOL) Trend
            </CardTitle>
            <CardDescription>Historical nightlight intensity with GDP correlation</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={solData}>
                <defs>
                  <linearGradient id="solGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(186, 100%, 50%)" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="gdpGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="hsl(55, 100%, 50%)" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="hsl(55, 100%, 50%)" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis dataKey="year" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <YAxis yAxisId="left" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Legend />
                <Area
                  yAxisId="left"
                  type="monotone"
                  dataKey="sol"
                  stroke="hsl(186, 100%, 50%)"
                  fill="url(#solGradient)"
                  strokeWidth={2}
                  name="SOL (thousands)"
                />
                <Line
                  yAxisId="right"
                  type="monotone"
                  dataKey="gdp"
                  stroke="hsl(55, 100%, 50%)"
                  strokeWidth={2}
                  dot={{ fill: "hsl(55, 100%, 50%)", strokeWidth: 0 }}
                  name="GDP Index (T$)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* City Comparison */}
      <Card variant="glass">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-accent" />
              City Comparison
            </CardTitle>
            <CardDescription>SOL values by major city</CardDescription>
          </div>
          <div className="flex gap-1">
            <Button
              variant={comparisonView === "bar" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setComparisonView("bar")}
            >
              <BarChart3 className="w-4 h-4" />
            </Button>
            <Button
              variant={comparisonView === "line" ? "secondary" : "ghost"}
              size="sm"
              onClick={() => setComparisonView("line")}
            >
              <Activity className="w-4 h-4" />
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData} layout="vertical">
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis type="number" stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <YAxis dataKey="city" type="category" stroke="hsl(215, 20%, 55%)" fontSize={12} width={80} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="sol" fill="hsl(186, 100%, 50%)" radius={[0, 4, 4, 0]} name="SOL" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Growth Rate */}
      <Card variant="glass">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-success" />
            Economic Growth Rate
          </CardTitle>
          <CardDescription>Annual growth by region</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={comparisonData}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(222, 30%, 18%)" />
                <XAxis dataKey="city" stroke="hsl(215, 20%, 55%)" fontSize={10} angle={-45} textAnchor="end" height={60} />
                <YAxis stroke="hsl(215, 20%, 55%)" fontSize={12} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="growth" fill="hsl(142, 76%, 45%)" radius={[4, 4, 0, 0]} name="Growth %" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Key Metrics */}
      <Card variant="glass" className="lg:col-span-2">
        <CardHeader>
          <CardTitle>Key Economic Indicators</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { label: "Brightness Change", value: "+15.2%", subtext: "vs 2020" },
              { label: "Urban Growth Index", value: "1.34", subtext: "Normalized" },
              { label: "Economic Activity Score", value: "87.4", subtext: "/ 100" },
              { label: "Infrastructure Index", value: "92.1", subtext: "/ 100" },
            ].map((metric, index) => (
              <div key={index} className="text-center p-4 rounded-lg bg-secondary/30">
                <div className="text-2xl font-bold gradient-text">{metric.value}</div>
                <div className="text-sm font-medium mt-1">{metric.label}</div>
                <div className="text-xs text-muted-foreground">{metric.subtext}</div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default EconomicCharts;
