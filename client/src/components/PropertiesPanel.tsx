import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Square } from "lucide-react";

interface PropertiesPanelProps {
  selectedElement: string | null;
}

export default function PropertiesPanel({ selectedElement }: PropertiesPanelProps) {
  const [properties, setProperties] = useState({
    display: 'flex',
    width: '100%',
    height: '400px',
    fontFamily: 'Inter',
    fontSize: '48px',
    fontWeight: '700',
    backgroundColor: 'linear-gradient(135deg, #6366F1, #8B5CF6)',
    textColor: '#FFFFFF',
    padding: '80px 24px',
    margin: '0',
    borderRadius: '0px',
    boxShadow: 'none'
  });

  const updateProperty = (key: string, value: string) => {
    setProperties(prev => ({ ...prev, [key]: value }));
  };

  return (
    <aside className="w-80 bg-white border-l border-slate-200 overflow-y-auto">
      <ScrollArea className="h-full">
        <div className="p-6">
          <h2 className="text-lg font-semibold text-slate-800 mb-6">Properties</h2>
          
          {selectedElement ? (
            <>
              {/* Element Info */}
              <div className="mb-6">
                <div className="flex items-center space-x-2 mb-4">
                  <Square className="w-4 h-4 text-slate-500" />
                  <span className="text-sm font-medium text-slate-700 capitalize" data-testid="text-selected-element">
                    {selectedElement.replace('-', ' ')} Section
                  </span>
                </div>
                <div className="text-xs text-slate-500">Container • 1440×400px</div>
              </div>

              {/* Style Controls */}
              <div className="space-y-6">
                {/* Layout */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Layout</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Display</Label>
                      <Select value={properties.display} onValueChange={(value) => updateProperty('display', value)}>
                        <SelectTrigger data-testid="select-display">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="flex">Flex</SelectItem>
                          <SelectItem value="block">Block</SelectItem>
                          <SelectItem value="grid">Grid</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs text-slate-500 mb-1">Width</Label>
                        <Input 
                          value={properties.width}
                          onChange={(e) => updateProperty('width', e.target.value)}
                          className="text-sm"
                          data-testid="input-width"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-slate-500 mb-1">Height</Label>
                        <Input 
                          value={properties.height}
                          onChange={(e) => updateProperty('height', e.target.value)}
                          className="text-sm"
                          data-testid="input-height"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Typography */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Typography</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Font Family</Label>
                      <Select value={properties.fontFamily} onValueChange={(value) => updateProperty('fontFamily', value)}>
                        <SelectTrigger data-testid="select-font-family">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="Inter">Inter</SelectItem>
                          <SelectItem value="Poppins">Poppins</SelectItem>
                          <SelectItem value="Roboto">Roboto</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      <div>
                        <Label className="text-xs text-slate-500 mb-1">Size</Label>
                        <Input 
                          value={properties.fontSize}
                          onChange={(e) => updateProperty('fontSize', e.target.value)}
                          className="text-sm"
                          data-testid="input-font-size"
                        />
                      </div>
                      <div>
                        <Label className="text-xs text-slate-500 mb-1">Weight</Label>
                        <Select value={properties.fontWeight} onValueChange={(value) => updateProperty('fontWeight', value)}>
                          <SelectTrigger data-testid="select-font-weight">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="700">700</SelectItem>
                            <SelectItem value="600">600</SelectItem>
                            <SelectItem value="500">500</SelectItem>
                            <SelectItem value="400">400</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Colors */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Colors</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Background</Label>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded border border-slate-300"></div>
                        <Input 
                          value={properties.backgroundColor}
                          onChange={(e) => updateProperty('backgroundColor', e.target.value)}
                          className="flex-1 text-sm"
                          data-testid="input-background-color"
                        />
                      </div>
                    </div>
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Text Color</Label>
                      <div className="flex items-center space-x-2">
                        <div className="w-8 h-8 bg-white rounded border border-slate-300"></div>
                        <Input 
                          value={properties.textColor}
                          onChange={(e) => updateProperty('textColor', e.target.value)}
                          className="flex-1 text-sm"
                          data-testid="input-text-color"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacing */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Spacing</h3>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Padding</Label>
                      <Input 
                        value={properties.padding}
                        onChange={(e) => updateProperty('padding', e.target.value)}
                        className="text-sm"
                        data-testid="input-padding"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Margin</Label>
                      <Input 
                        value={properties.margin}
                        onChange={(e) => updateProperty('margin', e.target.value)}
                        className="text-sm"
                        data-testid="input-margin"
                      />
                    </div>
                  </div>
                </div>

                {/* Effects */}
                <div>
                  <h3 className="text-sm font-medium text-slate-700 mb-3">Effects</h3>
                  <div className="space-y-3">
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Border Radius</Label>
                      <Input 
                        value={properties.borderRadius}
                        onChange={(e) => updateProperty('borderRadius', e.target.value)}
                        className="text-sm"
                        data-testid="input-border-radius"
                      />
                    </div>
                    <div>
                      <Label className="text-xs text-slate-500 mb-1">Box Shadow</Label>
                      <Input 
                        value={properties.boxShadow}
                        onChange={(e) => updateProperty('boxShadow', e.target.value)}
                        className="text-sm"
                        data-testid="input-box-shadow"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-8 pt-6 border-t border-slate-200">
                <div className="flex space-x-2">
                  <Button className="flex-1" data-testid="button-apply-changes">
                    Apply Changes
                  </Button>
                  <Button variant="outline" data-testid="button-reset">
                    Reset
                  </Button>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center text-slate-500 mt-20">
              <Square className="w-12 h-12 mx-auto mb-4 opacity-50" />
              <p>Select an element to edit its properties</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </aside>
  );
}
