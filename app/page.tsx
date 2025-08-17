import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ThemeToggle } from "@/components/theme-toggle"
import { ArrowRight, Zap, Shield, Globe, Github, Twitter, Linkedin } from "lucide-react"
import Link from "next/link"

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
              V
            </div>
            <span className="font-heading text-xl font-bold">V-GEN</span>
          </div>

          <nav className="hidden md:flex items-center space-x-6">
            <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
              Features
            </Link>
            <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
              Pricing
            </Link>
            <Link href="#docs" className="text-sm font-medium hover:text-primary transition-colors">
              Docs
            </Link>
            <Link href="#support" className="text-sm font-medium hover:text-primary transition-colors">
              Support
            </Link>
          </nav>

          <div className="flex items-center space-x-3">
            <ThemeToggle />
            <Button variant="ghost" size="sm" asChild>
              <Link href="/auth/signin">Sign In</Link>
            </Button>
            <Button size="sm" asChild>
              <Link href="/auth/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-4xl">
          <Badge variant="secondary" className="mb-6">
            🚀 Now supporting Next.js 15.4.6
          </Badge>

          <h1 className="font-heading text-3xl sm:text-4xl lg:text-6xl font-bold tracking-tight mb-6">
            Deploy with <span className="text-primary">Speed</span>, <span className="text-accent">Trust</span>, and{" "}
            <span className="text-primary">Reliability</span>
          </h1>

          <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            V-GEN is the professional deployment platform that empowers developers to ship faster, scale effortlessly,
            and maintain enterprise-grade reliability.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button size="lg" className="text-lg px-8" asChild>
              <Link href="/auth/signup">
                Start Deploying Free
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 bg-transparent" asChild>
              <Link href="#demo">Watch Demo</Link>
            </Button>
          </div>

          {/* Hero Image Placeholder */}
          <div className="relative mx-auto max-w-5xl">
            <div className="aspect-video rounded-xl border bg-muted/50 flex items-center justify-center overflow-hidden">
              <img
                src="/placeholder.svg?height=600&width=1000&text=V-GEN Dashboard Preview"
                alt="V-GEN Dashboard Preview"
                className="rounded-lg shadow-2xl w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="container mx-auto px-4 py-16 sm:py-24">
        <div className="text-center mb-16">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">
            Everything you need to deploy with confidence
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto">
            Built for modern development teams who demand speed, reliability, and enterprise-grade features.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Zap className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-heading">Lightning Fast</CardTitle>
              <CardDescription>Deploy in seconds with our optimized build pipeline and global CDN</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• Sub-second cold starts</li>
                <li>• Global edge deployment</li>
                <li>• Automatic optimization</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4">
                <Shield className="h-6 w-6 text-accent" />
              </div>
              <CardTitle className="font-heading">Enterprise Security</CardTitle>
              <CardDescription>Bank-grade security with SOC 2 compliance and advanced monitoring</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• SOC 2 Type II certified</li>
                <li>• End-to-end encryption</li>
                <li>• Advanced DDoS protection</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="text-center">
            <CardHeader>
              <div className="mx-auto h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4">
                <Globe className="h-6 w-6 text-primary" />
              </div>
              <CardTitle className="font-heading">Global Scale</CardTitle>
              <CardDescription>Serve millions of users with our worldwide infrastructure</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="text-sm text-muted-foreground space-y-2">
                <li>• 50+ global regions</li>
                <li>• Auto-scaling infrastructure</li>
                <li>• 99.99% uptime SLA</li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-muted/50 py-16 sm:py-24">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-2">10M+</div>
              <div className="text-sm sm:text-base text-muted-foreground">Deployments</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-accent mb-2">99.99%</div>
              <div className="text-sm sm:text-base text-muted-foreground">Uptime</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-sm sm:text-base text-muted-foreground">Global Regions</div>
            </div>
            <div>
              <div className="font-heading text-3xl sm:text-4xl font-bold text-accent mb-2">24/7</div>
              <div className="text-sm sm:text-base text-muted-foreground">Support</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16 sm:py-24 text-center">
        <div className="mx-auto max-w-2xl">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold mb-4">Ready to deploy your next project?</h2>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8">
            Join thousands of developers who trust V-GEN for their deployment needs.
          </p>
          <Button size="lg" className="text-lg px-8" asChild>
            <Link href="/auth/signup">
              Start Building Today
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t bg-muted/50">
        <div className="container mx-auto px-4 py-12">
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground font-bold">
                  V
                </div>
                <span className="font-heading text-xl font-bold">V-GEN</span>
              </div>
              <p className="text-sm text-muted-foreground mb-4">
                The professional deployment platform for modern developers.
              </p>
              <div className="flex space-x-4">
                <Link href="#" className="text-muted-foreground hover:text-primary">
                  <Github className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                  <Twitter className="h-5 w-5" />
                </Link>
                <Link href="#" className="text-muted-foreground hover:text-primary">
                  <Linkedin className="h-5 w-5" />
                </Link>
              </div>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Pricing
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Enterprise
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Changelog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    API Reference
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Guides
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Blog
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-heading font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-primary">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Careers
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-primary">
                    Privacy
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t mt-12 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 V-GEN. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
