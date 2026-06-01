import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Plus, Search, Settings, Users } from "lucide-react";

export default function TeamPage() {
  const teamMembers = [
    {
      id: 1,
      name: "Alex Johnson",
      role: "Frontend Developer",
      email: "alex@example.com",
      avatar: "/avatars/alex.jpg",
      status: "active",
    },
    {
      id: 2,
      name: "Sarah Williams",
      role: "UI/UX Designer",
      email: "sarah@example.com",
      avatar: "/avatars/sarah.jpg",
      status: "active",
    },
    {
      id: 3,
      name: "Michael Chen",
      role: "Backend Developer",
      email: "michael@example.com",
      avatar: "/avatars/michael.jpg",
      status: "on leave",
    },
    {
      id: 4,
      name: "Emily Davis",
      role: "Product Manager",
      email: "emily@example.com",
      avatar: "/avatars/emily.jpg",
      status: "active",
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Team Alpha</h1>
          <p className="text-muted-foreground">Manage your team members and settings</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline">
            <Settings className="w-4 h-4 mr-2" />
            Settings
          </Button>
          <Button>
            <Plus className="w-4 h-4 mr-2" />
            Add Member
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="md:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Team Members
            </CardTitle>
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search members..."
                className="pl-10"
              />
            </div>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamMembers.map((member) => (
                <div
                  key={member.id}
                  className="flex items-center p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                >
                  <Avatar className="h-10 w-10">
                    <AvatarImage src={member.avatar} />
                    <AvatarFallback>
                      {member.name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div className="ml-4 flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium">{member.name}</p>
                      <Badge
                        variant={
                          member.status === "active" ? "default" : "secondary"
                        }
                        className="text-xs"
                      >
                        {member.status}
                      </Badge>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {member.role}
                    </p>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    {member.email}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Team Stats</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between">
                <p className="text-muted-foreground">Total Members</p>
                <p className="font-medium">24</p>
              </div>
              <div className="flex justify-between">
                <p className="text-muted-foreground">Active</p>
                <p className="font-medium">21</p>
              </div>
              <div className="flex justify-between">
                <p className="text-muted-foreground">On Leave</p>
                <p className="font-medium">3</p>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Recent Activity</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                "Michael joined the team",
                "Sarah updated project designs",
                "Emily created new sprint",
                "Alex deployed new features",
              ].map((activity, index) => (
                <div key={index} className="flex items-start gap-3">
                  <div className="h-2 w-2 mt-2 rounded-full bg-primary" />
                  <p className="text-sm">{activity}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}