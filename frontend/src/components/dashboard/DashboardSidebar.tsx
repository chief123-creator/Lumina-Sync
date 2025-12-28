import { Search, MapPin, Calendar, TrendingUp, TreePine } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { useState, useEffect } from "react";
import { getCities } from '@/lib/api';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

interface DashboardSidebarProps {
  analysisMode: "economic" | "ecological";
  setAnalysisMode: (mode: "economic" | "ecological") => void;
  selectedYear: number;
  setSelectedYear: (year: number) => void;
}

const DashboardSidebar = ({ 
  analysisMode, 
  setAnalysisMode,
  selectedYear,
  setSelectedYear 
}: DashboardSidebarProps) => {
  const [searchQuery, setSearchQuery] = useState("");
  
  // CHANGED: Added these states as requested
  const [cities, setCities] = useState<string[]>(["Indore", "Mumbai"]);
  const [selectedCity, setSelectedCity] = useState("Indore");
  const [loadingCities, setLoadingCities] = useState(false);

  // CHANGED: Added this useEffect as requested
  useEffect(() => {
    setLoadingCities(true);
    getCities().then(setCities).finally(() => setLoadingCities(false));
  }, []);

  // CHANGED: Filter cities
  const filteredCities = cities.filter(city => 
    city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <aside className="w-80 border-r border-border bg-card/50 backdrop-blur-sm overflow-y-auto">
      <div className="p-6 space-y-6">
        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search cities or regions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 bg-secondary/50 border-border/50"
          />
        </div>

        {/* City Selection */}
        <Card variant="glass" className="p-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <MapPin className="w-4 h-4 text-primary" />
              City Selection
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0">
            <div className="space-y-1 max-h-48 overflow-y-auto">
              {filteredCities.map((city) => (
                <button
                  key={city}
                  onClick={() => setSelectedCity(city)}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-sm transition-colors ${
                    selectedCity === city
                      ? "bg-primary/10 text-primary border border-primary/30"
                      : "hover:bg-secondary/80 text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {city}
                </button>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Time Slider */}
        <Card variant="glass" className="p-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium flex items-center gap-2">
              <Calendar className="w-4 h-4 text-primary" />
              Time Period
            </CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <div className="text-center">
              <span className="text-3xl font-bold gradient-text">{selectedYear}</span>
            </div>
            <Slider
              value={[selectedYear]}
              onValueChange={(v) => setSelectedYear(v[0])}
              min={2012}
              max={2024}
              step={1}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>2012</span>
              <span>2024</span>
            </div>
          </CardContent>
        </Card>

        {/* Analysis Mode Toggle */}
        <Card variant="glass" className="p-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Analysis Mode</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-4">
            <button
              onClick={() => setAnalysisMode("economic")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                analysisMode === "economic"
                  ? "bg-accent/20 border border-accent/50 text-accent"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              <TrendingUp className="w-5 h-5" />
              <div className="text-left">
                <div className="font-medium">Economic Analysis</div>
                <div className="text-xs opacity-70">GDP & Growth Metrics</div>
              </div>
            </button>
            
            <button
              onClick={() => setAnalysisMode("ecological")}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                analysisMode === "ecological"
                  ? "bg-success/20 border border-success/50 text-success"
                  : "bg-secondary/50 text-muted-foreground hover:text-foreground"
              }`}
            >
              <TreePine className="w-5 h-5" />
              <div className="text-left">
                <div className="font-medium">Ecological Impact</div>
                <div className="text-xs opacity-70">Light Pollution Analysis</div>
              </div>
            </button>
          </CardContent>
        </Card>

        {/* Overlay Options */}
        <Card variant="glass" className="p-0">
          <CardHeader className="pb-3">
            <CardTitle className="text-sm font-medium">Map Overlays</CardTitle>
          </CardHeader>
          <CardContent className="pt-0 space-y-3">
            <div className="flex items-center justify-between">
              <Label htmlFor="heatmap" className="text-sm">Nightlight Heatmap</Label>
              <Switch id="heatmap" defaultChecked />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="boundaries" className="text-sm">Protected Areas</Label>
              <Switch id="boundaries" />
            </div>
            <div className="flex items-center justify-between">
              <Label htmlFor="urban" className="text-sm">Urban Boundaries</Label>
              <Switch id="urban" />
            </div>
          </CardContent>
        </Card>
      </div>
    </aside>
  );
};

export default DashboardSidebar;