import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import EcologicalPanel from "@/components/ecological/EcologicalPanel";
import { Helmet } from "react-helmet-async";

const Ecological = () => {
  return (
    <>
      <Helmet>
        <title>Ecological Impact - LuminaSync</title>
        <meta name="description" content="Monitor light pollution impact on protected areas and dark-sky reserves. Track ecological encroachment and nocturnal ecosystem risk levels." />
      </Helmet>
      
      <div className="min-h-screen bg-background">
        <Navbar />
        
        <main className="pt-24 pb-12">
          <div className="container mx-auto px-6">
            {/* Header */}
            <div className="mb-8">
              <h1 className="text-3xl md:text-4xl font-bold mb-2">
                Ecological <span className="gradient-text-accent">Impact</span>
              </h1>
              <p className="text-muted-foreground max-w-2xl">
                Monitor light pollution encroachment near protected forests and dark-sky reserves. 
                Assess nocturnal ecosystem risk and track ecological preservation efforts.
              </p>
            </div>

            {/* Ecological Analysis Panel */}
            <EcologicalPanel />
          </div>
        </main>
        
        <Footer />
      </div>
    </>
  );
};

export default Ecological;
