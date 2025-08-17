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
import { Search, Plus, Globe, GitBranch, Calendar, Settings } from "lucide-react"
import Link from "next/link"

export default function ProjectsPage() {
  const projects = [
    {
      name: "my-nextjs-app",
      description: "A modern Next.js application with TypeScript",
      framework: "Next.js",
      lastDeployment: "2 minutes ago",
      status: "active",
      url: "https://my-nextjs-app.v-gen.app",
      repository: "github.com/johndoe/my-nextjs-app",
    },
    {
      name: "portfolio-site",
      description: "Personal portfolio website built with React",
      framework: "React",
      lastDeployment: "5 minutes ago",
      status: "building",
      url: "https://portfolio-site.v-gen.app",
      repository: "github.com/johndoe/portfolio-site",
    },
    {
      name: "e-commerce-store",
      description: "Full-stack e-commerce platform",
      framework: "Next.js",
      lastDeployment: "1 hour ago",
      status: "active",
      url: "https://e-commerce-store.v-gen.app",
      repository: "github.com/johndoe/e-commerce-store",
    },
    {
      name: "blog-platform",
      description: "Content management system for blogging",
      framework: "Nuxt.js",
      lastDeployment: "3 hours ago",
      status: "error",
      url: "https://blog-platform.v-gen.app",
      repository: "github.com/johndoe/blog-platform",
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
                <BreadcrumbPage>Projects</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="font-heading text-3xl font-bold">Projects</h1>
            <p className="text-muted-foreground">Manage and deploy your applications with V-GEN.</p>
          </div>
          <Button asChild>
            <Link href="/dashboard/projects/new">
              <Plus className="mr-2 h-4 w-4" />
              New Project
            </Link>
          </Button>
        </div>

        {/* Search */}
        <Card>
          <CardContent className="pt-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search projects..." className="pl-10" />
            </div>
          </CardContent>
        </Card>

        {/* Projects Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project) => (
            <Card key={project.name} className="hover:shadow-md transition-shadow">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div>
                    <CardTitle className="font-heading text-lg">{project.name}</CardTitle>
                    <CardDescription className="mt-1">{project.description}</CardDescription>
                  </div>
                  <Badge
                    variant={
                      project.status === "active"
                        ? "default"
                        : project.status === "building"
                          ? "secondary"
                          : "destructive"
                    }
                  >
                    {project.status}
                  </Badge>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <GitBranch className="h-4 w-4" />
                  <span>{project.framework}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Calendar className="h-4 w-4" />
                  <span>Last deployed {project.lastDeployment}</span>
                </div>

                <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                  <Globe className="h-4 w-4" />
                  <Link href={project.url} target="_blank" className="hover:text-primary transition-colors truncate">
                    {project.url}
                  </Link>
                </div>

                <div className="flex space-x-2 pt-2">
                  <Button variant="outline" size="sm" className="flex-1 bg-transparent" asChild>
                    <Link href={project.url} target="_blank">
                      <Globe className="mr-2 h-4 w-4" />
                      Visit
                    </Link>
                  </Button>
                  <Button variant="outline" size="sm" className="bg-transparent" asChild>
                    <Link href={`/dashboard/projects/${project.name}/settings`}>
                      <Settings className="h-4 w-4" />
                    </Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </>
  )
}
