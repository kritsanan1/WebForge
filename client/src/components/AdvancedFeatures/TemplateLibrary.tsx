import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Search, Star, Download, Eye, Filter } from "lucide-react";

const templateCategories = [
  "All", "Business", "Portfolio", "E-commerce", "Blog", "Landing Page", "Restaurant", "Agency", "Startup"
];

const templates = [
  {
    id: 1,
    name: "Modern Business Hub",
    category: "Business",
    description: "Professional corporate website with clean design",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: false,
    rating: 4.8,
    downloads: 2834,
    tags: ["corporate", "professional", "clean"]
  },
  {
    id: 2,
    name: "Creative Portfolio Pro",
    category: "Portfolio",
    description: "Stunning portfolio showcase for creative professionals",
    image: "https://images.unsplash.com/photo-1547658719-da2b51169166?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: true,
    rating: 4.9,
    downloads: 1892,
    tags: ["creative", "portfolio", "artistic"]
  },
  {
    id: 3,
    name: "E-Commerce Elite",
    category: "E-commerce",
    description: "Complete online store with advanced features",
    image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: true,
    rating: 4.7,
    downloads: 3421,
    tags: ["shopping", "store", "commerce"]
  },
  {
    id: 4,
    name: "Startup Launch",
    category: "Startup",
    description: "Perfect for tech startups and SaaS products",
    image: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: false,
    rating: 4.6,
    downloads: 1567,
    tags: ["startup", "tech", "modern"]
  },
  {
    id: 5,
    name: "Restaurant Deluxe",
    category: "Restaurant",
    description: "Elegant dining experience website",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: false,
    rating: 4.5,
    downloads: 892,
    tags: ["food", "dining", "elegant"]
  },
  {
    id: 6,
    name: "Agency Powerhouse",
    category: "Agency",
    description: "Dynamic agency website with bold design",
    image: "https://images.unsplash.com/photo-1559028006-448665bd7c7f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=500",
    premium: true,
    rating: 4.8,
    downloads: 2156,
    tags: ["agency", "dynamic", "bold"]
  }
];

interface TemplateLibraryProps {
  onSelectTemplate: (template: any) => void;
}

export default function TemplateLibrary({ onSelectTemplate }: TemplateLibraryProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [previewTemplate, setPreviewTemplate] = useState<any>(null);

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         template.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesCategory = selectedCategory === "All" || template.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6">
      {/* Search and Filters */}
      <div className="space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search templates by name, description, or tags..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-template-search"
          />
        </div>
        
        <div className="flex items-center space-x-2 overflow-x-auto pb-2">
          <Filter className="w-4 h-4 text-slate-500 flex-shrink-0" />
          {templateCategories.map((category) => (
            <Button
              key={category}
              variant={selectedCategory === category ? "default" : "outline"}
              size="sm"
              onClick={() => setSelectedCategory(category)}
              className="whitespace-nowrap"
              data-testid={`filter-${category.toLowerCase()}`}
            >
              {category}
            </Button>
          ))}
        </div>
      </div>

      {/* Templates Grid */}
      <ScrollArea className="h-[500px]">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredTemplates.map((template) => (
            <div
              key={template.id}
              className="group bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-all duration-300"
              data-testid={`template-card-${template.id}`}
            >
              <div className="relative">
                <img
                  src={template.image}
                  alt={template.name}
                  className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                {template.premium && (
                  <Badge className="absolute top-2 right-2 bg-gradient-to-r from-primary to-secondary text-white">
                    Premium
                  </Badge>
                )}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <div className="flex space-x-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button
                          size="sm"
                          variant="secondary"
                          onClick={() => setPreviewTemplate(template)}
                          data-testid={`button-preview-${template.id}`}
                        >
                          <Eye className="w-4 h-4 mr-1" />
                          Preview
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-4xl max-h-[80vh]">
                        <DialogHeader>
                          <DialogTitle>{previewTemplate?.name}</DialogTitle>
                        </DialogHeader>
                        <div className="aspect-video bg-slate-100 rounded-lg flex items-center justify-center">
                          <img
                            src={previewTemplate?.image}
                            alt={previewTemplate?.name}
                            className="max-w-full max-h-full object-contain rounded-lg"
                          />
                        </div>
                      </DialogContent>
                    </Dialog>
                    <Button
                      size="sm"
                      onClick={() => onSelectTemplate(template)}
                      data-testid={`button-use-template-${template.id}`}
                    >
                      <Download className="w-4 h-4 mr-1" />
                      Use
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-slate-800 text-sm">{template.name}</h3>
                  <div className="flex items-center space-x-1 text-xs text-slate-500">
                    <Star className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    <span>{template.rating}</span>
                  </div>
                </div>
                
                <p className="text-xs text-slate-600 mb-3 line-clamp-2">{template.description}</p>
                
                <div className="flex items-center justify-between">
                  <div className="flex flex-wrap gap-1">
                    {template.tags.slice(0, 2).map((tag) => (
                      <Badge key={tag} variant="outline" className="text-xs px-1 py-0">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                  <span className="text-xs text-slate-500">{template.downloads} downloads</span>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredTemplates.length === 0 && (
          <div className="text-center py-12">
            <p className="text-slate-500">No templates found matching your criteria.</p>
          </div>
        )}
      </ScrollArea>
    </div>
  );
}