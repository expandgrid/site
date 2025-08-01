import { ArrowRight, CheckCircle, Users, Palette, HeadphonesIcon } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function ServicesPage() {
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
            <Link href="/services" className="text-orange-500">
              Services
            </Link>
            <Link href="/about" className="hover:text-orange-500 transition-colors">
              About
            </Link>
            <Link href="/portfolio" className="hover:text-orange-500 transition-colors">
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
          <h1 className="text-5xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Comprehensive digital marketing solutions designed to grow your business and connect you with your ideal
            audience.
          </p>
        </div>
      </section>

      {/* Services Detail */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="space-y-20">
            {/* Pinterest Marketing */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mb-6">
                  <div className="w-8 h-8 bg-red-500 rounded"></div>
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Pinterest Marketing</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Transform Pinterest into your most powerful traffic and sales driver. Our strategic approach combines
                  beautiful pin design with data-driven optimization to maximize your reach and conversions.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Pin Design & Optimization</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Board Strategy & Management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Pinterest SEO</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Analytics & Reporting</span>
                  </div>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="bg-red-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Pinterest Results</h3>
                <div className="space-y-4">
                  <div className="flex justify-between">
                    <span>Average Traffic Increase</span>
                    <span className="font-bold text-red-500">300%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Monthly Impressions</span>
                    <span className="font-bold text-red-500">2M+</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Conversion Rate Improvement</span>
                    <span className="font-bold text-red-500">150%</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Social Media Management */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-blue-50 p-8 rounded-lg order-2 lg:order-1">
                <h3 className="text-xl font-bold mb-4">Social Media Platforms</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-500">Instagram</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-500">Facebook</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-500">Twitter</div>
                  </div>
                  <div className="text-center p-4 bg-white rounded-lg">
                    <div className="text-2xl font-bold text-blue-500">LinkedIn</div>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-6">
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Social Media Management</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Build meaningful connections with your audience across all social platforms. We create engaging
                  content, manage your community, and run targeted campaigns that drive real business results.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Content Strategy & Creation</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Community Management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Paid Social Advertising</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Influencer Partnerships</span>
                  </div>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>

            {/* Creative Design */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-6">
                  <Palette className="h-8 w-8 text-purple-500" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Creative Design</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Stand out from the competition with stunning visual content that captures attention and drives
                  engagement. Our design team creates cohesive brand experiences across all touchpoints.
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Brand Identity Design</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Social Media Graphics</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Marketing Materials</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Web Design</span>
                  </div>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
              <div className="bg-purple-50 p-8 rounded-lg">
                <h3 className="text-xl font-bold mb-4">Design Services</h3>
                <div className="space-y-4">
                  <div className="p-4 bg-white rounded-lg">
                    <div className="font-semibold">Logo & Brand Identity</div>
                    <div className="text-sm text-gray-600">Complete brand packages</div>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <div className="font-semibold">Marketing Collateral</div>
                    <div className="text-sm text-gray-600">Brochures, flyers, presentations</div>
                  </div>
                  <div className="p-4 bg-white rounded-lg">
                    <div className="font-semibold">Digital Assets</div>
                    <div className="text-sm text-gray-600">Social graphics, web banners</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Virtual Assistant */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div className="bg-green-50 p-8 rounded-lg order-2 lg:order-1">
                <h3 className="text-xl font-bold mb-4">VA Services</h3>
                <div className="space-y-3">
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Email Management</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Calendar Scheduling</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Customer Support</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Data Entry & Research</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                    <span>Project Management</span>
                  </div>
                </div>
              </div>
              <div className="order-1 lg:order-2">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-6">
                  <HeadphonesIcon className="h-8 w-8 text-green-500" />
                </div>
                <h2 className="text-3xl font-bold text-slate-900 mb-6">Virtual Assistant Services</h2>
                <p className="text-lg text-gray-600 mb-6">
                  Focus on what you do best while we handle the rest. Our skilled virtual assistants provide reliable
                  support for administrative tasks, customer service, and business operations.
                </p>
                <div className="mb-8">
                  <div className="bg-green-100 p-4 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">40+ Hours</div>
                    <div className="text-sm text-gray-600">Average time saved per week</div>
                  </div>
                </div>
                <Button className="bg-orange-500 hover:bg-orange-600">
                  Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss which services are right for your business and create a custom strategy for growth.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 text-lg">
              Get Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
