import { Users, Target, Award, TrendingUp } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import Link from "next/link"
import Image from "next/image"

export default function AboutPage() {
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
            <Link href="/about" className="text-orange-500">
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
          <h1 className="text-5xl font-bold mb-6">About Expand Grid</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            We're a passionate team of digital marketing experts dedicated to helping businesses grow and thrive online.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold text-slate-900 mb-6">Our Story</h2>
              <p className="text-lg text-gray-600 mb-6">
                Founded with a mission to bridge the gap between businesses and their ideal customers, Expand Grid has
                been at the forefront of digital marketing innovation for over 9 years.
              </p>
              <p className="text-lg text-gray-600 mb-6">
                What started as a small team with big dreams has grown into a full-service marketing agency that
                specializes in Pinterest marketing, social media management, creative design, and virtual assistant
                services.
              </p>
              <p className="text-lg text-gray-600">
                We believe that every business deserves to reach its full potential, and we're here to make that happen
                through strategic, data-driven marketing solutions.
              </p>
            </div>
            <div className="relative">
              <Image
                src="/placeholder.svg?height=500&width=600"
                alt="Our team at work"
                width={600}
                height={500}
                className="rounded-lg shadow-xl"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These core principles guide everything we do and shape how we work with our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Target className="h-8 w-8 text-orange-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Results-Driven</h3>
                <p className="text-gray-600">
                  Every strategy we implement is designed to deliver measurable results that impact your bottom line.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="h-8 w-8 text-blue-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Client-Focused</h3>
                <p className="text-gray-600">
                  Your success is our success. We work as an extension of your team to achieve your goals.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="h-8 w-8 text-green-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Innovation</h3>
                <p className="text-gray-600">
                  We stay ahead of industry trends and continuously evolve our strategies for maximum impact.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="h-8 w-8 text-purple-500" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-4">Excellence</h3>
                <p className="text-gray-600">
                  We maintain the highest standards in everything we do, from strategy to execution.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-slate-900 mb-4">Meet Our Team</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Our diverse team of experts brings together years of experience in digital marketing, design, and business
              growth.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto mb-6"
                />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Sarah Johnson</h3>
                <p className="text-orange-500 font-medium mb-4">Founder & CEO</p>
                <p className="text-gray-600">
                  Pinterest marketing expert with 9+ years of experience helping brands grow their online presence.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto mb-6"
                />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Mike Chen</h3>
                <p className="text-orange-500 font-medium mb-4">Creative Director</p>
                <p className="text-gray-600">
                  Award-winning designer specializing in brand identity and digital marketing materials.
                </p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardContent className="p-8">
                <Image
                  src="/placeholder.svg?height=200&width=200"
                  alt="Team member"
                  width={200}
                  height={200}
                  className="rounded-full mx-auto mb-6"
                />
                <h3 className="text-xl font-bold text-slate-900 mb-2">Emily Rodriguez</h3>
                <p className="text-orange-500 font-medium mb-4">Social Media Manager</p>
                <p className="text-gray-600">
                  Social media strategist with expertise in community building and content creation.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-slate-900 text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold mb-4">Our Impact</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Numbers that showcase our commitment to delivering exceptional results for our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">9+</div>
              <div className="text-gray-300 font-medium">Years of Experience</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">500+</div>
              <div className="text-gray-300 font-medium">Projects Completed</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">100+</div>
              <div className="text-gray-300 font-medium">Happy Clients</div>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-orange-500 mb-2">15+</div>
              <div className="text-gray-300 font-medium">Industries Served</div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-orange-500 text-white">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-6">Ready to Work Together?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Let's discuss how our team can help you achieve your business goals and expand your reach.
          </p>
          <Link href="/contact">
            <Button size="lg" className="bg-white text-orange-500 hover:bg-gray-100 px-8 py-4 text-lg">
              Get in Touch
            </Button>
          </Link>
        </div>
      </section>
    </div>
  )
}
