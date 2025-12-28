import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/landing/HeroSection";
import FeatureCards from "@/components/landing/FeatureCards";
import DataSourcesSection from "@/components/landing/DataSourcesSection";
import { Helmet } from "react-helmet-async";

const Index = () => {
  return (
    <>
      <Helmet>
        <title>LuminaSync - Satellite Nightlight Analytics for Economic & Ecological Insights</title>
        <meta 
          name="description" 
          content="Transform NASA Black Marble satellite data into actionable economic forecasts and ecological monitoring insights. Analyze nightlight intensity for GDP prediction and light pollution tracking." 
        />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        <main>
          <HeroSection />
          <FeatureCards />
          <DataSourcesSection />
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Index;
