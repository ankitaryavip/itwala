import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  TrendingUp, Share2, Target, Globe, ShoppingCart, 
  Code, Smartphone, Layers, ArrowRight, Check, Users
} from 'lucide-react';
import { services } from '../mock';

const iconMap = {
  TrendingUp: TrendingUp,
  Share2: Share2,
  Target: Target,
  Globe: Globe,
  ShoppingCart: ShoppingCart,
  Code: Code,
  Smartphone: Smartphone,
  Layers: Layers,
  Users: Users
};

export const Services = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  
  const categories = ['All', 'Digital Marketing', 'Website Development', 'Software Development'];
  
  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(service => service.category === activeCategory);

  const scrollToContact = () => {
    const element = document.getElementById('contact');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section id="services" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <Badge className="mb-4 bg-blue-600 text-white px-4 py-1.5 text-sm">Our Services</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
            Complete Digital Solutions for Your Business
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            From strategic marketing to custom development, we provide end-to-end services to help your business thrive in the digital world.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveCategory(category)}
              variant={activeCategory === category ? 'default' : 'outline'}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeCategory === category
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {filteredServices.map((service) => {
            const IconComponent = iconMap[service.icon];
            return (
              <Card 
                key={service.id}
                className="group hover:shadow-xl transition-all duration-300 border-2 border-gray-200 hover:border-blue-600 overflow-hidden bg-white"
              >
                <CardHeader className="space-y-4">
                  <div className="w-14 h-14 bg-blue-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <IconComponent className="text-white" size={28} />
                  </div>
                  <div>
                    <Badge variant="outline" className="mb-3 border-blue-600 text-blue-600 text-xs">
                      {service.category}
                    </Badge>
                    <CardTitle className="text-xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                      {service.title}
                    </CardTitle>
                    <CardDescription className="text-gray-600 leading-relaxed">
                      {service.description}
                    </CardDescription>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 mb-6">
                    {service.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check size={16} className="text-blue-600 flex-shrink-0" />
                        <span className="text-sm text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                  <Button
                    onClick={scrollToContact}
                    variant="ghost"
                    className="w-full justify-between text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200 group/btn"
                  >
                    Learn More
                    <ArrowRight size={18} className="group-hover/btn:translate-x-1 transition-transform duration-200" />
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 lg:p-12 border-2 border-blue-200">
          <h3 className="text-3xl font-bold text-gray-900 mb-4" style={{ fontFamily: 'Crimson Text, serif' }}>
            Don't see what you're looking for?
          </h3>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl mx-auto">
            We offer custom solutions tailored to your unique business needs. Let's discuss how we can help you achieve your goals.
          </p>
          <Button
            onClick={scrollToContact}
            className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200 hover:transform hover:-translate-y-0.5"
          >
            Get a Custom Quote
            <ArrowRight className="ml-2" size={20} />
          </Button>
        </div>
      </div>
    </section>
  );
};
