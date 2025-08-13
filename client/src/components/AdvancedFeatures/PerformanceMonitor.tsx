import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Zap, 
  Clock, 
  Monitor, 
  Smartphone, 
  Globe, 
  AlertTriangle,
  CheckCircle,
  TrendingUp,
  Download,
  Image,
  Code,
  Database
} from "lucide-react";

const performanceMetrics = {
  desktop: {
    score: 87,
    fcp: "1.2s",
    lcp: "2.1s",
    cls: "0.05",
    fid: "15ms",
    ttfb: "180ms"
  },
  mobile: {
    score: 72,
    fcp: "1.8s",
    lcp: "3.2s", 
    cls: "0.08",
    fid: "28ms",
    ttfb: "220ms"
  }
};

const optimizationSuggestions = [
  {
    id: 1,
    type: "images",
    priority: "high",
    title: "Optimize Images",
    description: "Compress and resize images to reduce file sizes",
    impact: "Save 1.2MB",
    effort: "Easy",
    status: "pending"
  },
  {
    id: 2,
    type: "css",
    priority: "medium",
    title: "Minify CSS",
    description: "Remove unused CSS and compress stylesheets",
    impact: "Save 145KB",
    effort: "Easy",
    status: "pending"
  },
  {
    id: 3,
    type: "javascript",
    priority: "high",
    title: "Bundle JavaScript",
    description: "Combine and minify JavaScript files",
    impact: "Save 320KB",
    effort: "Medium",
    status: "applied"
  },
  {
    id: 4,
    type: "fonts",
    priority: "low",
    title: "Preload Fonts",
    description: "Add font preloading to improve text rendering",
    impact: "Improve LCP by 200ms",
    effort: "Easy",
    status: "pending"
  },
  {
    id: 5,
    type: "caching",
    priority: "medium",
    title: "Browser Caching",
    description: "Set up proper cache headers for static assets",
    impact: "Reduce load time by 40%",
    effort: "Medium",
    status: "pending"
  }
];

const assetAnalysis = [
  { type: "Images", count: 24, size: "2.3MB", optimized: 18, savings: "45%" },
  { type: "JavaScript", count: 8, size: "890KB", optimized: 6, savings: "32%" },
  { type: "CSS", count: 3, size: "156KB", optimized: 2, savings: "28%" },
  { type: "Fonts", count: 4, size: "180KB", optimized: 4, savings: "15%" },
  { type: "Other", count: 12, size: "95KB", optimized: 10, savings: "12%" }
];

const loadingTimeline = [
  { event: "DNS Lookup", time: 45, color: "bg-blue-500" },
  { event: "Connection", time: 120, color: "bg-green-500" },
  { event: "SSL Handshake", time: 180, color: "bg-purple-500" },
  { event: "TTFB", time: 220, color: "bg-yellow-500" },
  { event: "Download", time: 850, color: "bg-orange-500" },
  { event: "DOM Ready", time: 1200, color: "bg-red-500" },
  { event: "Load Complete", time: 2100, color: "bg-slate-500" }
];

interface PerformanceMonitorProps {
  projectData: any;
}

