import React from 'react';
import SectionHeader from '../components/SectionHeader';
import ServiceCard from '../components/ServiceCard';
import { SERVICES } from '../constants';

const ServicesPage: React.FC = () => {
  return (
    <div className="py-16 md:py-24 px-4 bg-primary">
      <div className="container mx-auto">
        <SectionHeader
          title="Our Comprehensive Security Services"
          subtitle="Tailored Protection for Every Need"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SERVICES.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;