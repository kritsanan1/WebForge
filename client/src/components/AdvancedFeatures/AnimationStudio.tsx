import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Slider } from "@/components/ui/slider";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Play, Pause, RotateCcw, Zap, Clock, Move, RotateCw, Scale, Eye } from "lucide-react";

const animationPresets = [
  { name: "Fade In", type: "entrance", duration: 0.5, easing: "ease-out", css: "fadeIn" },
  { name: "Slide Up", type: "entrance", duration: 0.6, easing: "ease-out", css: "slideUp" },
  { name: "Bounce In", type: "entrance", duration: 0.8, easing: "bounce", css: "bounceIn" },
  { name: "Scale In", type: "entrance", duration: 0.4, easing: "ease-back", css: "scaleIn" },
  { name: "Rotate In", type: "entrance", duration: 0.7, easing: "ease-out", css: "rotateIn" },
  { name: "Slide Left", type: "entrance", duration: 0.5, easing: "ease-out", css: "slideLeft" },
  { name: "Float", type: "attention", duration: 2, easing: "ease-in-out", css: "float" },
  { name: "Pulse", type: "attention", duration: 1.5, easing: "ease-in-out", css: "pulse" },
  { name: "Shake", type: "attention", duration: 0.6, easing: "ease-in-out", css: "shake" },
  { name: "Glow", type: "attention", duration: 2, easing: "ease-in-out", css: "glow" }
];

const easingOptions = [
  "linear", "ease", "ease-in", "ease-out", "ease-in-out", 
  "cubic-bezier(0.25, 0.46, 0.45, 0.94)", "cubic-bezier(0.68, -0.55, 0.265, 1.55)"
];

const triggerOptions = [
  "Page Load", "On Scroll", "On Hover", "On Click", "On Focus", "Custom Event"
];

interface AnimationStudioProps {
  selectedElement: string | null;
}

