import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Monitor, Tablet, Smartphone, Eye, Grid, Layers, Move } from "lucide-react";

const breakpoints = [
  { name: "Desktop", icon: Monitor, width: 1440, active: true },
  { name: "Tablet", icon: Tablet, width: 768, active: true },
  { name: "Mobile", icon: Smartphone, width: 375, active: true }
];

const responsiveRules = [
  {
    id: 1,
    element: "Hero Section",
    property: "Font Size",
    desktop: "48px",
    tablet: "36px",
    mobile: "24px",
    status: "active"
  },
  {
    id: 2,
    element: "Navigation",
    property: "Display",
    desktop: "flex",
    tablet: "flex",
    mobile: "none",
    status: "active"
  },
  {
    id: 3,
    element: "Grid Layout",
    property: "Columns",
    desktop: "3",
    tablet: "2",
    mobile: "1",
    status: "active"
  },
  {
    id: 4,
    element: "Sidebar",
    property: "Width",
    desktop: "300px",
    tablet: "250px",
    mobile: "100%",
    status: "inactive"
  }
];

interface ResponsiveDesignerProps {
  currentBreakpoint: string;
  onBreakpointChange: (breakpoint: 'desktop' | 'tablet' | 'mobile') => void;
}

export default function ResponsiveDesigner({ currentBreakpoint, onBreakpointChange }: ResponsiveDesignerProps) {
  const [selectedRule, setSelectedRule] = useState<any>(null);
  const [showGrid, setShowGrid] = useState(false);
  const [autoSync, setAutoSync] = useState(true);

  return (
    <div className="space-y-6">
      {/* Breakpoint Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Grid className="w-5 h-5" />
            <span>Responsive Breakpoints</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-3 gap-4">
            {breakpoints.map((breakpoint) => {
              const Icon = breakpoint.icon;
              return (
                <Button
                  key={breakpoint.name}
                  variant={currentBreakpoint === breakpoint.name.toLowerCase() ? "default" : "outline"}
                  className="flex flex-col items-center space-y-2 h-auto py-4"
                  onClick={() => onBreakpointChange(breakpoint.name.toLowerCase() as 'desktop' | 'tablet' | 'mobile')}
                  data-testid={`breakpoint-${breakpoint.name.toLowerCase()}`}
                >
                  <Icon className="w-6 h-6" />
                  <div className="text-center">
                    <div className="font-medium">{breakpoint.name}</div>
                    <div className="text-xs text-muted-foreground">{breakpoint.width}px</div>
                  </div>
                </Button>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Design Tools */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Layers className="w-5 h-5" />
              <span>Design Tools</span>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Switch
                  checked={showGrid}
                  onCheckedChange={setShowGrid}
                  data-testid="switch-show-grid"
                />
                <Label className="text-sm">Show Grid</Label>
              </div>
              <div className="flex items-center space-x-2">
                <Switch
                  checked={autoSync}
                  onCheckedChange={setAutoSync}
                  data-testid="switch-auto-sync"
                />
                <Label className="text-sm">Auto Sync</Label>
              </div>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="responsive-rules">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="responsive-rules">Responsive Rules</TabsTrigger>
              <TabsTrigger value="layout-inspector">Layout Inspector</TabsTrigger>
              <TabsTrigger value="performance">Performance</TabsTrigger>
            </TabsList>
            
            <TabsContent value="responsive-rules" className="space-y-4">
              <div className="space-y-3">
                {responsiveRules.map((rule) => (
                  <div
                    key={rule.id}
                    className={`p-4 border rounded-lg cursor-pointer transition-all ${
                      selectedRule?.id === rule.id 
                        ? "border-primary bg-primary/5" 
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                    onClick={() => setSelectedRule(rule)}
                    data-testid={`responsive-rule-${rule.id}`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center space-x-2">
                        <h4 className="font-medium text-sm">{rule.element}</h4>
                        <Badge variant={rule.status === "active" ? "default" : "secondary"}>
                          {rule.status}
                        </Badge>
                      </div>
                      <Button size="sm" variant="ghost" data-testid={`button-edit-rule-${rule.id}`}>
                        <Move className="w-4 h-4" />
                      </Button>
                    </div>
                    <div className="text-xs text-slate-600 mb-3">{rule.property}</div>
                    <div className="grid grid-cols-3 gap-2 text-xs">
                      <div className="text-center">
                        <div className="text-slate-500">Desktop</div>
                        <div className="font-mono bg-slate-100 px-2 py-1 rounded">{rule.desktop}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-slate-500">Tablet</div>
                        <div className="font-mono bg-slate-100 px-2 py-1 rounded">{rule.tablet}</div>
                      </div>
                      <div className="text-center">
                        <div className="text-slate-500">Mobile</div>
                        <div className="font-mono bg-slate-100 px-2 py-1 rounded">{rule.mobile}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="w-full" variant="outline" data-testid="button-add-responsive-rule">
                Add Responsive Rule
              </Button>
            </TabsContent>
            
            <TabsContent value="layout-inspector" className="space-y-4">
              <div className="text-center py-8 border-2 border-dashed border-slate-300 rounded-lg">
                <Eye className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <h3 className="font-medium text-slate-600 mb-2">Layout Inspector</h3>
                <p className="text-sm text-slate-500 mb-4">
                  Select an element on the canvas to inspect its responsive properties
                </p>
                <Button variant="outline" data-testid="button-start-inspection">
                  Start Inspection
                </Button>
              </div>
            </TabsContent>
            
            <TabsContent value="performance" className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Mobile Performance</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Speed Index</span>
                        <span className="font-mono">2.3s</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>First Paint</span>
                        <span className="font-mono">1.2s</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Bundle Size</span>
                        <span className="font-mono">245KB</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
                
                <Card>
                  <CardHeader className="pb-3">
                    <CardTitle className="text-sm">Accessibility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Contrast Ratio</span>
                        <span className="font-mono">4.5:1</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Alt Text</span>
                        <span className="font-mono">98%</span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span>Keyboard Nav</span>
                        <Badge variant="default" className="text-xs">Pass</Badge>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
              
              <Button className="w-full" variant="outline" data-testid="button-run-audit">
                Run Full Audit
              </Button>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="flex space-x-2">
        <Button className="flex-1" data-testid="button-sync-breakpoints">
          Sync All Breakpoints
        </Button>
        <Button variant="outline" className="flex-1" data-testid="button-reset-responsive">
          Reset to Auto
        </Button>
      </div>
    </div>
  );
}