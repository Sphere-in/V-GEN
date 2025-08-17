import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { SidebarTrigger } from "@/components/ui/sidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Shield, AlertTriangle, CheckCircle, Clock, MapPin, Smartphone } from "lucide-react"

export default function SecurityPage() {
  const securityEvents = [
    {
      event: "Successful login",
      location: "New York, US",
      device: "Chrome on macOS",
      time: "2 minutes ago",
      status: "success",
    },
    {
      event: "Password changed",
      location: "New York, US",
      device: "Chrome on macOS",
      time: "2 days ago",
      status: "success",
    },
    {
      event: "Failed login attempt",
      location: "Unknown location",
      device: "Unknown device",
      time: "1 week ago",
      status: "warning",
    },
    {
      event: "API key generated",
      location: "New York, US",
      device: "Chrome on macOS",
      time: "2 weeks ago",
      status: "success",
    },
  ]

  return (
    <>
      <header className="flex h-16 shrink-0 items-center gap-2">
        <div className="flex items-center gap-2 px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink href="/dashboard">Dashboard</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>Security</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div>
          <h1 className="font-heading text-3xl font-bold">Security Center</h1>
          <p className="text-muted-foreground">Monitor your account security and manage access controls.</p>
        </div>

        {/* Security Overview */}
        <div className="grid gap-4 md:grid-cols-3">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Security Score</CardTitle>
              <Shield className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-green-600">85/100</div>
              <p className="text-xs text-muted-foreground">Good security posture</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Sessions</CardTitle>
              <Smartphone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">3</div>
              <p className="text-xs text-muted-foreground">Across 2 devices</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Last Login</CardTitle>
              <Clock className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">2m ago</div>
              <p className="text-xs text-muted-foreground">New York, US</p>
            </CardContent>
          </Card>
        </div>

        {/* Security Recommendations */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Security Recommendations</CardTitle>
            <CardDescription>Improve your account security with these suggestions</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium">Enable Two-Factor Authentication</p>
                  <p className="text-sm text-muted-foreground">Add an extra layer of security to your account</p>
                </div>
              </div>
              <Button size="sm">Enable</Button>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <CheckCircle className="h-5 w-5 text-green-600" />
                <div>
                  <p className="font-medium">Strong Password</p>
                  <p className="text-sm text-muted-foreground">Your password meets security requirements</p>
                </div>
              </div>
              <Badge variant="secondary">Completed</Badge>
            </div>

            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center space-x-3">
                <AlertTriangle className="h-5 w-5 text-yellow-600" />
                <div>
                  <p className="font-medium">Review API Keys</p>
                  <p className="text-sm text-muted-foreground">Some API keys haven't been used in 90+ days</p>
                </div>
              </div>
              <Button variant="outline" size="sm" className="bg-transparent">
                Review
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Security Activity */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Recent Security Activity</CardTitle>
            <CardDescription>Monitor login attempts and security events</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Event</TableHead>
                  <TableHead>Location</TableHead>
                  <TableHead>Device</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {securityEvents.map((event, index) => (
                  <TableRow key={index}>
                    <TableCell className="font-medium">{event.event}</TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <span>{event.location}</span>
                      </div>
                    </TableCell>
                    <TableCell>{event.device}</TableCell>
                    <TableCell>{event.time}</TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          event.status === "success"
                            ? "default"
                            : event.status === "warning"
                              ? "secondary"
                              : "destructive"
                        }
                      >
                        {event.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </>
  )
}
