import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  BarChart3, 
  Users, 
  Globe, 
  TrendingUp, 
  TrendingDown,
  Eye,
  Clock,
  MousePointer,
  ArrowUpRight,
  Calendar,
  Download,
  Filter
} from "lucide-react";

const analyticsData = {
  overview: {
    visitors: { current: 12458, previous: 10234, change: 21.7 },
    pageviews: { current: 45678, previous: 38901, change: 17.4 },
    sessions: { current: 8945, previous: 7823, change: 14.3 },
    bounceRate: { current: 32.1, previous: 38.7, change: -17.1 }
  },
  topPages: [
    { page: "/", views: 15420, percentage: 33.8, change: 12.5 },
    { page: "/features", views: 8934, percentage: 19.6, change: 8.2 },
    { page: "/pricing", views: 6750, percentage: 14.8, change: -2.1 },
    { page: "/templates", views: 4521, percentage: 9.9, change: 25.6 },
    { page: "/blog", views: 3890, percentage: 8.5, change: 15.3 }
  ],
  trafficSources: [
    { source: "Direct", visitors: 4567, percentage: 36.7 },
    { source: "Google Search", visitors: 3892, percentage: 31.3 },
    { source: "Social Media", visitors: 2101, percentage: 16.9 },
    { source: "Referrals", visitors: 1234, percentage: 9.9 },
    { source: "Email", visitors: 664, percentage: 5.3 }
  ],
  devices: [
    { device: "Desktop", sessions: 5367, percentage: 60.0 },
    { device: "Mobile", sessions: 2684, percentage: 30.0 },
    { device: "Tablet", sessions: 894, percentage: 10.0 }
  ],
  countries: [
    { country: "United States", visitors: 4567, flag: "🇺🇸" },
    { country: "United Kingdom", visitors: 2134, flag: "🇬🇧" },
    { country: "Canada", visitors: 1876, flag: "🇨🇦" },
    { country: "Germany", visitors: 1543, flag: "🇩🇪" },
    { country: "France", visitors: 1234, flag: "🇫🇷" }
  ],
  realTime: {
    activeUsers: 127,
    pagesPerSession: 3.2,
    avgSessionDuration: "4m 32s",
    newVsReturning: { new: 65.4, returning: 34.6 }
  }
};

const conversionGoals = [
  { goal: "Newsletter Signup", conversions: 234, rate: 1.9, value: "$2,340" },
  { goal: "Free Trial Start", conversions: 89, rate: 0.7, value: "$8,900" },
  { goal: "Contact Form", conversions: 156, rate: 1.3, value: "$15,600" },
  { goal: "Template Download", conversions: 567, rate: 4.6, value: "$0" }
];

interface AnalyticsDashboardProps {
  timeRange: string;
  onTimeRangeChange: (range: string) => void;
}

