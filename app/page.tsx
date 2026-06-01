"use client";

import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { AuthModal } from "./components/AuthModal";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { RocketIcon, CalendarIcon, LockIcon, UsersIcon } from "lucide-react";

export default function Home() {
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Navbar onLoginClick={() => setIsAuthModalOpen(true)} />
      
      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Hero Section */}
        <section className="text-center py-20">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600">
            Simplify Your Scheduling
          </h1>
          <p className="mt-6 text-xl text-gray-600 max-w-3xl mx-auto">
            The easiest way to manage appointments and meetings. 
            Beautiful scheduling that works for you and your clients.
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <Button 
              size="lg" 
              className="px-8 py-6 text-lg"
              onClick={() => setIsAuthModalOpen(true)}
            >
              Get Started Free
            </Button>
            <Button size="lg" variant="outline" className="px-8 py-6 text-lg">
              See How It Works
            </Button>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-16">
          <h2 className="text-3xl font-bold text-center mb-12">Why Choose Us</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="bg-blue-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <CalendarIcon className="text-blue-600 w-6 h-6" />
                </div>
                <CardTitle>Smart Scheduling</CardTitle>
                <CardDescription>
                  Automatically find the perfect time for everyone
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="bg-purple-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <LockIcon className="text-purple-600 w-6 h-6" />
                </div>
                <CardTitle>Secure & Private</CardTitle>
                <CardDescription>
                  Enterprise-grade security for your data
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="bg-green-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <UsersIcon className="text-green-600 w-6 h-6" />
                </div>
                <CardTitle>Team Scheduling</CardTitle>
                <CardDescription>
                  Coordinate with your entire team effortlessly
                </CardDescription>
              </CardHeader>
            </Card>

            <Card className="hover:shadow-lg transition-all">
              <CardHeader>
                <div className="bg-orange-100 p-3 rounded-full w-12 h-12 flex items-center justify-center mb-4">
                  <RocketIcon className="text-orange-600 w-6 h-6" />
                </div>
                <CardTitle>Powerful Integrations</CardTitle>
                <CardDescription>
                  Works with your favorite tools
                </CardDescription>
              </CardHeader>
            </Card>
          </div>
        </section>

        {/* Testimonials */}
        <section className="py-16 bg-gray-50 rounded-3xl px-8">
          <h2 className="text-3xl font-bold text-center mb-12">What Our Users Say</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                quote: "This has completely transformed how I manage client meetings.",
                author: "Sarah Johnson",
                role: "Freelance Designer"
              },
              {
                quote: "Saved me 10+ hours per week on scheduling alone.",
                author: "Michael Chen",
                role: "Startup Founder"
              },
              {
                quote: "My clients love how easy it is to book time with me.",
                author: "David Wilson",
                role: "Consultant"
              }
            ].map((testimonial, index) => (
              <Card key={index} className="p-6">
                <CardContent className="p-0">
                  <p className="text-gray-600 italic mb-4">"{testimonial.quote}"</p>
                  <div>
                    <p className="font-medium">{testimonial.author}</p>
                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 text-center">
          <h2 className="text-3xl font-bold mb-6">Ready to Get Started?</h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-8">
            Join thousands of professionals who save time with our scheduling platform.
          </p>
          <Button 
            size="lg" 
            className="px-10 py-6 text-lg"
            onClick={() => setIsAuthModalOpen(true)}
          >
            Sign Up Free
          </Button>
        </section>
      </main>

      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="mb-6 md:mb-0">
              <h3 className="text-xl font-bold">SchedulerPro</h3>
              <p className="text-gray-400 mt-2">Making scheduling simple</p>
            </div>
            <div className="flex gap-6">
              <a href="#" className="text-gray-400 hover:text-white transition">Terms</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Privacy</a>
              <a href="#" className="text-gray-400 hover:text-white transition">Contact</a>
            </div>
          </div>
          <div className="mt-8 pt-8 border-t border-gray-800 text-center text-gray-400 text-sm">
            © {new Date().getFullYear()} SchedulerPro. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Auth Modal */}
      <AuthModal 
        isOpen={isAuthModalOpen} 
        onClose={() => setIsAuthModalOpen(false)} 
      />
    </div>
  );
}