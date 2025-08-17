import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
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
import { Activity, ArrowUpRight, Globe, Zap, Users, TrendingUp, Plus } from "lucide-react"
import Link from "next/link"

export default function DashboardPage() {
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
                <BreadcrumbPage>Overview</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold">Welcome back, John!</h1>
            <p className="text-muted-foreground">Here's what's happening with your deployments today.</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Link>
          </Button>
        </div>

        {/* Stats Cards */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Deployments</CardTitle>
              <Zap className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">1,234</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+20.1%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
              <Globe className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">23</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+2</span> new this week
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Visitors</CardTitle>
              <Users className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">45.2K</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+12.5%</span> from last month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Uptime</CardTitle>
              <Activity className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">99.9%</div>
              <p className="text-xs text-muted-foreground">
                <span className="text-green-600">+0.1%</span> from last month
              </p>
            </CardContent>
          </Card>
        </div>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          {/* Recent Deployments */}
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle className="font-heading">Recent Deployments</CardTitle>
              <CardDescription>Your latest deployment activity</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {[
                  {
                    project: "my-nextjs-app",
                    branch: "main",
                    status: "success",
                    time: "2 minutes ago",
                    url: "https://my-nextjs-app.v-gen.app",
                  },
                  {
                    project: "portfolio-site",
                    branch: "feature/redesign",
                    status: "building",
                    time: "5 minutes ago",
                    url: "https://portfolio-site-git-feature.v-gen.app",
                  },
                  {
                    project: "e-commerce-store",
                    branch: "main",
                    status: "success",
                    time: "1 hour ago",
                    url: "https://e-commerce-store.v-gen.app",
                  },
                  {
                    project: "blog-platform",
                    branch: "main",
                    status: "failed",
                    time: "3 hours ago",
                    url: "https://blog-platform.v-gen.app",
                  },
                ].map((deployment, index) => (
                  <div key={index} className="flex items-center justify-between space-x-4">
                    <div className="flex items-center space-x-4">
                      <div className="flex flex-col">
                        <div className="flex items-center space-x-2">
                          <span className="font-medium">{deployment.project}</span>
                          <Badge
                            variant={
                              deployment.status === "success"
                                ? "default"
                                : deployment.status === "building"
                                  ? "secondary"
                                  : "destructive"
                            }
                          >
                            {deployment.status}
                          </Badge>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {deployment.branch} • {deployment.time}
                        </div>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm" asChild>
                      <Link href={deployment.url} target="_blank">
                        <ArrowUpRight className="h-4 w-4" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Usage Overview */}
          <Card className="col-span-3">
            <CardHeader>
              <CardTitle className="font-heading">Usage Overview</CardTitle>
              <CardDescription>Your current plan usage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Bandwidth</span>
                  <span>75.2 GB / 100 GB</span>
                </div>
                <Progress value={75.2} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Build Minutes</span>
                  <span>420 / 500</span>
                </div>
                <Progress value={84} className="h-2" />
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between text-sm">
                  <span>Function Invocations</span>
                  <span>1.2M / 2M</span>
                </div>
                <Progress value={60} className="h-2" />
              </div>

              <Button variant="outline" className="w-full bg-transparent" asChild>
                <Link href="/dashboard/billing">
                  <TrendingUp className="mr-2 h-4 w-4" />
                  Upgrade Plan
                </Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </>
  )
}