export default function AnalyticsDashboard({ timeRange, onTimeRangeChange }: AnalyticsDashboardProps) {
  const [selectedMetric, setSelectedMetric] = useState("visitors");

  const formatNumber = (num: number) => {
    if (num >= 1000000) return (num / 1000000).toFixed(1) + "M";
    if (num >= 1000) return (num / 1000).toFixed(1) + "K";
    return num.toLocaleString();
  };

  const getTrendIcon = (change: number) => {
    return change > 0 ? (
      <TrendingUp className="w-4 h-4 text-green-500" />
    ) : (
      <TrendingDown className="w-4 h-4 text-red-500" />
    );
  };

  const getChangeColor = (change: number) => {
    return change > 0 ? "text-green-600" : "text-red-600";
  };

  return (
    <div className="space-y-6">
      {/* Header Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <BarChart3 className="w-5 h-5" />
          <h2 className="text-xl font-semibold">Analytics Dashboard</h2>
          <Badge variant="outline" className="bg-green-50 text-green-700">
            Live Data
          </Badge>
        </div>
        
        <div className="flex items-center space-x-3">
          <Select value={timeRange} onValueChange={onTimeRangeChange}>
            <SelectTrigger className="w-40" data-testid="select-time-range">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
              <SelectItem value="1y">Last year</SelectItem>
            </SelectContent>
          </Select>
          
          <Button size="sm" variant="outline" data-testid="button-export-analytics">
            <Download className="w-4 h-4 mr-2" />
            Export
          </Button>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Visitors</p>
                <p className="text-2xl font-bold">{formatNumber(analyticsData.overview.visitors.current)}</p>
              </div>
              <Users className="w-8 h-8 text-primary" />
            </div>
            <div className="flex items-center mt-2">
              {getTrendIcon(analyticsData.overview.visitors.change)}
              <span className={`text-sm ml-1 ${getChangeColor(analyticsData.overview.visitors.change)}`}>
                {Math.abs(analyticsData.overview.visitors.change)}%
              </span>
              <span className="text-sm text-slate-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Page Views</p>
                <p className="text-2xl font-bold">{formatNumber(analyticsData.overview.pageviews.current)}</p>
              </div>
              <Eye className="w-8 h-8 text-green-500" />
            </div>
            <div className="flex items-center mt-2">
              {getTrendIcon(analyticsData.overview.pageviews.change)}
              <span className={`text-sm ml-1 ${getChangeColor(analyticsData.overview.pageviews.change)}`}>
                {Math.abs(analyticsData.overview.pageviews.change)}%
              </span>
              <span className="text-sm text-slate-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Sessions</p>
                <p className="text-2xl font-bold">{formatNumber(analyticsData.overview.sessions.current)}</p>
              </div>
              <MousePointer className="w-8 h-8 text-blue-500" />
            </div>
            <div className="flex items-center mt-2">
              {getTrendIcon(analyticsData.overview.sessions.change)}
              <span className={`text-sm ml-1 ${getChangeColor(analyticsData.overview.sessions.change)}`}>
                {Math.abs(analyticsData.overview.sessions.change)}%
              </span>
              <span className="text-sm text-slate-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-600">Bounce Rate</p>
                <p className="text-2xl font-bold">{analyticsData.overview.bounceRate.current}%</p>
              </div>
              <ArrowUpRight className="w-8 h-8 text-orange-500" />
            </div>
            <div className="flex items-center mt-2">
              {getTrendIcon(analyticsData.overview.bounceRate.change)}
              <span className={`text-sm ml-1 ${getChangeColor(analyticsData.overview.bounceRate.change)}`}>
                {Math.abs(analyticsData.overview.bounceRate.change)}%
              </span>
              <span className="text-sm text-slate-500 ml-1">vs last period</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Analytics Tabs */}
      <Tabs defaultValue="audience">
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="audience">Audience</TabsTrigger>
          <TabsTrigger value="behavior">Behavior</TabsTrigger>
          <TabsTrigger value="acquisition">Acquisition</TabsTrigger>
          <TabsTrigger value="conversions">Conversions</TabsTrigger>
        </TabsList>
        
        <TabsContent value="audience" className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Real-Time Overview</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Active Users</span>
                    <div className="flex items-center space-x-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                      <span className="text-lg font-semibold">{analyticsData.realTime.activeUsers}</span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Pages/Session</span>
                    <span className="text-lg font-semibold">{analyticsData.realTime.pagesPerSession}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-slate-600">Avg. Session Duration</span>
                    <span className="text-lg font-semibold">{analyticsData.realTime.avgSessionDuration}</span>
                  </div>
                  <div className="pt-4 border-t">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm text-slate-600">New vs Returning</span>
                    </div>
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs">New Visitors</span>
                        <span className="text-xs">{analyticsData.realTime.newVsReturning.new}%</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-xs">Returning Visitors</span>
                        <span className="text-xs">{analyticsData.realTime.newVsReturning.returning}%</span>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Device Breakdown</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {analyticsData.devices.map((device, index) => (
                    <div key={index} className="flex items-center justify-between" data-testid={`device-${index}`}>
                      <span className="text-sm">{device.device}</span>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm font-medium">{formatNumber(device.sessions)}</span>
                        <Badge variant="outline" className="text-xs">
                          {device.percentage}%
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Countries</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-48">
                <div className="space-y-3">
                  {analyticsData.countries.map((country, index) => (
                    <div key={index} className="flex items-center justify-between" data-testid={`country-${index}`}>
                      <div className="flex items-center space-x-3">
                        <span className="text-lg">{country.flag}</span>
                        <span className="text-sm">{country.country}</span>
                      </div>
                      <span className="text-sm font-medium">{formatNumber(country.visitors)}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="behavior" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Top Pages</CardTitle>
            </CardHeader>
            <CardContent>
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {analyticsData.topPages.map((page, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg" data-testid={`page-${index}`}>
                      <div className="flex-1">
                        <div className="font-medium text-sm">{page.page}</div>
                        <div className="text-xs text-slate-500">{page.percentage}% of total views</div>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-medium">{formatNumber(page.views)}</div>
                        <div className={`text-xs flex items-center ${getChangeColor(page.change)}`}>
                          {getTrendIcon(page.change)}
                          <span className="ml-1">{Math.abs(page.change)}%</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="acquisition" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Traffic Sources</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {analyticsData.trafficSources.map((source, index) => (
                  <div key={index} className="flex items-center justify-between" data-testid={`source-${index}`}>
                    <span className="text-sm">{source.source}</span>
                    <div className="flex items-center space-x-3">
                      <div className="w-24 bg-slate-200 rounded-full h-2">
                        <div
                          className="bg-primary h-2 rounded-full"
                          style={{ width: `${source.percentage}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium w-16 text-right">{formatNumber(source.visitors)}</span>
                      <Badge variant="outline" className="text-xs w-12 text-center">
                        {source.percentage}%
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
        
        <TabsContent value="conversions" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Conversion Goals</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {conversionGoals.map((goal, index) => (
                  <div key={index} className="p-4 border rounded-lg" data-testid={`goal-${index}`}>
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="font-medium">{goal.goal}</h4>
                      <Badge variant="outline">{goal.rate}%</Badge>
                    </div>
                    <div className="flex items-center justify-between text-sm text-slate-600">
                      <span>{goal.conversions} conversions</span>
                      <span className="font-medium">{goal.value}</span>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}