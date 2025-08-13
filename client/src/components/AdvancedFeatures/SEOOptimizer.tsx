import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Progress } from "@/components/ui/progress";
import { ScrollArea } from "@/components/ui/scroll-area";
import { 
  Search, 
  TrendingUp, 
  Globe, 
  Eye, 
  CheckCircle, 
  AlertTriangle, 
  Target,
  BarChart3,
  FileText,
  Link
} from "lucide-react";

const seoChecklist = [
  { id: 1, item: "Page title optimized", status: "complete", score: 10 },
  { id: 2, item: "Meta description added", status: "complete", score: 8 },
  { id: 3, item: "H1 tag present", status: "complete", score: 10 },
  { id: 4, item: "Alt text for images", status: "warning", score: 6 },
  { id: 5, item: "Internal linking", status: "incomplete", score: 0 },
  { id: 6, item: "URL structure", status: "complete", score: 8 },
  { id: 7, item: "Mobile optimization", status: "complete", score: 10 },
  { id: 8, item: "Page speed", status: "warning", score: 7 }
];

const keywordSuggestions = [
  { keyword: "website builder", volume: "40,500", difficulty: "High", relevance: 95 },
  { keyword: "drag drop editor", volume: "12,100", difficulty: "Medium", relevance: 90 },
  { keyword: "visual web design", volume: "8,100", difficulty: "Medium", relevance: 88 },
  { keyword: "no code website", volume: "27,100", difficulty: "High", relevance: 92 },
  { keyword: "responsive design tool", volume: "3,600", difficulty: "Low", relevance: 85 }
];

const competitorAnalysis = [
  { 
    domain: "webflow.com", 
    rank: 1, 
    traffic: "2.8M", 
    keywords: "45K",
    backlinks: "187K",
    strengths: ["Advanced animations", "Designer-friendly"]
  },
  { 
    domain: "wix.com", 
    rank: 2, 
    traffic: "89M", 
    keywords: "180K",
    backlinks: "2.1M",
    strengths: ["Ease of use", "Templates"]
  },
  { 
    domain: "squarespace.com", 
    rank: 3, 
    traffic: "34M", 
    keywords: "67K",
    backlinks: "890K",
    strengths: ["Beautiful designs", "E-commerce"]
  }
];

interface SEOOptimizerProps {
  projectData: any;
}

