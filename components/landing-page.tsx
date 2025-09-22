'use client';

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, Users, BookOpen, Trophy, ChevronRight, Mail, Phone, MapPin } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { poultryBreeds } from "@/lib/data/poultry-breeds";

export function LandingPage() {
  const featuredBreeds = poultryBreeds.slice(0, 4);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-50 to-white">
      {/* Header/Navigation */}
      <header className="border-b bg-white/95 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <nav className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-12 h-12 bg-green-600 rounded-lg flex items-center justify-center">
                <Trophy className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-gray-900">Poultry Club South Africa</h1>
                <p className="text-sm text-gray-600">Excellence in Poultry Breeding</p>
              </div>
            </div>
            <div className="hidden md:flex space-x-6">
              <Link href="#about" className="text-gray-700 hover:text-green-600 transition-colors">About</Link>
              <Link href="#breeds" className="text-gray-700 hover:text-green-600 transition-colors">Breeds</Link>
              <Link href="#events" className="text-gray-700 hover:text-green-600 transition-colors">Events</Link>
              <Link href="#membership" className="text-gray-700 hover:text-green-600 transition-colors">Membership</Link>
              <Link href="#contact" className="text-gray-700 hover:text-green-600 transition-colors">Contact</Link>
            </div>
            <Button className="bg-green-600 hover:bg-green-700">
              Join Now
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-green-600/20 to-blue-600/20"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <Badge className="bg-green-100 text-green-800 hover:bg-green-200">
                Established 1890
              </Badge>
              <h1 className="text-4xl lg:text-6xl font-bold text-gray-900 leading-tight">
                Advancing Poultry Excellence in
                <span className="text-green-600"> South Africa</span>
              </h1>
              <p className="text-xl text-gray-600 leading-relaxed">
                Join our community of passionate poultry breeders, farmers, and enthusiasts.
                We're offering you an opportunity to participate in a relaxing sport with family and friends.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-green-600 hover:bg-green-700">
                  Become a Member
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
                <Button size="lg" variant="outline">
                  View Breeds
                </Button>
              </div>
            </div>
            <div className="relative">
              <div className="aspect-square rounded-2xl overflow-hidden shadow-2xl">
                <Image
                  src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?w=600&h=600&fit=crop"
                  alt="Beautiful chickens in farmyard"
                  width={600}
                  height={600}
                  className="object-cover w-full h-full"
                />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-white rounded-lg p-4 shadow-lg">
                <div className="flex items-center space-x-3">
                  <Users className="w-8 h-8 text-green-600" />
                  <div>
                    <p className="font-semibold">500+ Members</p>
                    <p className="text-sm text-gray-600">Active Community</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              About Poultry Club South Africa
            </h2>
            <p className="text-lg text-gray-600 leading-relaxed">
              For over a century, we've been the premier organization for poultry enthusiasts in South Africa.
              Our mission is to promote excellence in poultry breeding, provide education, and foster a
              supportive community for all levels of poultry keepers.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardHeader>
                <BookOpen className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Education & Standards</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Comprehensive breed standards, judging guidelines, and educational resources
                  for both beginners and experienced breeders.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Trophy className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Shows & Competitions</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  Regular poultry shows, exhibitions, and competitions to showcase
                  breeding achievements and promote excellence.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Users className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Community Support</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base">
                  A welcoming community of poultry enthusiasts sharing knowledge,
                  experiences, and supporting each other's breeding goals.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Breeds Section */}
      <section id="breeds" className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Featured Breeds
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Explore our extensive collection of breed standards and information for
              chickens, ducks, geese, turkeys, and more.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredBreeds.map((breed) => (
              <Card key={breed.id} className="group hover:shadow-lg transition-all duration-300">
                <div className="aspect-square overflow-hidden rounded-t-lg">
                  <Image
                    src={breed.imageUrl || '/placeholder-bird.jpg'}
                    alt={breed.name}
                    width={300}
                    height={300}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <CardHeader className="pb-2">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{breed.name}</CardTitle>
                    <Badge variant="secondary" className="capitalize">
                      {breed.category}
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 line-clamp-3 mb-4">
                    {breed.description}
                  </p>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-500">Male Weight:</span>
                      <span className="font-medium">{breed.weight.male}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-500">Female Weight:</span>
                      <span className="font-medium">{breed.weight.female}</span>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              View All Breeds
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section id="events" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Upcoming Events
            </h2>
            <p className="text-lg text-gray-600">
              Join us at our shows, meetings, and educational workshops
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-500">March 15, 2025</span>
                </div>
                <CardTitle>Annual Championship Show</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Our premier annual event featuring all breed categories and special awards.
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Johannesburg Agricultural Centre
                </div>
                <Button variant="outline" size="sm">
                  Register Now
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-500">April 8, 2025</span>
                </div>
                <CardTitle>Beginner's Workshop</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Learn the basics of poultry keeping, breeding, and show preparation.
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Cape Town Community Centre
                </div>
                <Button variant="outline" size="sm">
                  Learn More
                </Button>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center space-x-2 mb-2">
                  <Calendar className="w-5 h-5 text-green-600" />
                  <span className="text-sm text-gray-500">May 20, 2025</span>
                </div>
                <CardTitle>Regional Show - KZN</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-4">
                  Regional competition featuring local breeders and their finest birds.
                </p>
                <div className="flex items-center text-sm text-gray-500 mb-2">
                  <MapPin className="w-4 h-4 mr-2" />
                  Durban Exhibition Centre
                </div>
                <Button variant="outline" size="sm">
                  View Details
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Membership Section */}
      <section id="membership" className="py-20 bg-green-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Join Our Community
            </h2>
            <p className="text-lg text-gray-600">
              Choose the membership that's right for you and your family
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto">
            <Card>
              <CardHeader>
                <CardTitle>Individual</CardTitle>
                <CardDescription>Perfect for single enthusiasts</CardDescription>
                <div className="text-3xl font-bold text-green-600">R250</div>
                <div className="text-sm text-gray-500">per year</div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">✓ Show entry privileges</div>
                <div className="text-sm">✓ Monthly newsletter</div>
                <div className="text-sm">✓ Resource access</div>
                <div className="text-sm">✓ Community support</div>
              </CardContent>
            </Card>

            <Card className="border-green-200 bg-green-25">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle>Family</CardTitle>
                    <CardDescription>Great for family participation</CardDescription>
                  </div>
                  <Badge className="bg-green-100 text-green-800">Popular</Badge>
                </div>
                <div className="text-3xl font-bold text-green-600">R400</div>
                <div className="text-sm text-gray-500">per year</div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">✓ Up to 4 family members</div>
                <div className="text-sm">✓ All individual benefits</div>
                <div className="text-sm">✓ Family show categories</div>
                <div className="text-sm">✓ Educational workshops</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Junior</CardTitle>
                <CardDescription>For members under 18</CardDescription>
                <div className="text-3xl font-bold text-green-600">R100</div>
                <div className="text-sm text-gray-500">per year</div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">✓ Special junior categories</div>
                <div className="text-sm">✓ Educational programs</div>
                <div className="text-sm">✓ Mentorship opportunities</div>
                <div className="text-sm">✓ Youth competitions</div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Life Member</CardTitle>
                <CardDescription>One-time investment</CardDescription>
                <div className="text-3xl font-bold text-green-600">R2500</div>
                <div className="text-sm text-gray-500">lifetime</div>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="text-sm">✓ All family benefits</div>
                <div className="text-sm">✓ Lifetime access</div>
                <div className="text-sm">✓ Special recognition</div>
                <div className="text-sm">✓ Advisory privileges</div>
              </CardContent>
            </Card>
          </div>

          <div className="text-center mt-12">
            <Button size="lg" className="bg-green-600 hover:bg-green-700">
              Apply for Membership
            </Button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-gray-900 mb-6">
              Get In Touch
            </h2>
            <p className="text-lg text-gray-600">
              Have questions? We'd love to hear from you.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
            <Card className="text-center">
              <CardHeader>
                <Mail className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Email Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">info@poultryclubsa.co.za</p>
                <p className="text-gray-600">secretary@poultryclubsa.co.za</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <Phone className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Call Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">+27 11 123 4567</p>
                <p className="text-gray-600">Mon-Fri 9AM-5PM</p>
              </CardContent>
            </Card>

            <Card className="text-center">
              <CardHeader>
                <MapPin className="w-12 h-12 text-green-600 mx-auto mb-4" />
                <CardTitle>Visit Us</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 mb-2">123 Agricultural Road</p>
                <p className="text-gray-600">Johannesburg, South Africa</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Trophy className="w-8 h-8 text-green-400" />
                <span className="text-xl font-bold">PCSA</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Promoting excellence in poultry breeding and fostering community
                among South African poultry enthusiasts since 1890.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="#about" className="text-gray-400 hover:text-white">About Us</Link></li>
                <li><Link href="#breeds" className="text-gray-400 hover:text-white">Breed Standards</Link></li>
                <li><Link href="#events" className="text-gray-400 hover:text-white">Shows & Events</Link></li>
                <li><Link href="#membership" className="text-gray-400 hover:text-white">Membership</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Resources</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/handbook" className="text-gray-400 hover:text-white">Poultry Handbook</Link></li>
                <li><Link href="/standards" className="text-gray-400 hover:text-white">Show Standards</Link></li>
                <li><Link href="/judges" className="text-gray-400 hover:text-white">Judges Directory</Link></li>
                <li><Link href="/calendar" className="text-gray-400 hover:text-white">Event Calendar</Link></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Connect</h3>
              <ul className="space-y-2 text-sm">
                <li><Link href="/newsletter" className="text-gray-400 hover:text-white">Newsletter</Link></li>
                <li><Link href="/facebook" className="text-gray-400 hover:text-white">Facebook</Link></li>
                <li><Link href="/instagram" className="text-gray-400 hover:text-white">Instagram</Link></li>
                <li><Link href="/contact" className="text-gray-400 hover:text-white">Contact</Link></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center">
              <p className="text-gray-400 text-sm">
                © 2025 Poultry Club South Africa. All rights reserved.
              </p>
              <div className="flex space-x-6 mt-4 md:mt-0 text-sm">
                <Link href="/privacy" className="text-gray-400 hover:text-white">Privacy Policy</Link>
                <Link href="/terms" className="text-gray-400 hover:text-white">Terms of Service</Link>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
