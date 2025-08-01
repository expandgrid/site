import { ExternalLink, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

export default function PortfolioPage() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-slate-900 text-white">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Link href="/" className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-orange-500 rounded flex items-center justify-center">
              <span className="text-white font-bold text-lg">X</span>
            </div>
            <span className="text-xl font-bold">Expand Grid</span>
          </Link>
          <nav className="hidden md:flex space-x-8">
            <Link href="/services" className="hover:text-orange-500 transition-colors">
              Services
            </Link>
            <Link href="/about" className="hover:text-orange-500 transition-colors">
              About
            </Link>
            <Link href="/portfolio" className="text-orange-500">
              Portfolio
            </Link>
            <Link href="/contact" className="hover:text-orange-500 transition-colors">
              Contact
            </Link>
          </nav>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white">Get Started</Button>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-slate-900 to-slate-800 text-white py-20">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl font-bold mb-6">Our Portfolio</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Explore our successful projects and see how we've helped businesses grow their online presence and achieve
            their goals.
          </p>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Project 1 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="E-commerce Pinterest Campaign"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Pinterest Marketing</Badge>
                  <Badge variant="secondary">E-commerce</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Fashion Brand Pinterest Campaign</h3>
                <p className="text-gray-600 mb-4">
                  Increased Pinterest traffic by 400% and generated $50K in additional revenue within 3 months.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">400%</div>
                    <div className="text-gray-600">Traffic Increase</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">$50K</div>
                    <div className="text-gray-600">Revenue Generated</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 2 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Restaurant Social Media"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Social Media</Badge>
                  <Badge variant="secondary">Restaurant</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Restaurant Chain Social Media</h3>
                <p className="text-gray-600 mb-4">
                  Built a strong social media presence resulting in 250% increase in online orders and engagement.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">250%</div>
                    <div className="text-gray-600">Order Increase</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">50K</div>
                    <div className="text-gray-600">New Followers</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 3 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Tech Startup Branding"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Design</Badge>
                  <Badge variant="secondary">Branding</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Tech Startup Complete Rebrand</h3>
                <p className="text-gray-600 mb-4">
                  Complete brand identity redesign that helped secure $2M in Series A funding.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">$2M</div>
                    <div className="text-gray-600">Funding Secured</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">300%</div>
                    <div className="text-gray-600">Brand Recognition</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 4 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Healthcare VA Services"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Virtual Assistant</Badge>
                  <Badge variant="secondary">Healthcare</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Healthcare Practice Support</h3>
                <p className="text-gray-600 mb-4">
                  Streamlined operations and patient communication, saving 40+ hours per week.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">40+</div>
                    <div className="text-gray-600">Hours Saved/Week</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">95%</div>
                    <div className="text-gray-600">Patient Satisfaction</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 5 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Beauty Brand Campaign"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Pinterest Marketing</Badge>
                  <Badge variant="secondary">Beauty</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Beauty Brand Launch Campaign</h3>
                <p className="text-gray-600 mb-4">
                  Successful product launch campaign reaching 2M+ impressions and 15K new customers.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">2M+</div>
                    <div className="text-gray-600">Impressions</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">15K</div>
                    <div className="text-gray-600">New Customers</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Project 6 */}
            <Card className="group hover:shadow-xl transition-all duration-300">
              <div className="relative overflow-hidden">
                <Image
                  src="/placeholder.svg?height=300&width=400"
                  alt="Real Estate Social Media"
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-black bg-opacity-50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <Button
                    variant="outline"
                    className="text-white border-white hover:bg-white hover:text-black bg-transparent"
                  >
                    View Case Study <ExternalLink className="ml-2 h-4 w-4" />
                  </Button>
                </div>
              </div>
              <CardContent className="p-6">
                <div className="flex flex-wrap gap-2 mb-4">
                  <Badge variant="secondary">Social Media</Badge>
                  <Badge variant="secondary">Real Estate</Badge>
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">Real Estate Agency Growth</h3>
                <p className="text-gray-600 mb-4">
                  Comprehensive social media strategy that generated 100+ qualified leads per month.
                </p>
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="font-semibold text-orange-500">100+</div>
                    <div className="text-gray-600">Leads/Month</div>
                  </div>
                  <div>
                    <div className="font-semibold text-orange-500">$5M</div>
                    <div className="text-gray-600">Sales Generated</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Don't just take our word for it - hear from the businesses we've helped grow.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card>
              <CardContent className="p-8">
                <div className="text-yellow-500 mb-4">★★★★★</div>
                <p className="text-gray-600 mb-6">
                  "Expand Grid transformed our Pinterest presence completely. Our traffic increased by 400% and we're
                  seeing consistent sales from Pinterest every month."
                </p>
                <div className="flex items-center space-x-4">
                  <Image
                    src="/placeholder.svg?height=50&width=50"
                    alt="Client"
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">Jessica Martinez</div>
                    <div className="text-sm text-gray-600">Founder, Bella Fashion</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="text-yellow-500 mb-4">★★★★★</div>
                <p className="text-gray-600 mb-6">
                  "The team's social media expertise helped us build a strong online community. Our engagement rates
                  have never been higher and we're seeing real business results."
                </p>
                <div className="flex items-center space-x-4">
                  <Image
                    src="/placeholder.svg?height=50&width=50"
                    alt="Client"
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">David Chen</div>
                    <div className="text-sm text-gray-600">Owner, Urban Eats</div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="p-8">
                <div className="text-yellow-500 mb-4">★★★★★</div>
                <p className="text-gray-600 mb-6">
                  "Their virtual assistant services have been a game-changer for our practice. We save 40+ hours per
                  week and can focus on what we do best - caring for patients."
                </p>
                <div className="flex items-center space-x-4">
                  <Image
                    src="/placeholder.svg?height=50&width=50"
                    alt="Client"
                    width={50}
                    height={50}
                    className="rounded-full"
                  />
                  <div>
                    <div className="font-semibold">Dr. Sarah Wilson</div>
                    <div className="text-sm text-gray-600">Healthcare Practice</div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Be Our Next Success Story?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how we can help you achieve similar results and grow your business.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 text-lg">
              Start Your Project <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
