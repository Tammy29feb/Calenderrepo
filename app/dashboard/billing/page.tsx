import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { CreditCard, HelpCircle, Mail, MessageSquare, Settings2, Zap } from "lucide-react";

export default function BillingSupportPage() {
  const invoices = [
    { id: "INV-001", date: "Jan 15, 2024", amount: "$49.00", status: "paid" },
    { id: "INV-002", date: "Dec 15, 2023", amount: "$49.00", status: "paid" },
    { id: "INV-003", date: "Nov 15, 2023", amount: "$49.00", status: "paid" },
  ];

  const supportTickets = [
    { id: "TICKET-001", subject: "Payment issue", status: "resolved", date: "2 days ago" },
    { id: "TICKET-002", subject: "Feature request", status: "in progress", date: "1 week ago" },
    { id: "TICKET-003", subject: "Account settings", status: "open", date: "2 weeks ago" },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold">Billing & Support</h1>
          <p className="text-muted-foreground">Manage your subscription and get help</p>
        </div>
        <Button variant="outline">
          <Settings2 className="w-4 h-4 mr-2" />
          Billing Settings
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Current Plan Card */}
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Your Plan</CardTitle>
            <CardDescription>Pro Plan - $49/month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Storage Usage</Label>
                <span className="text-sm font-medium">45% used</span>
              </div>
              <Progress value={45} className="h-2" />
              <p className="text-sm text-muted-foreground">15GB of 50GB used</p>
            </div>

            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <Label>Team Members</Label>
                <span className="text-sm font-medium">8/10 seats used</span>
              </div>
              <Progress value={80} className="h-2" />
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <p className="font-medium">Auto-renewal</p>
                <p className="text-sm text-muted-foreground">Next billing date: Feb 15, 2024</p>
              </div>
              <Switch defaultChecked />
            </div>
          </CardContent>
          <CardFooter className="flex flex-col items-start gap-2">
            <Button variant="outline" className="w-full">
              Upgrade Plan
            </Button>
            <Button variant="ghost" className="text-destructive hover:text-destructive">
              Cancel Subscription
            </Button>
          </CardFooter>
        </Card>

        {/* Quick Actions */}
        <div className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Quick Actions</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Button variant="outline" className="justify-start gap-3">
                <CreditCard className="w-4 h-4" />
                Update Payment Method
              </Button>
              <Button variant="outline" className="justify-start gap-3">
                <Mail className="w-4 h-4" />
                Request Invoice
              </Button>
              <Button variant="outline" className="justify-start gap-3">
                <Zap className="w-4 h-4" />
                Usage Analytics
              </Button>
            </CardContent>
          </Card>

          {/* Support Card */}
          <Card>
            <CardHeader>
              <CardTitle>Need Help?</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Button className="w-full gap-3">
                <MessageSquare className="w-4 h-4" />
                Chat Support
              </Button>
              <Button variant="outline" className="w-full gap-3">
                <Mail className="w-4 h-4" />
                Email Us
              </Button>
              <Button variant="outline" className="w-full gap-3">
                <HelpCircle className="w-4 h-4" />
                Help Center
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Invoices Table */}
      <Card>
        <CardHeader>
          <CardTitle>Invoice History</CardTitle>
          <CardDescription>Your recent invoices and payments</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <div className="grid grid-cols-12 p-4 font-medium border-b">
              <div className="col-span-4">Invoice ID</div>
              <div className="col-span-3">Date</div>
              <div className="col-span-3">Amount</div>
              <div className="col-span-2">Status</div>
            </div>
            {invoices.map((invoice) => (
              <div key={invoice.id} className="grid grid-cols-12 p-4 border-b last:border-b-0 hover:bg-muted/50">
                <div className="col-span-4 font-medium">{invoice.id}</div>
                <div className="col-span-3 text-muted-foreground">{invoice.date}</div>
                <div className="col-span-3">{invoice.amount}</div>
                <div className="col-span-2">
                  <Badge variant="outline" className="text-green-600 border-green-200">
                    {invoice.status}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Support Tickets */}
      <Card>
        <CardHeader>
          <CardTitle>Your Support Tickets</CardTitle>
          <CardDescription>Recent support requests and their status</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="border rounded-lg">
            <div className="grid grid-cols-12 p-4 font-medium border-b">
              <div className="col-span-4">Ticket ID</div>
              <div className="col-span-5">Subject</div>
              <div className="col-span-3">Status</div>
            </div>
            {supportTickets.map((ticket) => (
              <div key={ticket.id} className="grid grid-cols-12 p-4 border-b last:border-b-0 hover:bg-muted/50">
                <div className="col-span-4 font-medium">{ticket.id}</div>
                <div className="col-span-5">{ticket.subject}</div>
                <div className="col-span-3">
                  <Badge 
                    variant={
                      ticket.status === "resolved" ? "default" : 
                      ticket.status === "in progress" ? "secondary" : "outline"
                    }
                  >
                    {ticket.status}
                  </Badge>
                  <span className="ml-2 text-sm text-muted-foreground">{ticket.date}</span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="outline">View All Tickets</Button>
        </CardFooter>
      </Card>
    </div>
  );
}