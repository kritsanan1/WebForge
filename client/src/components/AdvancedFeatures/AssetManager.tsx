import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Upload, Search, Image, Video, FileText, Download, Trash2, Folder, Plus } from "lucide-react";

const stockImages = [
  {
    id: 1,
    url: "https://images.unsplash.com/photo-1557804506-669a67965ba0?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Business Meeting",
    category: "Business",
    tags: ["meeting", "corporate", "team"],
    size: "2.3 MB",
    dimensions: "1920x1080"
  },
  {
    id: 2,
    url: "https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Modern Laptop",
    category: "Technology",
    tags: ["laptop", "technology", "workspace"],
    size: "1.8 MB",
    dimensions: "1920x1280"
  },
  {
    id: 3,
    url: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Creative Workspace",
    category: "Creative",
    tags: ["design", "creative", "workspace"],
    size: "2.1 MB",
    dimensions: "1920x1080"
  },
  {
    id: 4,
    url: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Online Shopping",
    category: "E-commerce",
    tags: ["shopping", "ecommerce", "retail"],
    size: "1.9 MB",
    dimensions: "1920x1280"
  },
  {
    id: 5,
    url: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Team Collaboration",
    category: "Business",
    tags: ["teamwork", "collaboration", "office"],
    size: "2.5 MB",
    dimensions: "1920x1080"
  },
  {
    id: 6,
    url: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600",
    title: "Restaurant Interior",
    category: "Food",
    tags: ["restaurant", "dining", "interior"],
    size: "2.2 MB",
    dimensions: "1920x1280"
  }
];

const myAssets = [
  {
    id: 1,
    name: "company-logo.svg",
    type: "image",
    size: "24 KB",
    uploadDate: "2024-01-15",
    url: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200"
  },
  {
    id: 2,
    name: "hero-video.mp4",
    type: "video",
    size: "15.2 MB",
    uploadDate: "2024-01-12",
    url: "/placeholder-video.mp4"
  },
  {
    id: 3,
    name: "product-catalog.pdf",
    type: "document",
    size: "3.1 MB",
    uploadDate: "2024-01-10",
    url: "/placeholder-document.pdf"
  }
];

interface AssetManagerProps {
  onSelectAsset: (asset: any) => void;
}

export default function AssetManager({ onSelectAsset }: AssetManagerProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedAsset, setSelectedAsset] = useState<any>(null);
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false);

  const filteredStockImages = stockImages.filter(image =>
    image.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    image.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const filteredMyAssets = myAssets.filter(asset =>
    asset.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getFileIcon = (type: string) => {
    switch (type) {
      case "image": return <Image className="w-4 h-4" />;
      case "video": return <Video className="w-4 h-4" />;
      case "document": return <FileText className="w-4 h-4" />;
      default: return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header with Search and Upload */}
      <div className="flex items-center justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-4 h-4" />
          <Input
            placeholder="Search assets..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
            data-testid="input-asset-search"
          />
        </div>
        
        <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
          <DialogTrigger asChild>
            <Button className="ml-4" data-testid="button-upload-asset">
              <Upload className="w-4 h-4 mr-2" />
              Upload Asset
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Upload New Asset</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="border-2 border-dashed border-slate-300 rounded-lg p-8 text-center">
                <Upload className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                <p className="text-slate-600 mb-2">Drag and drop files here, or click to browse</p>
                <p className="text-sm text-slate-500">Supports: JPG, PNG, SVG, MP4, PDF (max 25MB)</p>
                <Button variant="outline" className="mt-4" data-testid="button-browse-files">
                  Browse Files
                </Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Asset Tabs */}
      <Tabs defaultValue="stock" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="stock" data-testid="tab-stock-images">Stock Images</TabsTrigger>
          <TabsTrigger value="my-assets" data-testid="tab-my-assets">My Assets</TabsTrigger>
          <TabsTrigger value="folders" data-testid="tab-folders">Folders</TabsTrigger>
        </TabsList>
        
        <TabsContent value="stock" className="space-y-4">
          <ScrollArea className="h-[500px]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {filteredStockImages.map((image) => (
                <div
                  key={image.id}
                  className="group relative bg-white rounded-lg border border-slate-200 overflow-hidden hover:shadow-lg transition-all cursor-pointer"
                  onClick={() => onSelectAsset(image)}
                  data-testid={`stock-image-${image.id}`}
                >
                  <img
                    src={image.url}
                    alt={image.title}
                    className="w-full h-32 object-cover group-hover:scale-105 transition-transform"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                    <Button size="sm" variant="secondary" data-testid={`button-select-${image.id}`}>
                      <Download className="w-4 h-4 mr-1" />
                      Select
                    </Button>
                  </div>
                  <div className="p-3">
                    <h4 className="text-sm font-medium text-slate-800 mb-1">{image.title}</h4>
                    <div className="flex items-center justify-between">
                      <Badge variant="outline" className="text-xs">{image.category}</Badge>
                      <span className="text-xs text-slate-500">{image.dimensions}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        
        <TabsContent value="my-assets" className="space-y-4">
          <ScrollArea className="h-[500px]">
            <div className="space-y-2">
              {filteredMyAssets.map((asset) => (
                <div
                  key={asset.id}
                  className="flex items-center justify-between p-4 bg-white rounded-lg border border-slate-200 hover:shadow-sm transition-shadow group"
                  data-testid={`my-asset-${asset.id}`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-100 rounded-lg">
                      {getFileIcon(asset.type)}
                    </div>
                    <div>
                      <h4 className="text-sm font-medium text-slate-800">{asset.name}</h4>
                      <p className="text-xs text-slate-500">{asset.size} • {asset.uploadDate}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => onSelectAsset(asset)}
                      data-testid={`button-use-asset-${asset.id}`}
                    >
                      Use
                    </Button>
                    <Button size="sm" variant="outline" data-testid={`button-delete-asset-${asset.id}`}>
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
        
        <TabsContent value="folders" className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-semibold">Asset Folders</h3>
            <Button variant="outline" size="sm" data-testid="button-new-folder">
              <Plus className="w-4 h-4 mr-2" />
              New Folder
            </Button>
          </div>
          <ScrollArea className="h-[500px]">
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
              {["Images", "Videos", "Documents", "Icons", "Logos"].map((folderName, index) => (
                <div
                  key={index}
                  className="p-6 bg-white rounded-lg border border-slate-200 hover:shadow-sm transition-shadow cursor-pointer text-center group"
                  data-testid={`folder-${folderName.toLowerCase()}`}
                >
                  <Folder className="w-12 h-12 mx-auto text-slate-400 group-hover:text-primary transition-colors mb-3" />
                  <h4 className="text-sm font-medium text-slate-800">{folderName}</h4>
                  <p className="text-xs text-slate-500 mt-1">{Math.floor(Math.random() * 20) + 1} items</p>
                </div>
              ))}
            </div>
          </ScrollArea>
        </TabsContent>
      </Tabs>
    </div>
  );
}