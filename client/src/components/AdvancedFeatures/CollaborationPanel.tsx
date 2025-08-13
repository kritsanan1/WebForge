import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  Users, 
  MessageCircle, 
  Share2, 
  UserPlus, 
  Clock, 
  Eye, 
  Edit, 
  MessageSquare,
  Link,
  Copy,
  Settings,
  Bell,
  CheckCircle
} from "lucide-react";

const collaborators = [
  {
    id: 1,
    name: "Sarah Chen",
    email: "sarah@company.com",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    role: "Editor",
    status: "online",
    lastActive: "2 mins ago"
  },
  {
    id: 2,
    name: "Mike Johnson",
    email: "mike@company.com",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    role: "Viewer",
    status: "offline",
    lastActive: "1 hour ago"
  },
  {
    id: 3,
    name: "Emma Davis",
    email: "emma@company.com",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    role: "Editor",
    status: "online",
    lastActive: "5 mins ago"
  }
];

const comments = [
  {
    id: 1,
    author: "Sarah Chen",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    message: "The hero section looks great! Should we adjust the font size for mobile?",
    timestamp: "10 mins ago",
    element: "Hero Section",
    resolved: false
  },
  {
    id: 2,
    author: "Mike Johnson",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    message: "Added the company logo to the header. Let me know what you think!",
    timestamp: "25 mins ago",
    element: "Header",
    resolved: true
  },
  {
    id: 3,
    author: "Emma Davis",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&auto=format&fit=crop&w=200&h=200",
    message: "The color scheme is perfect. Can we make the call-to-action button more prominent?",
    timestamp: "1 hour ago",
    element: "CTA Section",
    resolved: false
  }
];

const activities = [
  {
    id: 1,
    user: "Sarah Chen",
    action: "edited",
    target: "Hero Section",
    timestamp: "5 mins ago"
  },
  {
    id: 2,
    user: "Emma Davis",
    action: "added comment to",
    target: "Navigation Menu",
    timestamp: "12 mins ago"
  },
  {
    id: 3,
    user: "Mike Johnson",
    action: "uploaded asset",
    target: "company-logo.svg",
    timestamp: "20 mins ago"
  },
  {
    id: 4,
    user: "Sarah Chen",
    action: "published version",
    target: "v1.2",
    timestamp: "1 hour ago"
  }
];

interface CollaborationPanelProps {
  projectId: string;
}

