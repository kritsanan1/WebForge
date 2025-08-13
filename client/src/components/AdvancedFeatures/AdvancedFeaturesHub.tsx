import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Zap, 
  Palette, 
  Code, 
  Share2, 
  Users, 
  Image, 
  Layout, 
  Smartphone,
  Sparkles,
  Settings,
  Crown,
  Search,
  BarChart3,
  FileText,
  TrendingUp
} from "lucide-react";

// Import advanced feature components
import TemplateLibrary from "./TemplateLibrary";
import AssetManager from "./AssetManager";
import ResponsiveDesigner from "./ResponsiveDesigner";
import AnimationStudio from "./AnimationStudio";
import IntegrationHub from "./IntegrationHub";
import CollaborationPanel from "./CollaborationPanel";
import CodeExporter from "./CodeExporter";
import SEOOptimizer from "./SEOOptimizer";
import PerformanceMonitor from "./PerformanceMonitor";
import AnalyticsDashboard from "./AnalyticsDashboard";
import FormBuilder from "./FormBuilder";

const advancedFeatures = [
  {
    id: "templates",
    name: "Template Library",
    description: "Professional website templates",
    icon: Layout,
    color: "bg-blue-500",
    premium: false
  },
  {
    id: "assets",
    name: "Asset Manager",
    description: "Stock photos and media library",
    icon: Image,
    color: "bg-green-500",
    premium: false
  },
  {
    id: "responsive",
    name: "Responsive Designer",
    description: "Multi-device optimization tools",
    icon: Smartphone,
    color: "bg-purple-500",
    premium: true
  },
  {
    id: "animations",
    name: "Animation Studio",
    description: "Advanced animations and effects",
    icon: Sparkles,
    color: "bg-pink-500",
    premium: true
  },
  {
    id: "integrations",
    name: "Integration Hub",
    description: "Connect external services",
    icon: Zap,
    color: "bg-orange-500",
    premium: true
  },
  {
    id: "collaboration",
    name: "Team Collaboration",
    description: "Real-time editing and comments",
    icon: Users,
    color: "bg-indigo-500",
    premium: true
  },
  {
    id: "export",
    name: "Code Exporter",
    description: "Export to various formats",
    icon: Code,
    color: "bg-slate-500",
    premium: false
  },
  {
    id: "seo",
    name: "SEO Optimizer",
    description: "Search engine optimization tools",
    icon: Search,
    color: "bg-emerald-500",
    premium: true
  },
  {
    id: "performance",
    name: "Performance Monitor",
    description: "Speed and optimization tracking",
    icon: TrendingUp,
    color: "bg-yellow-500",
    premium: true
  },
  {
    id: "analytics",
    name: "Analytics Dashboard",
    description: "Traffic and user insights",
    icon: BarChart3,
    color: "bg-cyan-500",
    premium: true
  },
  {
    id: "forms",
    name: "Form Builder",
    description: "Advanced form creation tool",
    icon: FileText,
    color: "bg-violet-500",
    premium: false
  }
];

interface AdvancedFeaturesHubProps {
  selectedElement: string | null;
  deviceMode: 'desktop' | 'tablet' | 'mobile';
  onDeviceModeChange: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  onSelectTemplate: (template: any) => void;
  onSelectAsset: (asset: any) => void;
  onIntegrationConnect: (integration: any) => void;
  projectData: any;
}

