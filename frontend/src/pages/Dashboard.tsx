import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import DashboardSidebar from "@/components/dashboard/DashboardSidebar";
import MapVisualization from "@/components/dashboard/MapVisualization";
import MetricCards from "@/components/dashboard/MetricCards";
import { Helmet } from "react-helmet-async";

const Dashboard = () => {
  const [analysisMode, setAnalysisMode] = useState<"economic" | "ecological">("economic");
  const [selectedYear, setSelectedYear] = useState(2024);

  return (
    <>
      <Helmet>
        <title>Analytics Dashboard - LuminaSync</title>
        <meta name="description" content="Interactive satellite nightlight analytics dashboard. Explore economic and ecological data with real-time map visualizations." />
      </Helmet>
      
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        
        <div className="flex-1 flex pt-16">
          {/* Sidebar */}
          <DashboardSidebar
            analysisMode={analysisMode}
            setAnalysisMode={setAnalysisMode}
            selectedYear={selectedYear}
            setSelectedYear={setSelectedYear}
          />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Metrics */}
            <MetricCards analysisMode={analysisMode} />
            
            {/* Map */}
            <MapVisualization 
              analysisMode={analysisMode} 
              selectedYear={selectedYear}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export default Dashboard;
