import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layers, Eye, Save, Undo, Redo, ZoomIn, ZoomOut } from "lucide-react";

interface HeaderProps {
  deviceMode: 'desktop' | 'tablet' | 'mobile';
  setDeviceMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  zoom: number;
  setZoom: (zoom: number) => void;
}

export default function Header({ deviceMode, setDeviceMode, zoom, setZoom }: HeaderProps) {
  const handleZoomIn = () => setZoom(Math.min(200, zoom + 25));
  const handleZoomOut = () => setZoom(Math.max(25, zoom - 25));

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm sticky top-0 z-50">
      <div className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center space-x-4">
          <div className="flex items-center space-x-2">
            <div className="p-2 bg-primary rounded-lg">
              <Layers className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold text-slate-800">WebCraft Pro</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6 ml-8">
            <a href="#" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-templates">
              Templates
            </a>
            <a href="#" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-components">
              Components
            </a>
            <a href="#" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-assets">
              Assets
            </a>
            <a href="#" className="text-slate-600 hover:text-primary transition-colors" data-testid="link-integrations">
              Integrations
            </a>
          </nav>
        </div>
        
        <div className="flex items-center space-x-4">
          <Button 
            variant="ghost" 
            size="sm" 
            className="flex items-center space-x-2"
            data-testid="button-preview"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:block">Preview</span>
          </Button>
          <Button 
            size="sm" 
            className="flex items-center space-x-2"
            data-testid="button-publish"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:block">Publish</span>
          </Button>
          <div className="w-8 h-8 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-medium">A</span>
          </div>
        </div>
      </div>

      {/* Canvas Toolbar */}
      <div className="bg-white border-b border-slate-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <Select value={deviceMode} onValueChange={(value: 'desktop' | 'tablet' | 'mobile') => setDeviceMode(value)}>
              <SelectTrigger className="w-48" data-testid="select-device-mode">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="desktop">Desktop (1440px)</SelectItem>
                <SelectItem value="tablet">Tablet (768px)</SelectItem>
                <SelectItem value="mobile">Mobile (375px)</SelectItem>
              </SelectContent>
            </Select>
            <div className="flex items-center space-x-1">
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8"
                data-testid="button-undo"
              >
                <Undo className="w-4 h-4" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="w-8 h-8"
                data-testid="button-redo"
              >
                <Redo className="w-4 h-4" />
              </Button>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-slate-500" data-testid="text-zoom-level">{zoom}%</span>
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-8 h-8"
              onClick={handleZoomIn}
              data-testid="button-zoom-in"
            >
              <ZoomIn className="w-4 h-4" />
            </Button>
            <Button 
              variant="ghost" 
              size="icon" 
              className="w-8 h-8"
              onClick={handleZoomOut}
              data-testid="button-zoom-out"
            >
              <ZoomOut className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
