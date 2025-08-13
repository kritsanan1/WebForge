import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Switch } from "@/components/ui/switch";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { 
  Zap, 
  Mail, 
  BarChart3, 
  CreditCard, 
  MessageCircle, 
  Calendar, 
  ShoppingCart, 
  Users, 
  Bell,
  Settings,
  Link,
  Check,
  Plus
} from "lucide-react";

const integrations = [
  {
    id: "google-analytics",
    name: "Google Analytics",
    icon: BarChart3,
    category: "Analytics",
    description: "Track website traffic and user behavior",
    status: "connected",
    color: "bg-orange-500",
    features: ["Real-time tracking", "Custom events", "E-commerce tracking"]
  },
  {
    id: "mailchimp",
    name: "Mailchimp",
    icon: Mail,
    category: "Email Marketing",
    description: "Automated email campaigns and newsletters",
    status: "available",
    color: "bg-yellow-500",
    features: ["Contact forms", "Automated campaigns", "Audience segmentation"]
  },
  {
    id: "stripe",
    name: "Stripe",
    icon: CreditCard,
    category: "Payments",
    description: "Accept payments and manage subscriptions",
    status: "available",
    color: "bg-blue-500",
    features: ["Payment processing", "Subscription billing", "Customer portal"]
  },
  {
    id: "intercom",
    name: "Intercom",
    icon: MessageCircle,
    category: "Customer Support",
    description: "Live chat and customer messaging",
    status: "connected",
    color: "bg-purple-500",
    features: ["Live chat widget", "Help center", "Customer data"]
  },
  {
    id: "calendly",
    name: "Calendly",
    icon: Calendar,
    category: "Scheduling",
    description: "Online appointment scheduling",
    status: "available",
    color: "bg-green-500",
    features: ["Booking widget", "Calendar sync", "Automated reminders"]
  },
  {
    id: "shopify",
    name: "Shopify",
    icon: ShoppingCart,
    category: "E-commerce",
    description: "Complete e-commerce platform integration",
    status: "available",
    color: "bg-green-600",
    features: ["Product catalog", "Inventory management", "Order processing"]
  },
  {
    id: "hubspot",
    name: "HubSpot",
    icon: Users,
    category: "CRM",
    description: "Customer relationship management",
    status: "available",
    color: "bg-orange-600",
    features: ["Lead tracking", "Contact management", "Sales pipeline"]
  },
  {
    id: "slack",
    name: "Slack",
    icon: Bell,
    category: "Notifications",
    description: "Team notifications and alerts",
    status: "available",
    color: "bg-purple-600",
    features: ["Form notifications", "Error alerts", "Team updates"]
  }
];

const categories = ["All", "Analytics", "Email Marketing", "Payments", "Customer Support", "Scheduling", "E-commerce", "CRM", "Notifications"];

interface IntegrationHubProps {
  onIntegrationConnect: (integration: any) => void;
}

