import React from 'react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Star, Quote } from 'lucide-react';
import { testimonials } from '../mock';

export const Testimonials = () => {
  return (
    <section id="testimonials" className="py-16 lg:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 lg:mb-16">
          <Badge className="mb-4 bg-blue-600 text-white px-4 py-1.5 text-sm">Client Love</Badge>
          <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-6" style={{ fontFamily: 'Crimson Text, serif' }}>
            What Our Clients Say
          </h2>
          <p className="text-lg text-gray-600 leading-relaxed">
            Don't just take our word for it. Here's what our satisfied clients have to say about working with us.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {testimonials.map((testimonial) => (
            <Card 
              key={testimonial.id}
              className="relative border-2 border-gray-200 hover:border-blue-600 transition-all duration-300 hover:shadow-xl overflow-hidden bg-white"
            >
              <CardContent className="p-8 space-y-6">
                {/* Quote Icon */}
                <div className="flex justify-between items-start">
                  <Quote className="text-blue-600/20" size={48} />
                  <div className="flex space-x-1">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} size={18} className="fill-blue-600 text-blue-600" />
                    ))}
                  </div>
                </div>

                {/* Content */}
                <p className="text-gray-800 leading-relaxed text-lg italic">
                  "{testimonial.content}"
                </p>

                {/* Author Info */}
                <div className="flex items-center space-x-4 pt-4 border-t border-gray-300">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-blue-600"
                  />
                  <div>
                    <p className="font-semibold text-gray-900 text-lg">{testimonial.name}</p>
                    <p className="text-sm text-gray-700">{testimonial.role}</p>
                    <p className="text-sm text-gray-600">{testimonial.company}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Stats Section */}
        <div className="mt-16 bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 lg:p-12 border-2 border-blue-200">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                98%
              </div>
              <p className="text-gray-700 font-medium">Client Satisfaction</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                4.9/5
              </div>
              <p className="text-gray-700 font-medium">Average Rating</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                200+
              </div>
              <p className="text-gray-700 font-medium">Happy Clients</p>
            </div>
            <div>
              <div className="text-4xl lg:text-5xl font-bold text-blue-600 mb-2" style={{ fontFamily: 'Crimson Text, serif' }}>
                95%
              </div>
              <p className="text-gray-700 font-medium">Repeat Business</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
