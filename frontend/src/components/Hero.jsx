import React from 'react';
import { Button } from './ui/button';
import { ArrowRight, Sparkles } from 'lucide-react';
import { stats } from '../mock';

export const Hero = () => {
  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="home" className="relative pt-20 lg:pt-24 overflow-hidden bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Main Hero Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column - Text Content */}
          <div className="space-y-8">
            <div className="inline-flex items-center space-x-2 bg-blue-100 px-4 py-2 rounded-full">
              <Sparkles size={18} className="text-blue-600" />
              <span className="text-sm font-medium text-blue-900">Award-Winning IT Services Agency</span>
            </div>
            
            <h1 className="text-5xl lg:text-7xl font-bold text-gray-900 leading-tight" style={{ fontFamily: 'Crimson Text, serif' }}>
              Transform Your Digital Presence
            </h1>
            
            <p className="text-xl lg:text-2xl text-gray-700 leading-relaxed max-w-xl">
              We create powerful digital experiences through innovative marketing, stunning websites, and custom software solutions.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button
                onClick={() => scrollToSection('contact')}
                className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200 hover:transform hover:-translate-y-0.5 shadow-lg hover:shadow-xl"
              >
                Start Your Project
                <ArrowRight className="ml-2" size={20} />
              </Button>
              <Button
                onClick={() => scrollToSection('portfolio')}
                variant="outline"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200"
              >
                View Our Work
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6 pt-8">
              {stats.map((stat) => (
                <div key={stat.id} className="space-y-1">
                  <div className="text-3xl lg:text-4xl font-bold text-blue-600" style={{ fontFamily: 'Crimson Text, serif' }}>
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-700 font-medium">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column - Image/Visual */}
          <div className="relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&q=80"
                alt="Team collaboration"
                className="w-full h-auto object-cover"
              />
              {/* Overlay Card */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-xl p-6 shadow-lg border-2 border-blue-100">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-gray-600 font-medium">Client Satisfaction</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1" style={{ fontFamily: 'Crimson Text, serif' }}>98%</p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600 font-medium">Average ROI</p>
                    <p className="text-3xl font-bold text-blue-600 mt-1" style={{ fontFamily: 'Crimson Text, serif' }}>4.2x</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 bg-blue-200/40 rounded-full blur-2xl"></div>
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-blue-200/40 rounded-full blur-2xl"></div>
          </div>
        </div>
      </div>

      {/* Bottom Wave */}
      <div className="relative h-16">
        <svg
          className="absolute bottom-0 w-full h-16"
          viewBox="0 0 1440 48"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <path
            d="M0 48h1440V0c-157.5 48-315 48-472.5 48S810 0 652.5 0 337.5 48 180 48C112.5 48 45 0 0 0v48z"
            fill="white"
          />
        </svg>
      </div>
    </section>
  );
};
