"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CalendarDays, Clock, Users, ArrowUp, TrendingUp, BarChart2 } from "lucide-react";
import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const userGrowthData = [
  { month: "Jan", users: 400 },
  { month: "Feb", users: 600 },
  { month: "Mar", users: 800 },
  { month: "Apr", users: 1000 },
  { month: "May", users: 1200 },
  { month: "Jun", users: 1245 },
];

const eventStatsData = [
  { month: "Jan", events: 120, meetings: 80 },
  { month: "Feb", events: 200, meetings: 105 },
  { month: "Mar", events: 150, meetings: 87 },
  { month: "Apr", events: 180, meetings: 93 },
  { month: "May", events: 210, meetings: 110 },
  { month: "Jun", events: 240, meetings: 130 },
];

export default function AnalyticsPage() {
  return (
    <div className="p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Analytics Dashboard</h1>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <CalendarDays className="size-4" />
          <span>Last 30 days</span>
        </div>
      </div>

      <Separator />

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow">
          <CardContent className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Users className="text-primary size-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Users</p>
              <p className="text-lg font-semibold">1,245</p>
              <div className="flex items-center text-xs text-green-500 mt-1">
                <ArrowUp className="size-3" />
                <span>12.5% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow">
          <CardContent className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <CalendarDays className="text-primary size-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Events</p>
              <p className="text-lg font-semibold">452</p>
              <div className="flex items-center text-xs text-green-500 mt-1">
                <ArrowUp className="size-3" />
                <span>8.3% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="rounded-2xl shadow-md p-4 hover:shadow-lg transition-shadow">
          <CardContent className="flex items-center gap-4">
            <div className="p-3 rounded-full bg-primary/10">
              <Clock className="text-primary size-6" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Total Hours Scheduled</p>
              <p className="text-lg font-semibold">89h 30m</p>
              <div className="flex items-center text-xs text-green-500 mt-1">
                <ArrowUp className="size-3" />
                <span>15.2% from last month</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="rounded-2xl shadow-md p-6">
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={userGrowthData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis 
                  dataKey="month" 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis />
                <Tooltip />
                <Bar 
                  dataKey="users" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex gap-2 font-medium leading-none">
              Trending up by 12.5% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="leading-none text-muted-foreground">
              Showing user growth for the last 6 months
            </div>
          </CardFooter>
        </Card>

        <Card className="rounded-2xl shadow-md p-6">
          <CardHeader>
            <CardTitle>Event Statistics</CardTitle>
            <CardDescription>January - June 2024</CardDescription>
          </CardHeader>
          <CardContent className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={eventStatsData}>
                <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                <XAxis 
                  dataKey="month" 
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis />
                <Tooltip />
                <Bar 
                  dataKey="events" 
                  fill="hsl(var(--primary))" 
                  radius={[4, 4, 0, 0]} 
                />
                <Bar 
                  dataKey="meetings" 
                  fill="hsl(var(--secondary))" 
                  radius={[4, 4, 0, 0]} 
                />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
          <CardFooter className="flex-col items-start gap-2 text-sm">
            <div className="flex gap-2 font-medium leading-none">
              Trending up by 8.3% this month <TrendingUp className="h-4 w-4" />
            </div>
            <div className="leading-none text-muted-foreground">
              Showing events and meetings for the last 6 months
            </div>
          </CardFooter>
        </Card>
      </div>

      <Card className="rounded-2xl shadow-md p-6">
        <CardHeader>
          <CardTitle>Recent Activity</CardTitle>
          <CardDescription>Latest user actions and events</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {[
              { id: 1, type: 'user', title: 'New user registered', time: '2 hours ago', eventType: 'Signup' },
              { id: 2, type: 'event', title: 'Meeting scheduled', time: '5 hours ago', eventType: 'Meeting' },
              { id: 3, type: 'event', title: 'Webinar completed', time: '1 day ago', eventType: 'Webinar' },
              { id: 4, type: 'user', title: 'User profile updated', time: '2 days ago', eventType: 'Update' },
              { id: 5, type: 'event', title: 'New event created', time: '3 days ago', eventType: 'Creation' },
            ].map((item) => (
              <div key={item.id} className="flex items-center gap-4 p-3 hover:bg-muted/50 rounded-lg">
                <div className={`p-2 rounded-full ${item.type === 'user' ? 'bg-primary/10' : 'bg-secondary/10'}`}>
                  {item.type === 'user' ? (
                    <Users className="text-primary size-4" />
                  ) : (
                    <CalendarDays className="text-secondary size-4" />
                  )}
                </div>
                <div className="flex-1">
                  <p className="text-sm font-medium">{item.title}</p>
                  <p className="text-xs text-muted-foreground">{item.time}</p>
                </div>
                <span className="text-xs px-2 py-1 bg-muted rounded-full">{item.eventType}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}