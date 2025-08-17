import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Github, Globe, Zap } from "lucide-react"

export default function NewProjectPage() {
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
                <BreadcrumbLink href="/dashboard/projects">Projects</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />
              <BreadcrumbItem>
                <BreadcrumbPage>New Project</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
        </div>
      </header>

      <div className="flex flex-1 flex-col gap-4 p-4 pt-0">
        <div>
          <h1 className="font-heading text-3xl font-bold">Create New Project</h1>
          <p className="text-muted-foreground">Deploy your application to V-GEN in minutes.</p>
        </div>

        <div className="grid gap-6 max-w-2xl">
          {/* Import from Git */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center">
                <Github className="mr-2 h-5 w-5" />
                Import Git Repository
              </CardTitle>
              <CardDescription>Connect your existing Git repository to deploy automatically.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="repository">Repository URL</Label>
                <Input
                  id="repository"
                  placeholder="https://github.com/username/repository"
                  className="font-mono text-sm"
                />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="branch">Branch</Label>
                  <Input id="branch" placeholder="main" defaultValue="main" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="framework">Framework</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Auto-detect" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="nextjs">Next.js</SelectItem>
                      <SelectItem value="react">React</SelectItem>
                      <SelectItem value="vue">Vue.js</SelectItem>
                      <SelectItem value="nuxt">Nuxt.js</SelectItem>
                      <SelectItem value="svelte">SvelteKit</SelectItem>
                      <SelectItem value="static">Static HTML</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <Button className="w-full">
                <Github className="mr-2 h-4 w-4" />
                Import Repository
              </Button>
            </CardContent>
          </Card>

          {/* Project Configuration */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading flex items-center">
                <Zap className="mr-2 h-5 w-5" />
                Project Configuration
              </CardTitle>
              <CardDescription>Configure your project settings and deployment options.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="projectName">Project Name</Label>
                <Input id="projectName" placeholder="my-awesome-project" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Description</Label>
                <Textarea id="description" placeholder="A brief description of your project..." />
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="buildCommand">Build Command</Label>
                  <Input id="buildCommand" placeholder="npm run build" className="font-mono text-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="outputDirectory">Output Directory</Label>
                  <Input id="outputDirectory" placeholder="dist" className="font-mono text-sm" />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="installCommand">Install Command</Label>
                <Input id="installCommand" placeholder="npm install" className="font-mono text-sm" />
              </div>
            </CardContent>
          </Card>

          {/* Environment Variables */}
          <Card>
            <CardHeader>
              <CardTitle className="font-heading">Environment Variables</CardTitle>
              <CardDescription>Add environment variables for your project.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="envKey">Key</Label>
                  <Input id="envKey" placeholder="API_KEY" className="font-mono text-sm" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="envValue">Value</Label>
                  <Input id="envValue" placeholder="your-api-key" className="font-mono text-sm" />
                </div>
              </div>
              <Button variant="outline" size="sm" className="bg-transparent">
                Add Variable
              </Button>
            </CardContent>
          </Card>

          {/* Deploy Button */}
          <div className="flex space-x-4">
            <Button className="flex-1">
              <Globe className="mr-2 h-4 w-4" />
              Deploy Project
            </Button>
            <Button variant="outline" className="bg-transparent">
              Save as Draft
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
