import Link from 'next/link';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  CheckCircle,
  Clock,
  Users,
  Star,
  Linkedin,
  Calendar,
  TrendingUp,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import React from "react";

export default function LinkedInOptimizationPage() {
  return (
    <div className="min-h-screen">
      <Navbar />
      
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-left md:max-w-2xl space-y-6">
              <Badge className="bg-blue-600/20 text-blue-300 border-blue-500/30">
                15-Minute Expert Consultation
              </Badge>
              
              <h1 className="text-4xl lg:text-6xl font-bold leading-tight text-white">
                Transform Your{" "}
                <span className="text-blue-400">LinkedIn Profile</span>{" "}
                Into a Job Magnet
              </h1>
              
              <p className="text-sm sm:text-base md:text-xl text-gray-300 leading-relaxed">
                Get personalized LinkedIn optimization advice from industry experts. 
                Boost your visibility, attract recruiters, and land your dream job 
                with our focused 15-minute Google Meet consultation.
              </p>
              <div className="h-3 sm:h-6" />

              <div className="flex flex-col sm:flex-row sm:gap-4 mt-6 mb-6 sm:mt-8 sm:mb-8">
                <div className="mb-4 sm:mb-0">
                    <Link href="/payment?amount=29&description=LinkedIn%20Profile%20Optimisation" className="inline-flex items-center justify-center px-4 py-2 bg-blue-400 hover:bg-yellow-500 text-white shadow-lg transition-colors duration-300 w-full text-lg rounded-md">
                      <Calendar className="mr-2 h-5 w-5" />
                      Book Your Session - $29
                    </Link>
                  </div>
              </div>

              <div className="h-4 sm:h-6" />

              <div className="flex items-center space-x-8 text-sm text-gray-400 mt-8">
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4" />
                  <span>15 minutes</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4" />
                  <span>1,200+ helped</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  <span>4.9/5 rating</span>
                </div>
              </div>
            </div>

            <div className="w-full md:w-1/3 flex justify-center">
              <img 
                src="/linkedin.webp" 
                alt="LinkedIn Profile Optimization Consultation" 
                className="rounded-lg shadow-2xl object-cover w-3/4 md:w-full lg:w-5/4 xl:w-6/4 max-w-lg h-auto opacity-80"
              />
            </div>
          </div>
        </div>
      </section>

      <div style={{ height: '4rem' }} />

      {/* What's Included Section */}
      <section className="bg-black text-white container mx-auto px-4 py-12">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            What's Included in Your 15-Minute Session
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
            Every minute counts. Here's exactly what we'll cover to maximize your LinkedIn impact.
          </p>
          <div className="h-2 sm:h-2" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
          {[
            {
              icon: <CheckCircle className="h-6 w-6 text-blue-400" />,
              title: "Profile Audit",
              description: "Complete review of your current LinkedIn profile with immediate improvement suggestions."
            },
            {
              icon: <TrendingUp className="h-6 w-6 text-blue-400" />,
              title: "Headline Optimization",
              description: "Craft a compelling headline that attracts recruiters and showcases your value proposition."
            },
            {
              icon: <Users className="h-6 w-6 text-blue-400" />,
              title: "About Section Strategy",
              description: "Write an engaging about section that tells your professional story effectively."
            },
            {
              icon: <Star className="h-6 w-6 text-blue-400" />,
              title: "Keyword Optimization",
              description: "Strategic keyword placement to improve your profile's discoverability in searches."
            },
            {
              icon: <Linkedin className="h-6 w-6 text-blue-400" />,
              title: "Content Strategy",
              description: "Personalized content plan to build your professional brand and engage your network."
            },
            {
              icon: <Clock className="h-6 w-6 text-blue-400" />,
              title: "Action Plan",
              description: "Step-by-step checklist to implement all changes and track your progress."
            }
          ].map((feature, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-700 hover:shadow-lg transition-all duration-300">
              <CardHeader>
                <div className="flex items-center space-x-3">
                  {feature.icon}
                  <CardTitle className="text-lg text-blue-400">{feature.title}</CardTitle>
                </div>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-400">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div style={{ height: '6rem' }} />

      {/* Results Section */}
      <section className="bg-black text-white container mx-auto px-4 py-24">
        <div className="text-center space-y-6 mb-12">
          <h2 className="text-3xl lg:text-4xl font-bold">
            Real Results from Real Job Seekers
          </h2>
          <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
            See how our 15-minute consultations have transformed careers.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6 mt-6">
          {[
            {
              metric: "3x",
              label: "More Profile Views",
              description: "Average increase in LinkedIn profile visibility"
            },
            {
              metric: "85%",
              label: "More Recruiter Messages",
              description: "Clients report significant increase in inbound opportunities"
            },
            {
              metric: "2.5x",
              label: "Faster Job Placement",
              description: "Reduced time to land interviews and job offers"
            }
          ].map((stat, index) => (
            <Card key={index} className="text-center bg-gray-900/50 border-gray-700">
              <CardContent className="py-4">
                <div className="text-4xl lg:text-5xl font-bold text-blue-400 mb-1">
                  {stat.metric}
                </div>
                <div className="text-lg font-semibold mb-1 text-white">
                  {stat.label}
                </div>
                <p className="text-gray-400 text-sm">
                  {stat.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <div style={{ height: '4rem' }} />

      {/* Testimonials */}
      <section className="bg-black text-white py-16">
        <div className="container mx-auto px-4">
          <div className="text-center space-y-6 mb-12">
            <h2 className="text-3xl lg:text-4xl font-bold">What Our Clients Say</h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mt-8">
            {[
            {
              name: "Sarah Johnson",
              role: "Marketing Manager",
              content:
                "In just 15 minutes, I got more actionable advice than months of trying to figure it out myself. Landed 3 interviews within 2 weeks!",
              rating: 5,
            },
            {
              name: "Michael Chen",
              role: "Software Developer",
              content:
                "The keyword optimization alone made my profile show up in so many more searches. Best $29 I've ever spent on my career.",
              rating: 5,
            },
            {
              name: "Emily Rodriguez",
              role: "Project Coordinator",
              content:
                "Professional, efficient, and results-driven. My LinkedIn engagement increased by 400% after implementing their suggestions.",
              rating: 5,
            },
          ].map((testimonial, index) => (
            <Card key={index} className="bg-gray-900/50 border-gray-700">
              <CardContent className="pt-6">
                <div className="flex mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-gray-400 mb-4 italic">"{testimonial.content}"</p>
                <div className="font-semibold text-white">{testimonial.name}</div>
                <div className="text-sm text-gray-500">{testimonial.role}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        </div>
      </section>

      <div style={{ height: '2rem' }} />

      {/* CTA Section */}
      <section className="bg-black container mx-auto px-4 py-24">
        <Card className="bg-gray-900/50 border-blue-400/30 shadow-xl">
          <CardContent className="text-center py-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4 text-white">
              Ready to Transform Your LinkedIn Profile?
            </h2>
            <p className="text-xl text-gray-400 text-center max-w-none md:max-w-full">
              Join 1,200+ professionals who've accelerated their job search with our expert guidance. 
              Book your 15-minute consultation today.
            </p>
            
              <div className="space-y-2">
              <div className="h-2 sm:h-4" />
              <Link href="/payment?amount=29&description=LinkedIn%20Profile%20Optimisation" className="inline-flex items-center justify-center bg-blue-500 hover:bg-blue-600 text-white shadow-lg text-lg px-8 py-2 rounded-md mx-auto w-full max-w-lg sm:w-auto">
                <Calendar className="mr-2 h-5 w-5" />
                Book Your 15-Minute Session - $29
              </Link>
              <div className="h-2 sm:h-4" />
              <div className="flex items-center justify-center space-x-4 text-sm text-gray-500">
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>Instant Google Meet link</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>Same-day availability</span>
                </span>
                <span className="flex items-center space-x-1">
                  <CheckCircle className="h-4 w-4 text-blue-400" />
                  <span>100% satisfaction guarantee</span>
                </span>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>
      
      <Footer />
    </div>
  );
}
