import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EconomicCharts from "@/components/economic/EconomicCharts";
import { Helmet } from "react-helmet-async";

const Economic = () => {
  return (
    <>
      <Helmet>
        <title>Economic Analysis - LuminaSync</title>
        <meta name="description" content="Analyze economic trends using satellite nightlight data. View SOL correlations with GDP, urban growth metrics, and multi-region comparisons." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Economic <span className="gradient-text">Insights</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Analyze economic activity patterns through nightlight intensity data. 
                Correlate Sum of Lights metrics with GDP growth and urban development indicators.
              </p>
            </div>

            {/* Charts */}
            <EconomicCharts />
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Economic;
