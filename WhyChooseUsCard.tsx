import React from 'react';

interface WhyChooseUsCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const WhyChooseUsCard: React.FC<WhyChooseUsCardProps> = ({ icon, title, description }) => {
  return (
    <div className="bg-dark-gray p-6 rounded-lg shadow-lg flex flex-col items-center text-center transition-transform transform hover:scale-105 duration-300">
      <div className="mb-4 text-accent">{icon}</div>
      <h3 className="text-xl font-semibold text-white mb-3">{title}</h3>
      <p className="text-gray-300">{description}</p>
    </div>
  );
};

export default WhyChooseUsCard;