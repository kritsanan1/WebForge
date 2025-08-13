import { useState } from "react";
import Header from "@/components/Header";
import ComponentSidebar from "@/components/ComponentSidebar";
import Canvas from "@/components/Canvas";
import PropertiesPanel from "@/components/PropertiesPanel";
import AdvancedFeaturesHub from "@/components/AdvancedFeatures/AdvancedFeaturesHub";
import { Button } from "@/components/ui/button";
import { Plus, HelpCircle } from "lucide-react";

export default function Home() {
  const [selectedElement, setSelectedElement] = useState<string | null>(null);
  const [canvasZoom, setCanvasZoom] = useState(75);
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [projectData, setProjectData] = useState({
    name: "My Website",
    elements: [],
    styles: {},
    assets: []
  });

  const handleSelectTemplate = (template: any) => {
    console.log("Selected template:", template);
    // Implementation for applying template
  };

  const handleSelectAsset = (asset: any) => {
    console.log("Selected asset:", asset);
    // Implementation for adding asset to project
  };

  const handleIntegrationConnect = (integration: any) => {
    console.log("Connected integration:", integration);
    // Implementation for connecting integration
  };

  return (
    <div className="h-screen bg-slate-50 font-inter flex flex-col">
      <Header 
        deviceMode={deviceMode}
        setDeviceMode={setDeviceMode}
        zoom={canvasZoom}
        setZoom={setCanvasZoom}
      />
      
      <div className="flex flex-1 overflow-hidden">
        <ComponentSidebar />
        <Canvas 
          deviceMode={deviceMode}
          zoom={canvasZoom}
          selectedElement={selectedElement}
          setSelectedElement={setSelectedElement}
        />
        <PropertiesPanel selectedElement={selectedElement} />
      </div>

      {/* Advanced Features Hub */}
      <AdvancedFeaturesHub
        selectedElement={selectedElement}
        deviceMode={deviceMode}
        onDeviceModeChange={setDeviceMode}
        onSelectTemplate={handleSelectTemplate}
        onSelectAsset={handleSelectAsset}
        onIntegrationConnect={handleIntegrationConnect}
        projectData={projectData}
      />

      {/* Floating Action Buttons */}
      <div className="fixed bottom-6 right-6 flex flex-col space-y-3 z-50">
        <Button
          size="icon"
          variant="outline"
          className="w-12 h-12 rounded-full shadow-lg hover:shadow-xl transition-shadow bg-white"
          data-testid="button-help"
        >
          <HelpCircle className="w-5 h-5" />
        </Button>
        
        <Button
          size="icon"
          className="w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all animate-pulse-slow"
          data-testid="button-add-component"
        >
          <Plus className="w-6 h-6 hover:rotate-90 transition-transform" />
        </Button>
      </div>
    </div>
  );
}
