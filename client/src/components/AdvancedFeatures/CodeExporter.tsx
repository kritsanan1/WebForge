import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Code, Download, Copy, Eye, Settings, FileCode, Globe, Zap } from "lucide-react";

const exportFormats = [
  { value: "html", label: "Static HTML/CSS/JS", description: "Pure HTML with embedded styles and scripts" },
  { value: "react", label: "React Components", description: "Modern React with TypeScript" },
  { value: "vue", label: "Vue.js Components", description: "Vue 3 with Composition API" },
  { value: "wordpress", label: "WordPress Theme", description: "Complete WordPress theme package" },
  { value: "shopify", label: "Shopify Theme", description: "Liquid templates for Shopify" }
];

const deploymentOptions = [
  { value: "netlify", label: "Netlify", icon: Globe, description: "Deploy to Netlify with CI/CD" },
  { value: "vercel", label: "Vercel", icon: Zap, description: "Deploy to Vercel with optimizations" },
  { value: "github", label: "GitHub Pages", icon: FileCode, description: "Host on GitHub Pages" },
  { value: "zip", label: "Download ZIP", icon: Download, description: "Download as ZIP file" }
];

const codePreview = {
  html: `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>DesignFlow</title>
    <style>
        /* Generated styles */
        .hero-section {
            background: linear-gradient(135deg, #6366F1, #8B5CF6);
            padding: 80px 24px;
            text-align: center;
            color: white;
        }
        .hero-title {
            font-size: 48px;
            font-weight: 700;
            margin-bottom: 24px;
        }
        @media (max-width: 768px) {
            .hero-title {
                font-size: 32px;
            }
        }
    </style>
</head>
<body>
    <section class="hero-section">
        <h1 class="hero-title">Build Beautiful Websites Without Code</h1>
        <p>Create stunning, responsive websites with our intuitive drag-and-drop builder.</p>
        <button class="cta-button">Start Building Now</button>
    </section>
</body>
</html>`,
  react: `import React from 'react';
import './HeroSection.css';

interface HeroSectionProps {
  title?: string;
  subtitle?: string;
  ctaText?: string;
  onCtaClick?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  title = "Build Beautiful Websites Without Code",
  subtitle = "Create stunning, responsive websites with our intuitive drag-and-drop builder.",
  ctaText = "Start Building Now",
  onCtaClick
}) => {
  return (
    <section className="hero-section">
      <h1 className="hero-title">{title}</h1>
      <p className="hero-subtitle">{subtitle}</p>
      <button className="cta-button" onClick={onCtaClick}>
        {ctaText}
      </button>
    </section>
  );
};

export default HeroSection;`,
  css: `.hero-section {
  background: linear-gradient(135deg, #6366F1, #8B5CF6);
  padding: 80px 24px;
  text-align: center;
  color: white;
  min-height: 400px;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
}

.hero-title {
  font-size: 48px;
  font-weight: 700;
  margin-bottom: 24px;
  line-height: 1.2;
}

.hero-subtitle {
  font-size: 18px;
  margin-bottom: 32px;
  opacity: 0.9;
  max-width: 600px;
}

.cta-button {
  background: white;
  color: #6366F1;
  padding: 12px 32px;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: transform 0.2s;
}

.cta-button:hover {
  transform: translateY(-2px);
}

@media (max-width: 768px) {
  .hero-title {
    font-size: 32px;
  }
  
  .hero-subtitle {
    font-size: 16px;
  }
}`
};

interface CodeExporterProps {
  projectData: any;
}