export default function PerformanceMonitor({ projectData }: PerformanceMonitorProps) {
  const [selectedDevice, setSelectedDevice] = useState<'desktop' | 'mobile'>('desktop');
  const [isOptimizing, setIsOptimizing] = useState(false);

  const currentMetrics = performanceMetrics[selectedDevice];

  const getScoreColor = (score: number) => {
    if (score >= 90) return "text-green-600";
    if (score >= 70) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreBadge = (score: number) => {
    if (score >= 90) return "bg-green-500";
    if (score >= 70) return "bg-yellow-500";
    return "bg-red-500";
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "high": return "bg-red-500";
      case "medium": return "bg-yellow-500";
      case "low": return "bg-blue-500";
      default: return "bg-slate-500";
    }
  };

  const getAssetIcon = (type: string) => {
    switch (type) {
      case "Images": return <Image className="w-4 h-4" />;
      case "JavaScript": return <Code className="w-4 h-4" />;
      case "CSS": return <Code className="w-4 h-4" />;
      case "Fonts": return <Globe className="w-4 h-4" />;
      default: return <Database className="w-4 h-4" />;
    }
  };

  const handleOptimization = async (suggestionId: number) => {
    setIsOptimizing(true);
    // Simulate optimization process
    setTimeout(() => {
      setIsOptimizing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Performance Score */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Performance Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant={selectedDevice === 'desktop' ? 'default' : 'outline'}
                onClick={() => setSelectedDevice('desktop')}
                data-testid="button-desktop-view"
              >
                <Monitor className="w-4 h-4 mr-1" />
                Desktop
              </Button>
              <Button
                size="sm"
                variant={selectedDevice === 'mobile' ? 'default' : 'outline'}
                onClick={() => setSelectedDevice('mobile')}
                data-testid="button-mobile-view"
              >
                <Smartphone className="w-4 h-4 mr-1" />
                Mobile
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center mb-6">
            <div className={`text-6xl font-bold ${getScoreColor(currentMetrics.score)} mb-2`}>
              {currentMetrics.score}
            </div>
            <div className="text-slate-600">Performance Score</div>
            <Progress value={currentMetrics.score} className="mt-4" />
          </div>
          
          <div className="grid grid-cols-5 gap-4 text-center">
            <div>
              <div className="text-lg font-semibold">{currentMetrics.fcp}</div>
              <div className="text-xs text-slate-500">First Contentful Paint</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{currentMetrics.lcp}</div>
              <div className="text-xs text-slate-500">Largest Contentful Paint</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{currentMetrics.cls}</div>
              <div className="text-xs text-slate-500">Cumulative Layout Shift</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{currentMetrics.fid}</div>
              <div className="text-xs text-slate-500">First Input Delay</div>
            </div>
            <div>
              <div className="text-lg font-semibold">{currentMetrics.ttfb}</div>
              <div className="text-xs text-slate-500">Time to First Byte</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Performance Tabs */}
      <Tabs defaultValue="optimizations">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="optimizations">Optimizations</TabsTrigger>
          <TabsTrigger value="assets">Asset Analysis</TabsTrigger>
          <TabsTrigger value="timeline">Load Timeline</TabsTrigger>
        </TabsList>
        
        <TabsContent value="optimizations" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <span>Optimization Suggestions</span>
                <Button 
                  size="sm" 
                  onClick={() => handleOptimization(0)}
                  disabled={isOptimizing}
                  data-testid="button-auto-optimize"
                >
                  <TrendingUp className="w-4 h-4 mr-2" />
                  Auto-Optimize
                </Button>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-80">
                <div className="space-y-4">
                  {optimizationSuggestions.map((suggestion) => (
                    <div
                      key={suggestion.id}
                      className="p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      data-testid={`optimization-${suggestion.id}`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Badge className={`text-xs ${getPriorityColor(suggestion.priority)} text-white`}>
                            {suggestion.priority}
                          </Badge>
                          <h4 className="font-medium">{suggestion.title}</h4>
                          {suggestion.status === "applied" ? (
                            <CheckCircle className="w-4 h-4 text-green-500" />
                          ) : (
                            <AlertTriangle className="w-4 h-4 text-yellow-500" />
                          )}
                        </div>
                        <Button
                          size="sm"
                          variant={suggestion.status === "applied" ? "outline" : "default"}
                          onClick={() => handleOptimization(suggestion.id)}
                          disabled={isOptimizing || suggestion.status === "applied"}
                          data-testid={`button-apply-${suggestion.id}`}
                        >
                          {suggestion.status === "applied" ? "Applied" : "Apply"}
                        </Button>
                      </div>
                      
                      <p className="text-sm text-slate-600 mb-3">{suggestion.description}</p>
                      
                      <div className="flex items-center space-x-4 text-xs text-slate-500">
                        <div className="flex items-center space-x-1">
                          <TrendingUp className="w-3 h-3" />
                          <span>{suggestion.impact}</span>
                        </div>
                        <div className="flex items-center space-x-1">
                          <Clock className="w-3 h-3" />
                          <span>{suggestion.effort}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="assets" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Asset Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {assetAnalysis.map((asset, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border rounded-lg"
                    data-testid={`asset-${index}`}
                  >
                    <div className="flex items-center space-x-3">
                      {getAssetIcon(asset.type)}
                      <div>
                        <h4 className="font-medium">{asset.type}</h4>
                        <div className="text-sm text-slate-500">
                          {asset.count} files • {asset.size}
                        </div>
                      </div>
                    </div>
                    
                    <div className="text-right">
                      <div className="text-sm font-medium">
                        {asset.optimized}/{asset.count} optimized
                      </div>
                      <Badge variant="outline" className="text-xs">
                        -{asset.savings} savings
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
              
              <div className="mt-6 pt-4 border-t">
                <div className="flex justify-between items-center">
                  <span className="font-medium">Total Optimization Savings</span>
                  <Badge className="bg-green-500 text-white">1.8MB (35%)</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="timeline" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Loading Timeline</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="relative">
                  <div className="absolute left-0 top-0 bottom-0 w-px bg-slate-200"></div>
                  <div className="space-y-4">
                    {loadingTimeline.map((event, index) => (
                      <div
                        key={index}
                        className="relative flex items-center space-x-4"
                        data-testid={`timeline-${index}`}
                      >
                        <div className={`absolute left-0 w-3 h-3 rounded-full ${event.color} -translate-x-1/2`}></div>
                        <div className="ml-6 flex-1 flex items-center justify-between">
                          <span className="text-sm font-medium">{event.event}</span>
                          <span className="text-sm text-slate-500 font-mono">{event.time}ms</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="mt-6 p-4 bg-slate-50 rounded-lg">
                  <h4 className="font-medium mb-2">Performance Insights</h4>
                  <ul className="text-sm text-slate-600 space-y-1">
                    <li>• TTFB is within acceptable range (220ms)</li>
                    <li>• Consider optimizing largest content elements</li>
                    <li>• DOM ready time could be improved with code splitting</li>
                  </ul>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex space-x-3">
        <Button className="flex-1" data-testid="button-run-audit">
          <Zap className="w-4 h-4 mr-2" />
          Run Performance Audit
        </Button>
        <Button variant="outline" className="flex-1" data-testid="button-export-report">
          <Download className="w-4 h-4 mr-2" />
          Export Report
        </Button>
      </div>
    </div>
  );
}