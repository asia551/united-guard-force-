import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Button from '../components/Button';
import SectionHeader from '../components/SectionHeader';
import WhyChooseUsCard from '../components/WhyChooseUsCard';
import ServiceCard from '../components/ServiceCard';
import ImageViewer from '../components/ImageViewer';
import { COMPANY_NAME, SLOGAN, WHY_CHOOSE_US_HOME, SERVICES, HOME_PAGE_FEATURED_IMAGES } from '../constants';

const HomePage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % HOME_PAGE_FEATURED_IMAGES.length);
  };

  const handlePrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! - 1 + HOME_PAGE_FEATURED_IMAGES.length) % HOME_PAGE_FEATURED_IMAGES.length);
  };

  const currentImage = selectedIndex !== null ? HOME_PAGE_FEATURED_IMAGES[selectedIndex] : null;

  return (
    <>
      {/* Hero Section */}
      <section
        className="relative h-screen bg-primary flex items-center justify-center text-center px-4"
      >
        <div className="absolute inset-0 bg-black opacity-70"></div> {/* Overlay */}
        <div className="relative z-10 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight mb-4 animate-fade-in-up">
            {COMPANY_NAME}
          </h1>
          <p className="text-xl md:text-2xl text-accent font-medium mb-8 animate-fade-in-up delay-200">
            {SLOGAN}
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6 animate-fade-in-up delay-400">
            <Button to="/contact-us" variant="primary">Contact Us</Button>
            <Button to="/services" variant="secondary">Our Services</Button>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section (Home Page Overview) */}
      <section className="py-20 px-4 bg-dark-gray">
        <div className="container mx-auto">
          <SectionHeader
            title="Why Choose United Guard Force?"
            subtitle="Your Security, Our Priority"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {WHY_CHOOSE_US_HOME.map((reason, index) => (
              <WhyChooseUsCard key={index} {...reason} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button to="/why-choose-us" variant="secondary">Learn More</Button>
          </div>
        </div>
      </section>

      {/* Featured Insights Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto">
          <SectionHeader
            title="Featured Insights"
            subtitle="Glimpses of Our Dedication"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center justify-center">
            {HOME_PAGE_FEATURED_IMAGES.map((imageUrl, index) => (
              <div key={index} className="rounded-lg shadow-xl overflow-hidden group max-w-xl mx-auto w-full">
                <img
                  src={imageUrl}
                  alt={`Featured security image ${index + 1}`}
                  className="w-full h-64 md:h-72 object-cover transform transition-transform duration-500 group-hover:scale-105 cursor-pointer"
                  loading="lazy"
                  onClick={() => openImage(index)}
                  title="Click to view full size"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Overview Section */}
      <section className="py-20 px-4 bg-primary">
        <div className="container mx-auto">
          <SectionHeader
            title="Our Comprehensive Security Services"
            subtitle="Tailored Protection for Every Need"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.slice(0, 3).map((service, index) => ( // Show first 3 services
              <ServiceCard key={index} {...service} />
            ))}
          </div>
          <div className="text-center mt-12">
            <Button to="/services" variant="primary">View All Services</Button>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-20 px-4 bg-accent text-primary text-center">
        <div className="container mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold mb-4 leading-tight">Ready to Enhance Your Security?</h2>
          <p className="text-lg md:text-xl mb-8">Get in touch with our experts today for a personalized security assessment.</p>
          <Button to="/contact-us" variant="secondary" className="bg-primary text-accent hover:bg-dark-gray hover:text-light-gold">
            Request a Consultation
          </Button>
        </div>
      </section>

      {/* Image Viewer Component */}
      <ImageViewer 
        src={currentImage} 
        onClose={closeImage} 
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </>
  );
};

export default HomePage;