export default function AnimationStudio({ selectedElement }: AnimationStudioProps) {
  const [selectedAnimation, setSelectedAnimation] = useState<any>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [duration, setDuration] = useState([0.5]);
  const [delay, setDelay] = useState([0]);
  const [selectedEasing, setSelectedEasing] = useState("ease-out");
  const [selectedTrigger, setSelectedTrigger] = useState("Page Load");
  const [customKeyframes, setCustomKeyframes] = useState("");

  const playAnimation = () => {
    setIsPlaying(true);
    setTimeout(() => setIsPlaying(false), duration[0] * 1000);
  };

  const resetAnimation = () => {
    setIsPlaying(false);
  };

  return (
    <div className="space-y-6">
      {/* Animation Controls */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Animation Studio</span>
            </div>
            <div className="flex items-center space-x-2">
              <Button
                size="sm"
                variant="outline"
                onClick={playAnimation}
                disabled={!selectedAnimation}
                data-testid="button-play-animation"
              >
                <Play className="w-4 h-4" />
              </Button>
              <Button
                size="sm"
                variant="outline"
                onClick={resetAnimation}
                data-testid="button-reset-animation"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {selectedElement ? (
            <div className="space-y-4">
              <div className="flex items-center space-x-2 p-3 bg-slate-50 rounded-lg">
                <Move className="w-4 h-4 text-slate-500" />
                <span className="text-sm font-medium">Animating: {selectedElement}</span>
                <Badge variant="outline" className="ml-auto">Active</Badge>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-slate-500">
              <Zap className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select an element to add animations</p>
            </div>
          )}
        </CardContent>
      </Card>

      {selectedElement && (
        <>
          {/* Animation Library */}
          <Card>
            <CardHeader>
              <CardTitle>Animation Library</CardTitle>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="presets">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="presets">Presets</TabsTrigger>
                  <TabsTrigger value="custom">Custom</TabsTrigger>
                  <TabsTrigger value="timeline">Timeline</TabsTrigger>
                </TabsList>
                
                <TabsContent value="presets" className="space-y-4">
                  <div className="space-y-3">
                    {["entrance", "attention"].map((type) => (
                      <div key={type}>
                        <h4 className="text-sm font-medium text-slate-700 mb-2 capitalize">
                          {type} Animations
                        </h4>
                        <div className="grid grid-cols-2 gap-2">
                          {animationPresets
                            .filter(animation => animation.type === type)
                            .map((animation) => (
                            <Button
                              key={animation.name}
                              variant={selectedAnimation?.name === animation.name ? "default" : "outline"}
                              size="sm"
                              className="justify-start"
                              onClick={() => setSelectedAnimation(animation)}
                              data-testid={`animation-${animation.name.replace(' ', '-').toLowerCase()}`}
                            >
                              {animation.name}
                            </Button>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="custom" className="space-y-4">
                  <div>
                    <Label className="text-sm font-medium mb-2 block">Custom Keyframes</Label>
                    <textarea
                      className="w-full h-32 p-3 text-sm border border-slate-200 rounded-lg font-mono"
                      placeholder="@keyframes customAnimation {
  0% { transform: translateX(0); opacity: 1; }
  50% { transform: translateX(10px); opacity: 0.5; }
  100% { transform: translateX(0); opacity: 1; }
}"
                      value={customKeyframes}
                      onChange={(e) => setCustomKeyframes(e.target.value)}
                      data-testid="textarea-custom-keyframes"
                    />
                  </div>
                  <Button className="w-full" data-testid="button-create-custom-animation">
                    Create Custom Animation
                  </Button>
                </TabsContent>
                
                <TabsContent value="timeline" className="space-y-4">
                  <div className="bg-slate-50 p-4 rounded-lg">
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="font-medium">Animation Timeline</h4>
                      <Button size="sm" variant="outline" data-testid="button-add-keyframe">
                        Add Keyframe
                      </Button>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center space-x-3 p-2 bg-white rounded border">
                        <div className="w-3 h-3 bg-primary rounded-full"></div>
                        <span className="text-sm">0%</span>
                        <span className="text-sm text-slate-600">Initial state</span>
                      </div>
                      <div className="flex items-center space-x-3 p-2 bg-white rounded border">
                        <div className="w-3 h-3 bg-secondary rounded-full"></div>
                        <span className="text-sm">50%</span>
                        <span className="text-sm text-slate-600">Mid animation</span>
                      </div>
                      <div className="flex items-center space-x-3 p-2 bg-white rounded border">
                        <div className="w-3 h-3 bg-accent rounded-full"></div>
                        <span className="text-sm">100%</span>
                        <span className="text-sm text-slate-600">Final state</span>
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>

          {/* Animation Properties */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Clock className="w-5 h-5" />
                <span>Animation Properties</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Duration (seconds)</Label>
                  <Slider
                    value={duration}
                    onValueChange={setDuration}
                    max={5}
                    min={0.1}
                    step={0.1}
                    className="mb-2"
                    data-testid="slider-duration"
                  />
                  <div className="text-sm text-slate-500">{duration[0]}s</div>
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">Delay (seconds)</Label>
                  <Slider
                    value={delay}
                    onValueChange={setDelay}
                    max={3}
                    min={0}
                    step={0.1}
                    className="mb-2"
                    data-testid="slider-delay"
                  />
                  <div className="text-sm text-slate-500">{delay[0]}s</div>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label className="text-sm font-medium mb-2 block">Easing</Label>
                  <Select value={selectedEasing} onValueChange={setSelectedEasing}>
                    <SelectTrigger data-testid="select-easing">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {easingOptions.map((easing) => (
                        <SelectItem key={easing} value={easing}>
                          {easing}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                
                <div>
                  <Label className="text-sm font-medium mb-2 block">Trigger</Label>
                  <Select value={selectedTrigger} onValueChange={setSelectedTrigger}>
                    <SelectTrigger data-testid="select-trigger">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {triggerOptions.map((trigger) => (
                        <SelectItem key={trigger} value={trigger}>
                          {trigger}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Animation Preview */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Eye className="w-5 h-5" />
                <span>Live Preview</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gradient-to-br from-slate-50 to-slate-100 rounded-lg p-8 text-center">
                <div
                  className={`inline-block p-6 bg-white rounded-lg shadow-lg transition-all ${
                    isPlaying && selectedAnimation ? `animate-${selectedAnimation.css}` : ""
                  }`}
                  style={{
                    animationDuration: `${duration[0]}s`,
                    animationDelay: `${delay[0]}s`,
                    animationTimingFunction: selectedEasing
                  }}
                >
                  <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-4"></div>
                  <h3 className="font-semibold text-slate-800">Preview Element</h3>
                  <p className="text-sm text-slate-600">Watch your animation in action</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Actions */}
          <div className="flex space-x-3">
            <Button className="flex-1" data-testid="button-apply-animation">
              Apply Animation
            </Button>
            <Button variant="outline" className="flex-1" data-testid="button-save-preset">
              Save as Preset
            </Button>
          </div>
        </>
      )}
    </div>
  );
}