export default function AdvancedFeaturesHub({
  selectedElement,
  deviceMode,
  onDeviceModeChange,
  onSelectTemplate,
  onSelectAsset,
  onIntegrationConnect,
  projectData
}: AdvancedFeaturesHubProps) {
  const [activeFeature, setActiveFeature] = useState<string | null>(null);
  const [hubOpen, setHubOpen] = useState(false);
  const [timeRange, setTimeRange] = useState("30d");

  const renderFeatureContent = () => {
    switch (activeFeature) {
      case "templates":
        return <TemplateLibrary onSelectTemplate={onSelectTemplate} />;
      case "assets":
        return <AssetManager onSelectAsset={onSelectAsset} />;
      case "responsive":
        return (
          <ResponsiveDesigner
            currentBreakpoint={deviceMode}
            onBreakpointChange={onDeviceModeChange}
          />
        );
      case "animations":
        return <AnimationStudio selectedElement={selectedElement} />;
      case "integrations":
        return <IntegrationHub onIntegrationConnect={onIntegrationConnect} />;
      case "collaboration":
        return <CollaborationPanel projectId="demo-project" />;
      case "export":
        return <CodeExporter projectData={projectData} />;
      case "seo":
        return <SEOOptimizer projectData={projectData} />;
      case "performance":
        return <PerformanceMonitor projectData={projectData} />;
      case "analytics":
        return <AnalyticsDashboard timeRange={timeRange} onTimeRangeChange={setTimeRange} />;
      case "forms":
        return <FormBuilder onFormSave={(form) => console.log("Form saved:", form)} />;
      default:
        return null;
    }
  };

  return (
    <>
      {/* Advanced Features Trigger Button */}
      <Button
        className="fixed bottom-6 left-6 w-14 h-14 rounded-full shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-primary to-secondary z-50"
        onClick={() => setHubOpen(true)}
        data-testid="button-advanced-features"
      >
        <Sparkles className="w-6 h-6 text-white" />
      </Button>

      {/* Advanced Features Hub Dialog */}
      <Dialog open={hubOpen} onOpenChange={setHubOpen}>
        <DialogContent className="max-w-6xl max-h-[90vh] overflow-hidden">
          <DialogHeader>
            <DialogTitle className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <span>Advanced Features Hub</span>
              <Badge variant="outline" className="ml-2 bg-gradient-to-r from-primary to-secondary text-white">
                Pro
              </Badge>
            </DialogTitle>
          </DialogHeader>
          
          <div className="flex h-[70vh]">
            {/* Feature Selection Sidebar */}
            <div className="w-80 border-r border-slate-200 pr-6">
              <div className="space-y-3">
                <h3 className="font-semibold text-slate-800 mb-4">Available Features</h3>
                <ScrollArea className="h-96">
                  <div className="space-y-2">
                    {advancedFeatures.map((feature) => {
                      const Icon = feature.icon;
                      return (
                        <Button
                          key={feature.id}
                          variant={activeFeature === feature.id ? "default" : "ghost"}
                          className="w-full justify-start p-3 h-auto"
                          onClick={() => setActiveFeature(feature.id)}
                          data-testid={`feature-${feature.id}`}
                        >
                          <div className="flex items-center space-x-3">
                            <div className={`p-2 ${feature.color} rounded-lg`}>
                              <Icon className="w-4 h-4 text-white" />
                            </div>
                            <div className="text-left flex-1">
                              <div className="flex items-center space-x-2">
                                <span className="font-medium text-xs">{feature.name}</span>
                                {feature.premium && (
                                  <Crown className="w-3 h-3 text-yellow-500" />
                                )}
                              </div>
                              <p className="text-xs text-slate-500 mt-1 line-clamp-2">{feature.description}</p>
                            </div>
                          </div>
                        </Button>
                      );
                    })}
                  </div>
                </ScrollArea>
              </div>
              
              {/* Feature Stats */}
              <Card className="mt-6">
                <CardHeader className="pb-3">
                  <CardTitle className="text-sm">Your Plan</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs">
                      <span>Templates Used</span>
                      <span className="font-mono">3/10</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Assets Stored</span>
                      <span className="font-mono">25/100</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Collaborators</span>
                      <span className="font-mono">2/5</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span>Forms Created</span>
                      <span className="font-mono">8/∞</span>
                    </div>
                  </div>
                  <Button className="w-full mt-4" size="sm" variant="outline" data-testid="button-upgrade-plan">
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade Plan
                  </Button>
                </CardContent>
              </Card>
            </div>

            {/* Feature Content Area */}
            <div className="flex-1 pl-6 overflow-y-auto">
              {activeFeature ? (
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h2 className="text-xl font-semibold">
                      {advancedFeatures.find(f => f.id === activeFeature)?.name}
                    </h2>
                    <Button size="sm" variant="outline" data-testid="button-feature-settings">
                      <Settings className="w-4 h-4" />
                    </Button>
                  </div>
                  {renderFeatureContent()}
                </div>
              ) : (
                <div className="flex items-center justify-center h-full text-center">
                  <div>
                    <Sparkles className="w-16 h-16 mx-auto text-slate-300 mb-4" />
                    <h3 className="text-lg font-semibold text-slate-600 mb-2">
                      Welcome to Advanced Features
                    </h3>
                    <p className="text-slate-500 max-w-md">
                      Select a feature from the sidebar to unlock powerful tools for creating 
                      professional websites with advanced capabilities.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}