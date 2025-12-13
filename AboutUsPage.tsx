import React from 'react';
import SectionHeader from '../components/SectionHeader';
import { COMPANY_NAME } from '../constants'; // Removed OWNER_NAMES as it's directly in text now

const AboutUsPage: React.FC = () => {
  return (
    <div className="py-16 md:py-24 px-4 bg-primary">
      <div className="container mx-auto">
        <SectionHeader
          title={`About ${COMPANY_NAME}`}
          subtitle="Our Journey, Our Commitment"
        />

        {/* New Introductory Section for Founders and Company Overview (re-applied and enhanced) */}
        <section className="bg-dark-gray p-8 rounded-lg shadow-xl mb-20 text-center">
          <p className="text-2xl md:text-3xl font-bold text-accent mb-6 leading-tight">
            Founded by Mr. Munir Hussain Kataria and Mr. Choudhary Noor Hussain
          </p>
          <p className="text-gray-300 text-lg leading-relaxed mb-6 max-w-3xl mx-auto">
            United Guard Force is a trusted security solutions provider offering top-quality security guards and protection services to businesses, homes, events, and institutions. Our mission is to deliver dependable safety with trained professionals who work with discipline and honesty.
          </p>
          <p className="text-gray-300 text-lg leading-relaxed max-w-3xl mx-auto">
            The company is founded and led by Mr. Munir Hussain Kataria and Mr. Choudhary Noor Hussain, who bring years of experience, leadership, and vision. Under their guidance, United Guard Force has earned a strong reputation for excellence and client satisfaction.
          </p>
        </section>

        {/* Mission and Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-20">
          <div className="order-1"> {/* Order adjusted as images are removed */}
            <h3 className="text-3xl font-bold text-white mb-4">Our Mission</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our mission is to provide unparalleled security solutions that safeguard our clients' assets, properties, and well-being. We achieve this by deploying highly trained and vigilant personnel, leveraging cutting-edge technology, and fostering a culture of trust, integrity, and proactive protection. We aim to be a dependable partner, ensuring peace of mind in every environment we secure.
            </p>
          </div>
          <div className="order-2"> {/* Order adjusted as images are removed */}
            <h3 className="text-3xl font-bold text-white mb-4">Our Vision</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              To be the leading security provider, recognized for our excellence in service, innovative security strategies, and unwavering commitment to client safety across India. We envision a future where all our clients feel completely secure, enabling them to focus on their core activities without concerns about protection.
            </p>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="mb-20">
          <SectionHeader
            title="Our Core Values"
            subtitle="Guiding Principles of Our Service"
            textAlign="left"
            className="mb-8"
          />
          <div className="bg-dark-gray p-8 rounded-lg shadow-xl">
            <ul className="list-disc list-inside text-gray-300 text-lg space-y-3 pl-4">
              <li className="flex items-start">
                <span className="text-accent text-2xl mr-2 -mt-1">&bull;</span>
                <div>
                  <strong className="text-white">Professionalism:</strong> We uphold the highest standards of conduct, appearance, and service delivery.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent text-2xl mr-2 -mt-1">&bull;</span>
                <div>
                  <strong className="text-white">Honesty & Discipline:</strong> Our team operates with unwavering integrity and strict adherence to protocols.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent text-2xl mr-2 -mt-1">&bull;</span>
                <div>
                  <strong className="text-white">Fast Response:</strong> We are committed to swift and effective action in all security situations.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent text-2xl mr-2 -mt-1">&bull;</span>
                <div>
                  <strong className="text-white">Reliability:</strong> Clients can depend on our consistent and steadfast protection services.
                </div>
              </li>
              <li className="flex items-start">
                <span className="text-accent text-2xl mr-2 -mt-1">&bull;</span>
                <div>
                  <strong className="text-white">Customer-Focused Service:</strong> We prioritize understanding and meeting the unique needs of each client.
                </div>
              </li>
            </ul>
          </div>
        </section>

        {/* Experience */}
        <section className="mb-20">
          <SectionHeader
            title="Years of Proven Experience"
            subtitle="Building Trust Since Day One"
            textAlign="left"
            className="mb-8"
          />
          <div className="bg-dark-gray p-8 rounded-lg shadow-xl">
            <p className="text-gray-300 text-lg leading-relaxed mb-6">
              With decades of collective experience in the security industry, {COMPANY_NAME} stands as a beacon of reliability and expertise. Our journey has been marked by a relentless pursuit of excellence, adapting to evolving security landscapes, and successfully protecting a diverse portfolio of clients ranging from large industrial complexes to intimate residential communities. Our seasoned professionals bring a wealth of knowledge, tactical proficiency, and strategic insight to every assignment.
            </p>
            <p className="text-gray-300 text-lg leading-relaxed">
              We understand the nuances of security challenges in various sectors and pride ourselves on developing tailored solutions that are both effective and efficient. This deep-rooted experience translates into peace of mind for our clients, knowing their security is in the hands of proven experts.
            </p>
          </div>
        </section>

        {/* What Makes Us Unique */}
        <section className="mb-20">
          <SectionHeader
            title="What Makes Us Unique"
            subtitle="The UGF Difference"
            textAlign="left"
            className="mb-8"
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col justify-center">
              <h4 className="text-2xl font-semibold text-accent mb-4">Client-Centric Approach</h4>
              <p className="text-gray-300">
                Every security plan we craft is bespoke, designed after a thorough understanding of your specific needs, vulnerabilities, and budget. Your safety is our primary concern, and we tailor our services to provide optimal protection.
              </p>
            </div>
            <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col justify-center">
              <h4 className="text-2xl font-semibold text-accent mb-4">Integrated Technology & Human Expertise</h4>
              <p className="text-gray-300">
                We combine the vigilance of highly trained guards with advanced security technology, including surveillance systems, access control, alarm monitoring, and rapid response mechanisms, for a comprehensive defense.
              </p>
            </div>
            <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col justify-center">
              <h4 className="text-2xl font-semibold text-accent mb-4">Ethical and Transparent Operations</h4>
              <p className="text-gray-300">
                Integrity is at the core of everything we do. We operate with complete transparency, maintaining the highest ethical standards in all our dealings and ensuring accountability.
              </p>
            </div>
            <div className="bg-dark-gray p-8 rounded-lg shadow-xl flex flex-col justify-center">
              <h4 className="text-2xl font-semibold text-accent mb-4">Continuous Improvement & Training</h4>
              <p className="text-gray-300">
                The security landscape is ever-changing. We commit to continuous training for our personnel and regular updates to our strategies to stay ahead of potential threats.
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default AboutUsPage;