export default function IntegrationHub({ onIntegrationConnect }: IntegrationHubProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedIntegration, setSelectedIntegration] = useState<any>(null);
  const [configDialogOpen, setConfigDialogOpen] = useState(false);

  const filteredIntegrations = integrations.filter(integration => {
    const matchesCategory = selectedCategory === "All" || integration.category === selectedCategory;
    const matchesSearch = integration.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         integration.description.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const connectedIntegrations = integrations.filter(i => i.status === "connected");

  const handleConnect = (integration: any) => {
    setSelectedIntegration(integration);
    setConfigDialogOpen(true);
  };

  return (
    <div className="space-y-6">
      {/* Connected Integrations Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Zap className="w-5 h-5" />
              <span>Active Integrations</span>
            </div>
            <Badge variant="outline">{connectedIntegrations.length} connected</Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-4 overflow-x-auto pb-2">
            {connectedIntegrations.map((integration) => {
              const Icon = integration.icon;
              return (
                <div
                  key={integration.id}
                  className="flex items-center space-x-2 bg-slate-50 rounded-lg p-3 min-w-fit"
                  data-testid={`connected-${integration.id}`}
                >
                  <div className={`p-1 ${integration.color} rounded`}>
                    <Icon className="w-4 h-4 text-white" />
                  </div>
                  <span className="text-sm font-medium">{integration.name}</span>
                  <Badge variant="default" className="text-xs">Active</Badge>
                </div>
              );
            })}
            {connectedIntegrations.length === 0 && (
              <p className="text-slate-500 text-sm">No active integrations</p>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Integration Browser */}
      <Card>
        <CardHeader>
          <CardTitle>Integration Marketplace</CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="browse">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="browse">Browse All</TabsTrigger>
              <TabsTrigger value="manage">Manage Connected</TabsTrigger>
            </TabsList>
            
            <TabsContent value="browse" className="space-y-4">
              {/* Search and Filter */}
              <div className="space-y-4">
                <Input
                  placeholder="Search integrations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  data-testid="input-integration-search"
                />
                
                <div className="flex items-center space-x-2 overflow-x-auto pb-2">
                  {categories.map((category) => (
                    <Button
                      key={category}
                      variant={selectedCategory === category ? "default" : "outline"}
                      size="sm"
                      onClick={() => setSelectedCategory(category)}
                      className="whitespace-nowrap"
                      data-testid={`filter-${category.toLowerCase().replace(' ', '-')}`}
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>

              {/* Integrations Grid */}
              <ScrollArea className="h-[400px]">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {filteredIntegrations.map((integration) => {
                    const Icon = integration.icon;
                    return (
                      <Card
                        key={integration.id}
                        className="hover:shadow-lg transition-shadow cursor-pointer"
                        data-testid={`integration-${integration.id}`}
                      >
                        <CardContent className="p-6">
                          <div className="flex items-start justify-between mb-4">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 ${integration.color} rounded-lg`}>
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{integration.name}</h3>
                                <Badge variant="outline" className="text-xs">
                                  {integration.category}
                                </Badge>
                              </div>
                            </div>
                            {integration.status === "connected" ? (
                              <Badge variant="default" className="text-xs">
                                <Check className="w-3 h-3 mr-1" />
                                Connected
                              </Badge>
                            ) : (
                              <Button
                                size="sm"
                                onClick={() => handleConnect(integration)}
                                data-testid={`button-connect-${integration.id}`}
                              >
                                <Plus className="w-4 h-4 mr-1" />
                                Connect
                              </Button>
                            )}
                          </div>
                          
                          <p className="text-sm text-slate-600 mb-4">{integration.description}</p>
                          
                          <div className="space-y-1">
                            {integration.features.map((feature, index) => (
                              <div key={index} className="flex items-center space-x-2 text-xs text-slate-500">
                                <Check className="w-3 h-3" />
                                <span>{feature}</span>
                              </div>
                            ))}
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="manage" className="space-y-4">
              <ScrollArea className="h-[400px]">
                <div className="space-y-4">
                  {connectedIntegrations.map((integration) => {
                    const Icon = integration.icon;
                    return (
                      <Card key={integration.id} data-testid={`manage-${integration.id}`}>
                        <CardContent className="p-6">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center space-x-3">
                              <div className={`p-2 ${integration.color} rounded-lg`}>
                                <Icon className="w-6 h-6 text-white" />
                              </div>
                              <div>
                                <h3 className="font-semibold">{integration.name}</h3>
                                <p className="text-sm text-slate-600">{integration.description}</p>
                              </div>
                            </div>
                            <div className="flex items-center space-x-2">
                              <Switch defaultChecked data-testid={`switch-${integration.id}`} />
                              <Button 
                                size="sm" 
                                variant="outline"
                                data-testid={`button-configure-${integration.id}`}
                              >
                                <Settings className="w-4 h-4" />
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                  
                  {connectedIntegrations.length === 0 && (
                    <div className="text-center py-8 text-slate-500">
                      <Link className="w-12 h-12 mx-auto mb-4 opacity-50" />
                      <p>No connected integrations</p>
                      <p className="text-sm">Connect your first integration to get started</p>
                    </div>
                  )}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Configuration Dialog */}
      <Dialog open={configDialogOpen} onOpenChange={setConfigDialogOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Connect {selectedIntegration?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div className="text-center py-6">
              {selectedIntegration && (
                <div className={`inline-flex p-4 ${selectedIntegration.color} rounded-full mb-4`}>
                  <selectedIntegration.icon className="w-8 h-8 text-white" />
                </div>
              )}
              <h3 className="font-semibold mb-2">Connect to {selectedIntegration?.name}</h3>
              <p className="text-sm text-slate-600 mb-6">
                Enter your API credentials to connect this integration
              </p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="api-key">API Key</Label>
                <Input
                  id="api-key"
                  type="password"
                  placeholder="Enter your API key"
                  data-testid="input-api-key"
                />
              </div>
              <div>
                <Label htmlFor="api-secret">API Secret (if required)</Label>
                <Input
                  id="api-secret"
                  type="password"
                  placeholder="Enter your API secret"
                  data-testid="input-api-secret"
                />
              </div>
            </div>
            
            <div className="flex space-x-3">
              <Button
                className="flex-1"
                onClick={() => {
                  onIntegrationConnect(selectedIntegration);
                  setConfigDialogOpen(false);
                }}
                data-testid="button-confirm-connect"
              >
                Connect Integration
              </Button>
              <Button
                variant="outline"
                onClick={() => setConfigDialogOpen(false)}
                data-testid="button-cancel-connect"
              >
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}