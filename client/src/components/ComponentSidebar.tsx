import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Search, Layout, Columns, Sidebar, Menu, Type, Image, PlayCircle, Code, MousePointerClick, Edit3, Calendar, BarChart3 } from "lucide-react";

const components = {
  layout: [
    { id: 'container', name: 'Container', icon: Layout },
    { id: 'grid', name: 'Grid', icon: Columns },
    { id: 'sidebar', name: 'Sidebar', icon: Sidebar },
    { id: 'navigation', name: 'Navigation', icon: Menu },
  ],
  content: [
    { id: 'text', name: 'Text', icon: Type },
    { id: 'image', name: 'Image', icon: Image },
    { id: 'video', name: 'Video', icon: PlayCircle },
    { id: 'code', name: 'Code', icon: Code },
  ],
  interactive: [
    { id: 'button', name: 'Button', icon: MousePointerClick },
    { id: 'form', name: 'Form', icon: Edit3 },
    { id: 'calendar', name: 'Calendar', icon: Calendar },
    { id: 'chart', name: 'Chart', icon: BarChart3 },
  ],
};

const stockPhotos = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Modern web design mockup",
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Professional website layout",
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Creative design elements",
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1555421689-491a97ff2040?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&h=200",
    alt: "Modern interface design",
  },
];

export default function ComponentSidebar() {
  const [searchTerm, setSearchTerm] = useState("");

  const ComponentCard = ({ component, category }: { component: any; category: string }) => {
    const Icon = component.icon;
    return (
      <div 
        className="group cursor-pointer"
        data-testid={`component-${component.id}`}
      >
        <div className="p-4 border-2 border-dashed border-slate-200 rounded-lg hover:border-primary transition-colors">
          <div className="flex flex-col items-center text-center">
            <Icon className="w-6 h-6 text-slate-400 group-hover:text-primary mb-2 transition-colors" />
            <span className="text-xs text-slate-600">{component.name}</span>
          </div>
        </div>
      </div>
    );
  };

  return (
    <aside className="w-80 bg-white border-r border-slate-200 overflow-y-auto">
      <ScrollArea className="h-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-slate-800">Components</h2>
            <Button variant="ghost" size="icon" className="w-8 h-8" data-testid="button-search-components">
              <Search className="w-4 h-4" />
            </Button>
          </div>

          <div className="space-y-6">
            {/* Layout Components */}
            <div>
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
                Layout
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {components.layout.map((component) => (
                  <ComponentCard 
                    key={component.id} 
                    component={component} 
                    category="layout" 
                  />
                ))}
              </div>
            </div>

            {/* Content Components */}
            <div>
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
                Content
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {components.content.map((component) => (
                  <ComponentCard 
                    key={component.id} 
                    component={component} 
                    category="content" 
                  />
                ))}
              </div>
            </div>

            {/* Interactive Components */}
            <div>
              <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
                Interactive
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {components.interactive.map((component) => (
                  <ComponentCard 
                    key={component.id} 
                    component={component} 
                    category="interactive" 
                  />
                ))}
              </div>
            </div>
          </div>

          {/* Stock Photos Section */}
          <div className="mt-8">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wide mb-3">
              Stock Photos
            </h3>
            <div className="grid grid-cols-2 gap-2">
              {stockPhotos.map((photo) => (
                <div 
                  key={photo.id}
                  className="group cursor-pointer rounded-lg overflow-hidden"
                  data-testid={`stock-photo-${photo.id}`}
                >
                  <img 
                    src={photo.url} 
                    alt={photo.alt}
                    className="w-full h-20 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </ScrollArea>
    </aside>
  );
}
