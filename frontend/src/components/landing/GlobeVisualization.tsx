import { useEffect, useRef } from "react";

const GlobeVisualization = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const size = Math.min(window.innerWidth * 0.8, 600);
    canvas.width = size;
    canvas.height = size;

    const centerX = size / 2;
    const centerY = size / 2;
    const radius = size * 0.35;

    // City lights data (lon, lat, intensity)
    const cities = [
      // North America
      { lon: -74, lat: 40.7, intensity: 1 }, // New York
      { lon: -118, lat: 34, intensity: 0.9 }, // LA
      { lon: -87.6, lat: 41.9, intensity: 0.8 }, // Chicago
      { lon: -122.4, lat: 37.8, intensity: 0.7 }, // SF
      { lon: -95.4, lat: 29.8, intensity: 0.7 }, // Houston
      // Europe
      { lon: -0.1, lat: 51.5, intensity: 1 }, // London
      { lon: 2.3, lat: 48.9, intensity: 0.9 }, // Paris
      { lon: 13.4, lat: 52.5, intensity: 0.7 }, // Berlin
      { lon: 12.5, lat: 41.9, intensity: 0.6 }, // Rome
      { lon: -3.7, lat: 40.4, intensity: 0.7 }, // Madrid
      // Asia
      { lon: 139.7, lat: 35.7, intensity: 1 }, // Tokyo
      { lon: 121.5, lat: 31.2, intensity: 1 }, // Shanghai
      { lon: 116.4, lat: 39.9, intensity: 0.95 }, // Beijing
      { lon: 126.9, lat: 37.5, intensity: 0.85 }, // Seoul
      { lon: 103.8, lat: 1.4, intensity: 0.8 }, // Singapore
      { lon: 72.9, lat: 19.1, intensity: 0.9 }, // Mumbai
      { lon: 77.2, lat: 28.6, intensity: 0.85 }, // Delhi
      // Middle East
      { lon: 55.3, lat: 25.3, intensity: 0.75 }, // Dubai
      // South America
      { lon: -46.6, lat: -23.5, intensity: 0.8 }, // Sao Paulo
      { lon: -43.2, lat: -22.9, intensity: 0.7 }, // Rio
      { lon: -58.4, lat: -34.6, intensity: 0.65 }, // Buenos Aires
      // Africa
      { lon: 31.2, lat: 30, intensity: 0.6 }, // Cairo
      { lon: 28, lat: -26.2, intensity: 0.55 }, // Johannesburg
      { lon: 3.4, lat: 6.5, intensity: 0.5 }, // Lagos
      // Oceania
      { lon: 151.2, lat: -33.9, intensity: 0.7 }, // Sydney
      { lon: 144.9, lat: -37.8, intensity: 0.6 }, // Melbourne
    ];

    let rotation = 0;

    const animate = () => {
      ctx.clearRect(0, 0, size, size);

      // Draw globe background
      const gradient = ctx.createRadialGradient(
        centerX - radius * 0.3,
        centerY - radius * 0.3,
        0,
        centerX,
        centerY,
        radius
      );
      gradient.addColorStop(0, "hsl(222, 47%, 12%)");
      gradient.addColorStop(0.7, "hsl(222, 47%, 8%)");
      gradient.addColorStop(1, "hsl(222, 47%, 5%)");

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius, 0, Math.PI * 2);
      ctx.fillStyle = gradient;
      ctx.fill();

      // Draw grid lines
      ctx.strokeStyle = "hsl(222, 30%, 18%)";
      ctx.lineWidth = 0.5;

      // Latitude lines
      for (let lat = -60; lat <= 60; lat += 30) {
        const y = centerY - (lat / 90) * radius * Math.cos(rotation * 0.1);
        const xRadius = Math.sqrt(radius * radius - Math.pow((lat / 90) * radius, 2));
        
        if (xRadius > 0) {
          ctx.beginPath();
          ctx.ellipse(centerX, centerY + (lat / 90) * radius * 0.3, xRadius, xRadius * 0.3, 0, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      // Draw city lights
      cities.forEach((city, index) => {
        const adjustedLon = city.lon + rotation;
        const lonRad = (adjustedLon * Math.PI) / 180;
        const latRad = (city.lat * Math.PI) / 180;

        // Check if on visible side
        const visibility = Math.cos(lonRad);
        if (visibility < -0.1) return;

        const x = centerX + radius * Math.cos(latRad) * Math.sin(lonRad);
        const y = centerY - radius * Math.sin(latRad);

        const alpha = Math.max(0.2, visibility) * city.intensity;
        const glowSize = 3 + city.intensity * 4;

        // Glow effect
        const glow = ctx.createRadialGradient(x, y, 0, x, y, glowSize * 2);
        glow.addColorStop(0, `hsla(55, 100%, 60%, ${alpha * 0.8})`);
        glow.addColorStop(0.5, `hsla(38, 92%, 50%, ${alpha * 0.3})`);
        glow.addColorStop(1, "transparent");

        ctx.beginPath();
        ctx.arc(x, y, glowSize * 2, 0, Math.PI * 2);
        ctx.fillStyle = glow;
        ctx.fill();

        // Core light
        ctx.beginPath();
        ctx.arc(x, y, glowSize * 0.5, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(55, 100%, 70%, ${alpha})`;
        ctx.fill();
      });

      // Outer glow
      const outerGlow = ctx.createRadialGradient(
        centerX,
        centerY,
        radius * 0.9,
        centerX,
        centerY,
        radius * 1.3
      );
      outerGlow.addColorStop(0, "transparent");
      outerGlow.addColorStop(0.5, "hsla(186, 100%, 50%, 0.05)");
      outerGlow.addColorStop(1, "transparent");

      ctx.beginPath();
      ctx.arc(centerX, centerY, radius * 1.3, 0, Math.PI * 2);
      ctx.fillStyle = outerGlow;
      ctx.fill();

      rotation += 0.15;
      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <div className="relative animate-float">
      <canvas
        ref={canvasRef}
        className="opacity-80"
        style={{ filter: "blur(0.5px)" }}
      />
      {/* Ambient glow */}
      <div 
        className="absolute inset-0 rounded-full"
        style={{
          background: "radial-gradient(circle, hsla(186, 100%, 50%, 0.1) 0%, transparent 60%)",
          transform: "scale(1.5)",
        }}
      />
    </div>
  );
};

export default GlobeVisualization;
