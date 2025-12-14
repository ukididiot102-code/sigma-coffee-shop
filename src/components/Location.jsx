import React from 'react';
import { MapPin, Clock, Phone } from 'lucide-react';

const Location = () => {
  return (
    <section id="location" className="py-24 bg-white text-sigma-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div className="space-y-8">
            <h2 className="text-4xl md:text-5xl font-display font-black mb-6">FIND US</h2>
            <p className="text-lg text-gray-600 mb-8">
              We are located in the heart of the tech district. Come visit our flagship store for the ultimate energy boost.
            </p>

            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-sigma-orange text-white p-3 rounded-full">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Address</h3>
                  <p className="text-gray-600">1010 Binary Blvd, Tech City, CA 90210</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-sigma-orange text-white p-3 rounded-full">
                  <Clock size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Hours</h3>
                  <p className="text-gray-600">Mon-Fri: 6am - 8pm</p>
                  <p className="text-gray-600">Sat-Sun: 7am - 9pm</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="bg-sigma-orange text-white p-3 rounded-full">
                  <Phone size={24} />
                </div>
                <div>
                  <h3 className="font-bold text-xl mb-1">Contact</h3>
                  <p className="text-gray-600">(555) 123-4567</p>
                  <p className="text-gray-600">hello@sigmacoffee.com</p>
                </div>
              </div>
            </div>
          </div>

          <div className="h-[500px] w-full bg-gray-200 rounded-3xl overflow-hidden shadow-2xl relative group">
             {/* Simulated Map */}
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.01920703878!2d-122.41941548468205!3d37.7749292797596!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085809c6c8f4459%3A0xb10ed6d9b5050fa5!2sTwitter+HQ!5e0!3m2!1sen!2sus!4v1533246733222" 
              width="100%" 
              height="100%" 
              frameBorder="0" 
              style={{ border: 0 }} 
              allowFullScreen 
              title="Map"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-4 border-sigma-dark/10 rounded-3xl"></div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Location;