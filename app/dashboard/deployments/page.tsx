import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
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
import { Search, Filter, GitBranch, Clock, ExternalLink } from "lucide-react"
import Link from "next/link"

export default function DeploymentsPage() {
  const deployments = [
    {
      id: "dep_1234567890",
      project: "my-nextjs-app",
      branch: "main",
      commit: "a1b2c3d",
      status: "success",
      environment: "production",
      time: "2 minutes ago",
      duration: "45s",
      url: "https://my-nextjs-app.v-gen.app",
    },
    {
      id: "dep_1234567891",
      project: "portfolio-site",
      branch: "feature/redesign",
      commit: "e4f5g6h",
      status: "building",
      environment: "preview",
      time: "5 minutes ago",
      duration: "1m 23s",
      url: "https://portfolio-site-git-feature.v-gen.app",
    },
    {
      id: "dep_1234567892",
      project: "e-commerce-store",
      branch: "main",
      commit: "i7j8k9l",
      status: "success",
      environment: "production",
      time: "1 hour ago",
      duration: "2m 15s",
      url: "https://e-commerce-store.v-gen.app",
    },
    {
      id: "dep_1234567893",
      project: "blog-platform",
      branch: "main",
      commit: "m0n1o2p",
      status: "failed",
      environment: "production",
      time: "3 hours ago",
      duration: "1m 45s",
      url: "https://blog-platform.v-gen.app",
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
                <BreadcrumbPage>Deployments</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold">Deployments</h1>
            <p className="text-muted-foreground">Monitor and manage all your deployments across environments.</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/projects/new">Deploy New Project</Link>
          </Button>
        </div>

        {/* Filters */}
        <Card>
          <CardContent className="pt-6">
            <div className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="Search deployments..." className="pl-10" />
              </div>
              <Button variant="outline" className="bg-transparent">
                <Filter className="mr-2 h-4 w-4" />
                Filter
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Deployments Table */}
        <Card>
          <CardHeader>
            <CardTitle className="font-heading">Recent Deployments</CardTitle>
            <CardDescription>All deployment activity across your projects</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Project</TableHead>
                  <TableHead>Branch</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Environment</TableHead>
                  <TableHead>Duration</TableHead>
                  <TableHead>Deployed</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {deployments.map((deployment) => (
                  <TableRow key={deployment.id}>
                    <TableCell>
                      <div className="flex flex-col">
                        <span className="font-medium">{deployment.project}</span>
                        <span className="text-sm text-muted-foreground">{deployment.commit}</span>
                      </div>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <GitBranch className="h-4 w-4 text-muted-foreground" />
                        <span>{deployment.branch}</span>
                      </div>
                    </TableCell>
                    <TableCell>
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
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{deployment.environment}</Badge>
                    </TableCell>
                    <TableCell>
                      <div className="flex items-center space-x-2">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <span>{deployment.duration}</span>
                      </div>
                    </TableCell>
                    <TableCell>{deployment.time}</TableCell>
                    <TableCell className="text-right">
                      <Button variant="ghost" size="sm" asChild>
                        <Link href={deployment.url} target="_blank">
                          <ExternalLink className="h-4 w-4" />
                        </Link>
                      </Button>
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