export default function CodeExporter({ projectData }: CodeExporterProps) {
  const [selectedFormat, setSelectedFormat] = useState("html");
  const [selectedDeployment, setSelectedDeployment] = useState("netlify");
  const [includeComments, setIncludeComments] = useState(true);
  const [minifyCode, setMinifyCode] = useState(false);
  const [includeAnalytics, setIncludeAnalytics] = useState(false);
  const [seoOptimized, setSeoOptimized] = useState(true);

  const copyToClipboard = (code: string) => {
    navigator.clipboard.writeText(code);
    // You could add a toast notification here
  };

  return (
    <div className="space-y-6">
      {/* Export Format Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Code className="w-5 h-5" />
            <span>Export Format</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {exportFormats.map((format) => (
              <div
                key={format.value}
                className={`p-4 border rounded-lg cursor-pointer transition-all ${
                  selectedFormat === format.value 
                    ? "border-primary bg-primary/5" 
                    : "border-slate-200 hover:border-slate-300"
                }`}
                onClick={() => setSelectedFormat(format.value)}
                data-testid={`export-format-${format.value}`}
              >
                <div className="flex items-center justify-between mb-2">
                  <h4 className="font-medium">{format.label}</h4>
                  {selectedFormat === format.value && (
                    <Badge variant="default">Selected</Badge>
                  )}
                </div>
                <p className="text-sm text-slate-600">{format.description}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Export Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Settings className="w-5 h-5" />
            <span>Export Options</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="include-comments">Include Comments</Label>
                <Switch
                  id="include-comments"
                  checked={includeComments}
                  onCheckedChange={setIncludeComments}
                  data-testid="switch-include-comments"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="minify-code">Minify Code</Label>
                <Switch
                  id="minify-code"
                  checked={minifyCode}
                  onCheckedChange={setMinifyCode}
                  data-testid="switch-minify-code"
                />
              </div>
            </div>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="include-analytics">Include Analytics</Label>
                <Switch
                  id="include-analytics"
                  checked={includeAnalytics}
                  onCheckedChange={setIncludeAnalytics}
                  data-testid="switch-include-analytics"
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="seo-optimized">SEO Optimized</Label>
                <Switch
                  id="seo-optimized"
                  checked={seoOptimized}
                  onCheckedChange={setSeoOptimized}
                  data-testid="switch-seo-optimized"
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Code Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Eye className="w-5 h-5" />
            <span>Code Preview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="html">
            <TabsList>
              <TabsTrigger value="html">HTML</TabsTrigger>
              <TabsTrigger value="react">React</TabsTrigger>
              <TabsTrigger value="css">CSS</TabsTrigger>
            </TabsList>
            
            {Object.entries(codePreview).map(([key, code]) => (
              <TabsContent key={key} value={key}>
                <div className="relative">
                  <ScrollArea className="h-64 w-full rounded-md border">
                    <pre className="p-4 text-sm">
                      <code>{code}</code>
                    </pre>
                  </ScrollArea>
                  <Button
                    size="sm"
                    variant="outline"
                    className="absolute top-2 right-2"
                    onClick={() => copyToClipboard(code)}
                    data-testid={`button-copy-${key}`}
                  >
                    <Copy className="w-4 h-4" />
                  </Button>
                </div>
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* Deployment Options */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Globe className="w-5 h-5" />
            <span>Deployment</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4 mb-6">
            {deploymentOptions.map((option) => {
              const Icon = option.icon;
              return (
                <div
                  key={option.value}
                  className={`p-4 border rounded-lg cursor-pointer transition-all ${
                    selectedDeployment === option.value 
                      ? "border-primary bg-primary/5" 
                      : "border-slate-200 hover:border-slate-300"
                  }`}
                  onClick={() => setSelectedDeployment(option.value)}
                  data-testid={`deployment-${option.value}`}
                >
                  <div className="flex items-center space-x-3 mb-2">
                    <Icon className="w-5 h-5" />
                    <h4 className="font-medium">{option.label}</h4>
                  </div>
                  <p className="text-sm text-slate-600">{option.description}</p>
                </div>
              );
            })}
          </div>
          
          <div className="flex space-x-3">
            <Button className="flex-1" data-testid="button-deploy-now">
              <Globe className="w-4 h-4 mr-2" />
              Deploy Now
            </Button>
            <Button variant="outline" className="flex-1" data-testid="button-download-code">
              <Download className="w-4 h-4 mr-2" />
              Download Code
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}