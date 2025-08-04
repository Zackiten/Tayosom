import React from 'react';
import { Users, Award, Target, Heart } from 'lucide-react';

const About = () => {
  const values = [
    {
      icon: Users,
      title: 'Collaborative',
      description: 'We work closely with our clients as true partners in their success.'
    },
    {
      icon: Award,
      title: 'Excellence',
      description: 'We deliver exceptional quality in every project we undertake.'
    },
    {
      icon: Target,
      title: 'Results-Driven',
      description: 'Our focus is on delivering measurable results that matter to your business.'
    },
    {
      icon: Heart,
      title: 'Passionate',
      description: 'We love what we do and it shows in the quality of our work.'
    }
  ];

  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
          {/* Left side - Content */}
          <div className="mb-12 lg:mb-0">
            <h2 className="text-4xl lg:text-5xl font-bold text-[#1d4e89] mb-6">
              About Tayosom
            </h2>
            <p className="text-xl text-gray-600 mb-8 leading-relaxed">
              We're a passionate team of digital innovators dedicated to helping businesses 
              transform their online presence. With years of experience and a commitment to 
              excellence, we create digital solutions that drive real results.
            </p>
            
            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-[#7dcfb6] rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d4e89] mb-2">Innovation First</h3>
                  <p className="text-gray-600">We stay ahead of digital trends to deliver cutting-edge solutions.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-[#00b2ca] rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d4e89] mb-2">Client-Centric</h3>
                  <p className="text-gray-600">Your success is our priority, and we tailor every solution to your needs.</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-4">
                <div className="flex-shrink-0 w-6 h-6 bg-[#1d4e89] rounded-full flex items-center justify-center mt-1">
                  <div className="w-2 h-2 bg-white rounded-full"></div>
                </div>
                <div>
                  <h3 className="font-semibold text-[#1d4e89] mb-2">Quality Assurance</h3>
                  <p className="text-gray-600">Rigorous testing and quality control ensure flawless delivery.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right side - Image and Values */}
          <div className="space-y-8">
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/3184306/pexels-photo-3184306.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop"
                alt="Creative team at work"
                className="w-full h-80 object-cover rounded-2xl shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1d4e89]/40 to-transparent rounded-2xl"></div>
            </div>

            {/* Values Grid */}
            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => {
                const Icon = value.icon;
                return (
                  <div key={value.title} className="text-center group">
                    <div className="bg-gray-50 w-16 h-16 rounded-xl flex items-center justify-center mx-auto mb-4 group-hover:bg-[#7dcfb6] transition-all duration-300">
                      <Icon className="w-8 h-8 text-[#1d4e89] group-hover:text-white transition-colors duration-300" />
                    </div>
                    <h3 className="font-semibold text-[#1d4e89] mb-2">{value.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;