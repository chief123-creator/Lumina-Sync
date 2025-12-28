import { useState, useEffect, useRef } from "react";
import { ZoomIn, ZoomOut, Maximize2, Layers } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MapVisualizationProps {
  analysisMode: "economic" | "ecological";
  selectedYear: number;
}

const MapVisualization = ({ analysisMode, selectedYear }: MapVisualizationProps) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [zoom, setZoom] = useState(1);
  const [hoveredCity, setHoveredCity] = useState<string | null>(null);

  // City data with metrics
  const cities = [
    { name: "New York", x: 0.22, y: 0.35, sol: 2840, gdp: 1.8, pollution: 72 },
    { name: "Los Angeles", x: 0.08, y: 0.38, sol: 2120, gdp: 1.1, pollution: 68 },
    { name: "London", x: 0.47, y: 0.28, sol: 2650, gdp: 0.9, pollution: 65 },
    { name: "Tokyo", x: 0.85, y: 0.36, sol: 3200, gdp: 2.0, pollution: 78 },
    { name: "Shanghai", x: 0.78, y: 0.38, sol: 2980, gdp: 1.6, pollution: 82 },
    { name: "Singapore", x: 0.72, y: 0.52, sol: 1850, gdp: 0.4, pollution: 55 },
    { name: "Dubai", x: 0.58, y: 0.42, sol: 1420, gdp: 0.3, pollution: 48 },
    { name: "São Paulo", x: 0.28, y: 0.62, sol: 1890, gdp: 0.7, pollution: 61 },
    { name: "Sydney", x: 0.88, y: 0.72, sol: 1240, gdp: 0.5, pollution: 42 },
    { name: "Mumbai", x: 0.63, y: 0.44, sol: 2100, gdp: 0.8, pollution: 75 },
    { name: "Beijing", x: 0.77, y: 0.34, sol: 2760, gdp: 1.4, pollution: 85 },
    { name: "Paris", x: 0.48, y: 0.30, sol: 2180, gdp: 0.8, pollution: 58 },
  ];

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * window.devicePixelRatio;
    canvas.height = rect.height * window.devicePixelRatio;
    ctx.scale(window.devicePixelRatio, window.devicePixelRatio);

    const width = rect.width;
    const height = rect.height;

    // Draw background
    const bgGradient = ctx.createLinearGradient(0, 0, 0, height);
    bgGradient.addColorStop(0, "hsl(222, 47%, 6%)");
    bgGradient.addColorStop(1, "hsl(222, 47%, 4%)");
    ctx.fillStyle = bgGradient;
    ctx.fillRect(0, 0, width, height);

    // Draw grid
    ctx.strokeStyle = "hsl(222, 30%, 12%)";
    ctx.lineWidth = 0.5;
    const gridSize = 50;
    for (let x = 0; x < width; x += gridSize) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, height);
      ctx.stroke();
    }
    for (let y = 0; y < height; y += gridSize) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    // Draw simplified world outline
    ctx.strokeStyle = "hsl(222, 30%, 25%)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    // Simplified continent outlines
    // North America
    ctx.moveTo(width * 0.05, height * 0.25);
    ctx.lineTo(width * 0.25, height * 0.20);
    ctx.lineTo(width * 0.30, height * 0.35);
    ctx.lineTo(width * 0.20, height * 0.50);
    ctx.lineTo(width * 0.08, height * 0.40);
    ctx.closePath();
    // Europe
    ctx.moveTo(width * 0.42, height * 0.20);
    ctx.lineTo(width * 0.55, height * 0.22);
    ctx.lineTo(width * 0.52, height * 0.35);
    ctx.lineTo(width * 0.44, height * 0.32);
    ctx.closePath();
    // Asia
    ctx.moveTo(width * 0.55, height * 0.20);
    ctx.lineTo(width * 0.92, height * 0.25);
    ctx.lineTo(width * 0.88, height * 0.55);
    ctx.lineTo(width * 0.55, height * 0.50);
    ctx.closePath();
    // Africa
    ctx.moveTo(width * 0.44, height * 0.38);
    ctx.lineTo(width * 0.55, height * 0.40);
    ctx.lineTo(width * 0.52, height * 0.75);
    ctx.lineTo(width * 0.42, height * 0.70);
    ctx.closePath();
    // South America
    ctx.moveTo(width * 0.22, height * 0.52);
    ctx.lineTo(width * 0.32, height * 0.55);
    ctx.lineTo(width * 0.28, height * 0.85);
    ctx.lineTo(width * 0.20, height * 0.80);
    ctx.closePath();
    // Australia
    ctx.moveTo(width * 0.80, height * 0.65);
    ctx.lineTo(width * 0.92, height * 0.62);
    ctx.lineTo(width * 0.90, height * 0.78);
    ctx.lineTo(width * 0.82, height * 0.75);
    ctx.closePath();
    ctx.stroke();

    // Draw city lights
    cities.forEach((city) => {
      const x = city.x * width;
      const y = city.y * height;
      
      const intensity = city.sol / 3200;
      const baseColor = analysisMode === "economic" 
        ? `hsla(55, 100%, 60%, ${0.3 + intensity * 0.5})`
        : city.pollution > 70 
          ? `hsla(0, 84%, 60%, ${0.3 + intensity * 0.5})`
          : `hsla(142, 76%, 45%, ${0.3 + intensity * 0.5})`;

      // Outer glow
      const glowRadius = 20 + intensity * 30;
      const glow = ctx.createRadialGradient(x, y, 0, x, y, glowRadius);
      glow.addColorStop(0, baseColor);
      glow.addColorStop(1, "transparent");
      ctx.beginPath();
      ctx.arc(x, y, glowRadius, 0, Math.PI * 2);
      ctx.fillStyle = glow;
      ctx.fill();

      // Core
      ctx.beginPath();
      ctx.arc(x, y, 4 + intensity * 4, 0, Math.PI * 2);
      ctx.fillStyle = analysisMode === "economic"
        ? `hsla(55, 100%, 70%, ${0.8 + intensity * 0.2})`
        : city.pollution > 70
          ? `hsla(0, 84%, 65%, 0.9)`
          : `hsla(142, 76%, 50%, 0.9)`;
      ctx.fill();
    });

    // Draw legend
    const legendX = width - 180;
    const legendY = height - 100;
    ctx.fillStyle = "hsla(222, 47%, 12%, 0.9)";
    ctx.roundRect(legendX - 10, legendY - 10, 170, 90, 8);
    ctx.fill();
    
    ctx.font = "12px 'IBM Plex Sans'";
    ctx.fillStyle = "hsl(210, 40%, 96%)";
    ctx.fillText(analysisMode === "economic" ? "SOL Intensity" : "Light Pollution", legendX, legendY + 10);
    
    // Legend gradient
    const legendGradient = ctx.createLinearGradient(legendX, legendY + 30, legendX + 140, legendY + 30);
    if (analysisMode === "economic") {
      legendGradient.addColorStop(0, "hsla(55, 100%, 60%, 0.3)");
      legendGradient.addColorStop(1, "hsla(55, 100%, 70%, 1)");
    } else {
      legendGradient.addColorStop(0, "hsla(142, 76%, 45%, 0.8)");
      legendGradient.addColorStop(0.5, "hsla(38, 92%, 50%, 0.8)");
      legendGradient.addColorStop(1, "hsla(0, 84%, 60%, 0.8)");
    }
    ctx.fillStyle = legendGradient;
    ctx.fillRect(legendX, legendY + 25, 140, 12);
    
    ctx.fillStyle = "hsl(215, 20%, 55%)";
    ctx.font = "10px 'IBM Plex Sans'";
    ctx.fillText("Low", legendX, legendY + 55);
    ctx.fillText("High", legendX + 120, legendY + 55);

  }, [analysisMode, selectedYear, zoom]);

  return (
    <div className="flex-1 relative bg-background">
      {/* Map Canvas */}
      <canvas 
        ref={canvasRef}
        className="w-full h-full"
      />

      {/* Map Controls */}
      <div className="absolute top-4 right-4 flex flex-col gap-2">
        <Button variant="glass" size="icon" onClick={() => setZoom(z => Math.min(z + 0.25, 3))}>
          <ZoomIn className="w-4 h-4" />
        </Button>
        <Button variant="glass" size="icon" onClick={() => setZoom(z => Math.max(z - 0.25, 0.5))}>
          <ZoomOut className="w-4 h-4" />
        </Button>
        <Button variant="glass" size="icon">
          <Maximize2 className="w-4 h-4" />
        </Button>
        <Button variant="glass" size="icon">
          <Layers className="w-4 h-4" />
        </Button>
      </div>

      {/* Info Panel */}
      <div className="absolute bottom-4 left-4 right-4 md:right-auto md:max-w-sm">
        <div className="glass-card p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-muted-foreground">Viewing</span>
            <span className="text-sm font-medium">Global • {selectedYear}</span>
          </div>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-lg font-bold text-primary">12</div>
              <div className="text-xs text-muted-foreground">Major Cities</div>
            </div>
            <div>
              <div className="text-lg font-bold text-accent">24.8K</div>
              <div className="text-xs text-muted-foreground">Avg SOL</div>
            </div>
            <div>
              <div className="text-lg font-bold text-success">+3.2%</div>
              <div className="text-xs text-muted-foreground">YoY Change</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hover Tooltip */}
      {hoveredCity && (
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 glass-card p-4 pointer-events-none">
          <div className="font-medium">{hoveredCity}</div>
        </div>
      )}
    </div>
  );
};

export default MapVisualization;
