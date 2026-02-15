import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { CheckCircle2, Users, Award, Zap, Target, ArrowRight } from 'lucide-react';
import { team } from '../mock';

export const About = () => {
  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const values = [
    {
      icon: Target,
      title: "Results-Driven",
      description: "We focus on delivering measurable outcomes that drive real business growth."
    },
    {
      icon: Users,
      title: "Client-Centric",
      description: "Your success is our priority. We work as an extension of your team."
    },
    {
      icon: Zap,
      title: "Innovation First",
      description: "We leverage cutting-edge technologies and strategies to keep you ahead."
    },
    {
      icon: Award,
      title: "Excellence",
      description: "We maintain the highest standards in everything we deliver."
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <Badge className="mb-4 bg-blue-600 text-white px-4 py-1.5 text-sm">About Us</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
            Your Partner in Digital Success
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            We're a team of passionate IT experts dedicated to transforming businesses through innovative marketing, stunning design, and powerful technology.
          </p>
        </div>

        {/* Story Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div className="space-y-6">
            <h3 className="text-3xl font-bold text-gray-900" style={{ fontFamily: 'Crimson Text, serif' }}>
              15+ Years of Digital Excellence
            </h3>
            <p className="text-gray-700 leading-relaxed text-lg">
              Founded in 2009, IT Services Wala has grown from a small IT services startup to a full-service digital agency serving clients worldwide. Our journey has been driven by one simple mission: help businesses succeed in the digital age.
            </p>
            <p className="text-gray-700 leading-relaxed text-lg">
              Today, we combine strategic marketing expertise with cutting-edge development capabilities to deliver comprehensive digital solutions that drive real results.
            </p>
            <div className="flex flex-wrap gap-3 pt-4">
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border-2 border-blue-200">
                <CheckCircle2 size={18} className="text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Award-Winning Team</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border-2 border-blue-200">
                <CheckCircle2 size={18} className="text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Certified Experts</span>
              </div>
              <div className="flex items-center space-x-2 bg-white px-4 py-2 rounded-lg border-2 border-blue-200">
                <CheckCircle2 size={18} className="text-blue-600" />
                <span className="text-sm font-medium text-gray-700">Global Reach</span>
              </div>
            </div>
          </div>
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1600880292203-757bb62b4baf?w=800&q=80"
              alt="Team working"
              className="rounded-2xl shadow-xl w-full"
            />
          </div>
        </div>

        {/* Values Grid */}
        <div className="mb-16">
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8" style={{ fontFamily: 'Crimson Text, serif' }}>
            Our Core Values
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => {
              const IconComponent = value.icon;
              return (
                <Card 
                  key={index}
                  className="border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-lg bg-white"
                >
                  <CardContent className="p-6 text-center space-y-4">
                    <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center mx-auto">
                      <IconComponent className="text-white" size={28} />
                    </div>
                    <h4 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Crimson Text, serif' }}>
                      {value.title}
                    </h4>
                    <p className="text-gray-700 text-sm leading-relaxed">
                      {value.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Team Section */}
        <div>
          <h3 className="text-3xl font-bold text-gray-900 text-center mb-8" style={{ fontFamily: 'Crimson Text, serif' }}>
            Meet Our Leadership Team
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member) => (
              <Card 
                key={member.id}
                className="group border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-xl overflow-hidden bg-white"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-all duration-300"></div>
                </div>
                <CardContent className="p-6 text-center space-y-2 bg-white">
                  <h4 className="text-xl font-bold text-gray-900" style={{ fontFamily: 'Crimson Text, serif' }}>
                    {member.name}
                  </h4>
                  <p className="text-sm font-semibold text-gray-600">{member.role}</p>
                  <p className="text-sm text-gray-600 leading-relaxed">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 lg:p-12 border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Crimson Text, serif' }}>
            Ready to Work Together?
          </h3>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            Let's discuss how we can help transform your digital presence and drive measurable results for your business.
          </p>
          <Button
            onClick={scrollToContact}
            className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200 hover:transform hover:-translate-y-0.5"
          >
            Start Your Project
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};
