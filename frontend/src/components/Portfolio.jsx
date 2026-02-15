import React, { useState } from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ExternalLink, TrendingUp } from 'lucide-react';
import { portfolio } from '../mock';

export const Portfolio = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const categories = ['All', 'Digital Marketing', 'Website Development', 'Software Development'];
  
  const filteredPortfolio = activeFilter === 'All'
    ? portfolio
    : portfolio.filter(project => project.category === activeFilter);

  return (
    <section id="portfolio" className="py-16 lg:py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <Badge className="mb-4 bg-blue-600 text-white px-4 py-1.5 text-sm">Our Work</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
            Success Stories & Case Studies
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Explore how we've helped businesses like yours achieve remarkable results through innovative digital solutions.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <Button
              key={category}
              onClick={() => setActiveFilter(category)}
              variant={activeFilter === category ? 'default' : 'outline'}
              className={`px-6 py-2 rounded-lg font-medium transition-all duration-200 ${
                activeFilter === category
                  ? 'bg-blue-600 text-white hover:bg-blue-700'
                  : 'border-2 border-gray-300 text-gray-700 hover:border-blue-600 hover:text-blue-600'
              }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredPortfolio.map((project) => (
            <Card 
              key={project.id}
              className="group overflow-hidden border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-xl bg-white"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden bg-gray-200">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300"></div>
                <Badge className="absolute top-4 left-4 bg-white text-black border-none">
                  {project.category}
                </Badge>
              </div>

              <CardContent className="p-6 space-y-4">
                <div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500 font-medium mb-3">{project.client}</p>
                  <p className="text-gray-700 leading-relaxed">{project.description}</p>
                </div>

                {/* Results Metrics */}
                <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-200">
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp size={16} className="text-blue-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{project.results.metric1}</p>
                  </div>
                  <div className="text-center border-l border-r border-gray-200">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp size={16} className="text-blue-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{project.results.metric2}</p>
                  </div>
                  <div className="text-center">
                    <div className="flex items-center justify-center mb-1">
                      <TrendingUp size={16} className="text-blue-600 mr-1" />
                    </div>
                    <p className="text-sm font-semibold text-gray-900">{project.results.metric3}</p>
                  </div>
                </div>

                <Button
                  variant="ghost"
                  className="w-full justify-between text-blue-600 hover:bg-blue-600 hover:text-white transition-all duration-200 group/btn mt-4"
                >
                  View Case Study
                  <ExternalLink size={18} className="group-hover/btn:translate-x-1 group-hover/btn:-translate-y-1 transition-transform duration-200" />
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-600 mb-4">Interested in similar results for your business?</p>
          <Button
            onClick={() => {
              const element = document.getElementById('contact');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-blue-600 text-white hover:bg-blue-700 px-8 py-6 text-lg font-semibold rounded-lg transition-all duration-200"
          >
            Let's Discuss Your Project
          </Button>
        </div>
      </div>
    </section>
  );
};
