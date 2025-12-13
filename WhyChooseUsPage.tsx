import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { COMPANY_NAME, WHY_CHOOSE_US_DETAILS } from '../constants';

const WhyChooseUsPage: React.FC = () => {
  return (
    <div className="py-16 md:py-24 px-4 bg-primary">
      <div className="container mx-auto">
        <SectionHeader
          title={`Why ${COMPANY_NAME} is Your Best Choice`}
          subtitle="Unmatched Excellence and Reliability"
        />

        <div className="space-y-16">
          {WHY_CHOOSE_US_DETAILS.map((reason, index) => (
            <div key={index} className="grid grid-cols-1 gap-10 items-center"> {/* Changed to single column grid */}
              <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col justify-center">
                <h3 className="text-3xl font-bold text-white mb-4 leading-tight">{reason.title}</h3>
                <p className="text-gray-300 text-lg leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default WhyChooseUsPage;