export default function SEOOptimizer({ projectData }: SEOOptimizerProps) {
  const [pageTitle, setPageTitle] = useState("WebCraft Pro - Visual Website Builder");
  const [metaDescription, setMetaDescription] = useState("Create stunning websites with our intuitive drag-and-drop builder. No coding required.");
  const [focusKeyword, setFocusKeyword] = useState("website builder");
  const [canonicalUrl, setCanonicalUrl] = useState("https://webcraft.pro");

  const totalScore = seoChecklist.reduce((sum, item) => sum + item.score, 0);
  const maxScore = seoChecklist.length * 10;
  const seoScore = Math.round((totalScore / maxScore) * 100);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "complete":
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case "warning":
        return <AlertTriangle className="w-4 h-4 text-yellow-500" />;
      case "incomplete":
        return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default:
        return null;
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Low":
        return "bg-green-500";
      case "Medium":
        return "bg-yellow-500";
      case "High":
        return "bg-red-500";
      default:
        return "bg-slate-500";
    }
  };

  return (
    <div className="space-y-6">
      {/* SEO Score Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Search className="w-5 h-5" />
              <span>SEO Score</span>
            </div>
            <Badge variant={seoScore >= 80 ? "default" : seoScore >= 60 ? "secondary" : "destructive"}>
              {seoScore}/100
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <Progress value={seoScore} className="h-3" />
            <div className="grid grid-cols-3 gap-4 text-center">
              <div>
                <div className="text-2xl font-bold text-green-600">
                  {seoChecklist.filter(item => item.status === "complete").length}
                </div>
                <div className="text-sm text-slate-600">Complete</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-yellow-600">
                  {seoChecklist.filter(item => item.status === "warning").length}
                </div>
                <div className="text-sm text-slate-600">Warnings</div>
              </div>
              <div>
                <div className="text-2xl font-bold text-red-600">
                  {seoChecklist.filter(item => item.status === "incomplete").length}
                </div>
                <div className="text-sm text-slate-600">Issues</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* SEO Tabs */}
      <Tabs defaultValue="basics">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="basics">SEO Basics</TabsTrigger>
          <TabsTrigger value="keywords">Keywords</TabsTrigger>
          <TabsTrigger value="analysis">Analysis</TabsTrigger>
          <TabsTrigger value="competitors">Competitors</TabsTrigger>
        </TabsList>
        
        <TabsContent value="basics" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Page Optimization</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <Label htmlFor="page-title">Page Title</Label>
                <Input
                  id="page-title"
                  value={pageTitle}
                  onChange={(e) => setPageTitle(e.target.value)}
                  maxLength={60}
                  data-testid="input-page-title"
                />
                <div className="text-xs text-slate-500 mt-1">
                  {pageTitle.length}/60 characters
                </div>
              </div>
              
              <div>
                <Label htmlFor="meta-description">Meta Description</Label>
                <Textarea
                  id="meta-description"
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  maxLength={160}
                  className="h-20"
                  data-testid="textarea-meta-description"
                />
                <div className="text-xs text-slate-500 mt-1">
                  {metaDescription.length}/160 characters
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="focus-keyword">Focus Keyword</Label>
                  <Input
                    id="focus-keyword"
                    value={focusKeyword}
                    onChange={(e) => setFocusKeyword(e.target.value)}
                    data-testid="input-focus-keyword"
                  />
                </div>
                <div>
                  <Label htmlFor="canonical-url">Canonical URL</Label>
                  <Input
                    id="canonical-url"
                    value={canonicalUrl}
                    onChange={(e) => setCanonicalUrl(e.target.value)}
                    data-testid="input-canonical-url"
                  />
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">SEO Checklist</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {seoChecklist.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-center justify-between p-3 border rounded-lg"
                      data-testid={`seo-item-${item.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        {getStatusIcon(item.status)}
                        <span className="text-sm">{item.item}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <span className="text-xs text-slate-500">{item.score}/10</span>
                        <Button size="sm" variant="outline" data-testid={`button-fix-${item.id}`}>
                          {item.status === "complete" ? "Review" : "Fix"}
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="keywords" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Target className="w-5 h-5" />
                <span>Keyword Research</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex items-center space-x-2">
                  <Input
                    placeholder="Enter keyword to research..."
                    data-testid="input-keyword-research"
                  />
                  <Button data-testid="button-research-keyword">
                    <Search className="w-4 h-4 mr-2" />
                    Research
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {keywordSuggestions.map((keyword, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between p-4 border rounded-lg hover:bg-slate-50 transition-colors"
                      data-testid={`keyword-${index}`}
                    >
                      <div className="flex-1">
                        <h4 className="font-medium">{keyword.keyword}</h4>
                        <div className="flex items-center space-x-4 text-sm text-slate-500">
                          <span>Volume: {keyword.volume}/month</span>
                          <span>Relevance: {keyword.relevance}%</span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge className={`text-xs ${getDifficultyColor(keyword.difficulty)} text-white`}>
                          {keyword.difficulty}
                        </Badge>
                        <Button size="sm" variant="outline" data-testid={`button-target-${index}`}>
                          Target
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="analysis" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <BarChart3 className="w-5 h-5" />
                  <span>Performance</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Page Speed</span>
                    <Badge variant="secondary">78/100</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Mobile Friendly</span>
                    <Badge variant="default">95/100</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Core Web Vitals</span>
                    <Badge variant="secondary">Good</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Accessibility</span>
                    <Badge variant="default">92/100</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-lg flex items-center space-x-2">
                  <Globe className="w-5 h-5" />
                  <span>Visibility</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-sm">Search Visibility</span>
                    <Badge variant="default">68%</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Indexed Pages</span>
                    <span className="text-sm font-mono">24/30</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Backlinks</span>
                    <span className="text-sm font-mono">342</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-sm">Domain Authority</span>
                    <Badge variant="default">45/100</Badge>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
        
        <TabsContent value="competitors" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="w-5 h-5" />
                <span>Competitor Analysis</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-4">
                  {competitorAnalysis.map((competitor, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg"
                      data-testid={`competitor-${index}`}
                    >
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center space-x-3">
                          <Badge variant="outline">#{competitor.rank}</Badge>
                          <h4 className="font-medium">{competitor.domain}</h4>
                        </div>
                        <Button size="sm" variant="outline" data-testid={`button-analyze-${index}`}>
                          <Eye className="w-4 h-4 mr-1" />
                          Analyze
                        </Button>
                      </div>
                      
                      <div className="grid grid-cols-3 gap-4 text-sm mb-3">
                        <div>
                          <div className="text-slate-500">Traffic</div>
                          <div className="font-mono">{competitor.traffic}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Keywords</div>
                          <div className="font-mono">{competitor.keywords}</div>
                        </div>
                        <div>
                          <div className="text-slate-500">Backlinks</div>
                          <div className="font-mono">{competitor.backlinks}</div>
                        </div>
                      </div>
                      
                      <div>
                        <div className="text-xs text-slate-500 mb-1">Strengths:</div>
                        <div className="flex flex-wrap gap-1">
                          {competitor.strengths.map((strength, strengthIndex) => (
                            <Badge key={strengthIndex} variant="outline" className="text-xs">
                              {strength}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Actions */}
      <div className="flex space-x-3">
        <Button className="flex-1" data-testid="button-apply-seo">
          <CheckCircle className="w-4 h-4 mr-2" />
          Apply SEO Settings
        </Button>
        <Button variant="outline" className="flex-1" data-testid="button-generate-sitemap">
          <FileText className="w-4 h-4 mr-2" />
          Generate Sitemap
        </Button>
        <Button variant="outline" data-testid="button-audit-seo">
          <Search className="w-4 h-4 mr-2" />
          Run Audit
        </Button>
      </div>
    </div>
  );
}