export default function CollaborationPanel({ projectId }: CollaborationPanelProps) {
  const [inviteEmail, setInviteEmail] = useState("");
  const [inviteRole, setInviteRole] = useState("Viewer");
  const [newComment, setNewComment] = useState("");
  const [shareDialogOpen, setShareDialogOpen] = useState(false);

  const getStatusColor = (status: string) => {
    return status === "online" ? "bg-green-500" : "bg-slate-400";
  };

  const getRoleColor = (role: string) => {
    return role === "Editor" ? "bg-blue-500" : "bg-slate-500";
  };

  const shareUrl = `https://webcraft.pro/project/${projectId}`;

  const copyShareUrl = () => {
    navigator.clipboard.writeText(shareUrl);
    // Add toast notification here
  };

  return (
    <div className="space-y-6">
      {/* Project Sharing */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Share2 className="w-5 h-5" />
              <span>Project Sharing</span>
            </div>
            <Dialog open={shareDialogOpen} onOpenChange={setShareDialogOpen}>
              <DialogTrigger asChild>
                <Button size="sm" data-testid="button-share-project">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Share Project</DialogTitle>
                </DialogHeader>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium mb-2 block">Project URL</label>
                    <div className="flex items-center space-x-2">
                      <Input value={shareUrl} readOnly data-testid="input-share-url" />
                      <Button size="sm" onClick={copyShareUrl} data-testid="button-copy-url">
                        <Copy className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <Button variant="outline" data-testid="button-share-view-only">
                      <Eye className="w-4 h-4 mr-2" />
                      View Only
                    </Button>
                    <Button variant="outline" data-testid="button-share-edit-access">
                      <Edit className="w-4 h-4 mr-2" />
                      Edit Access
                    </Button>
                  </div>
                </div>
              </DialogContent>
            </Dialog>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center space-x-2">
            <Input
              placeholder="Enter email to invite"
              value={inviteEmail}
              onChange={(e) => setInviteEmail(e.target.value)}
              data-testid="input-invite-email"
            />
            <Select value={inviteRole} onValueChange={setInviteRole}>
              <SelectTrigger className="w-32" data-testid="select-invite-role">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Viewer">Viewer</SelectItem>
                <SelectItem value="Editor">Editor</SelectItem>
                <SelectItem value="Admin">Admin</SelectItem>
              </SelectContent>
            </Select>
            <Button data-testid="button-send-invite">
              <UserPlus className="w-4 h-4 mr-2" />
              Invite
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Collaboration Tabs */}
      <Card>
        <CardContent className="p-0">
          <Tabs defaultValue="collaborators">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="collaborators">Team</TabsTrigger>
              <TabsTrigger value="comments">Comments</TabsTrigger>
              <TabsTrigger value="activity">Activity</TabsTrigger>
            </TabsList>
            
            <TabsContent value="collaborators" className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Team Members</h3>
                <Badge variant="outline">{collaborators.length} members</Badge>
              </div>
              
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {collaborators.map((collaborator) => (
                    <div
                      key={collaborator.id}
                      className="flex items-center justify-between p-3 border rounded-lg hover:bg-slate-50 transition-colors"
                      data-testid={`collaborator-${collaborator.id}`}
                    >
                      <div className="flex items-center space-x-3">
                        <div className="relative">
                          <Avatar className="w-10 h-10">
                            <AvatarImage src={collaborator.avatar} alt={collaborator.name} />
                            <AvatarFallback>
                              {collaborator.name.split(' ').map(n => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                          <div className={`absolute -bottom-1 -right-1 w-3 h-3 ${getStatusColor(collaborator.status)} rounded-full border-2 border-white`}></div>
                        </div>
                        <div>
                          <h4 className="font-medium text-sm">{collaborator.name}</h4>
                          <p className="text-xs text-slate-500">{collaborator.email}</p>
                          <p className="text-xs text-slate-400">Last active {collaborator.lastActive}</p>
                        </div>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Badge variant="outline" className={`text-xs ${getRoleColor(collaborator.role)} text-white`}>
                          {collaborator.role}
                        </Badge>
                        <Button size="sm" variant="ghost" data-testid={`button-manage-${collaborator.id}`}>
                          <Settings className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="comments" className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Comments & Feedback</h3>
                <Badge variant="outline">{comments.filter(c => !c.resolved).length} open</Badge>
              </div>
              
              {/* Add Comment */}
              <div className="flex items-center space-x-2">
                <Input
                  placeholder="Add a comment..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  data-testid="input-new-comment"
                />
                <Button size="sm" data-testid="button-add-comment">
                  <MessageSquare className="w-4 h-4" />
                </Button>
              </div>
              
              <ScrollArea className="h-64">
                <div className="space-y-4">
                  {comments.map((comment) => (
                    <div
                      key={comment.id}
                      className={`p-4 border rounded-lg ${comment.resolved ? 'bg-green-50 border-green-200' : 'bg-white'}`}
                      data-testid={`comment-${comment.id}`}
                    >
                      <div className="flex items-start space-x-3">
                        <Avatar className="w-8 h-8">
                          <AvatarImage src={comment.avatar} alt={comment.author} />
                          <AvatarFallback>
                            {comment.author.split(' ').map(n => n[0]).join('')}
                          </AvatarFallback>
                        </Avatar>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div className="flex items-center space-x-2">
                              <h4 className="font-medium text-sm">{comment.author}</h4>
                              <Badge variant="outline" className="text-xs">{comment.element}</Badge>
                              {comment.resolved && (
                                <Badge variant="default" className="text-xs bg-green-500">
                                  <CheckCircle className="w-3 h-3 mr-1" />
                                  Resolved
                                </Badge>
                              )}
                            </div>
                            <span className="text-xs text-slate-500">{comment.timestamp}</span>
                          </div>
                          <p className="text-sm text-slate-700">{comment.message}</p>
                          {!comment.resolved && (
                            <Button size="sm" variant="outline" className="mt-2" data-testid={`button-resolve-${comment.id}`}>
                              Mark as Resolved
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
            
            <TabsContent value="activity" className="p-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">Recent Activity</h3>
                <Button size="sm" variant="outline" data-testid="button-activity-settings">
                  <Bell className="w-4 h-4 mr-2" />
                  Notifications
                </Button>
              </div>
              
              <ScrollArea className="h-64">
                <div className="space-y-3">
                  {activities.map((activity) => (
                    <div
                      key={activity.id}
                      className="flex items-center space-x-3 p-3 border-l-2 border-slate-200 pl-4"
                      data-testid={`activity-${activity.id}`}
                    >
                      <div className="w-2 h-2 bg-primary rounded-full"></div>
                      <div className="flex-1">
                        <p className="text-sm">
                          <span className="font-medium">{activity.user}</span>
                          {" "}{activity.action}{" "}
                          <span className="font-medium">{activity.target}</span>
                        </p>
                        <p className="text-xs text-slate-500">{activity.timestamp}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </TabsContent>
          </Tabs>
        </CardContent>
      </Card>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" className="flex items-center justify-center space-x-2" data-testid="button-live-collaboration">
          <Users className="w-4 h-4" />
          <span>Live Mode</span>
        </Button>
        <Button variant="outline" className="flex items-center justify-center space-x-2" data-testid="button-export-comments">
          <MessageCircle className="w-4 h-4" />
          <span>Export Feedback</span>
        </Button>
      </div>
    </div>
  );
}