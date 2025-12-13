import React from 'react';
import Button from './Button';

interface ServiceCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const ServiceCard: React.FC<ServiceCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300">
      <div className="mb-6">
        {icon}
      </div>
      <h3 className="text-2xl font-semibold text-white mb-4">{title}</h3>
      <p className="text-gray-300 flex-grow mb-6">{description}</p>
      <Button variant="secondary" to="/contact-us" className="mt-auto">
        Request Service
      </Button>
    </div>
  );
};

export default ServiceCard;