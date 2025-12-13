import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import { COMPANY_INFO, COMPANY_NAME } from '../constants';
import Button from '../components/Button';

const ContactUsPage: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real application, you would send this data to a backend.
    console.log('Form submitted:', formData);
    alert('Thank you for your message! We will get back to you shortly.');
    setFormData({ name: '', email: '', phone: '', message: '' }); // Clear form
  };

  return (
    <div className="py-16 md:py-24 px-4 bg-primary">
      <div className="container mx-auto">
        <SectionHeader
          title="Get In Touch"
          subtitle="We're Here to Help"
        />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Contact Information */}
          <div className="bg-dark-gray p-8 rounded-lg shadow-xl">
            <h3 className="text-3xl font-bold text-accent mb-6">Contact Information</h3>
            <div className="space-y-6 text-gray-300 text-lg">
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-3 text-accent">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                  Address:
                </h4>
                <p className="pl-9">{COMPANY_INFO.address.split('\n').map((line, index) => <React.Fragment key={index}>{line}<br /></React.Fragment>)}</p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-3 text-accent">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.106l-1.412-.398a2.25 2.25 0 01-1.176-.464l-1.76-1.056a1.125 1.125 0 01-.127-1.313L14.75 9.75a2.25 2.25 0 00-2.245-2.25H9.25V6.75a.75.75 0 00-.75-.75h-3.5a.75.75 0 00-.75.75v10.5c0 .414.336.75.75.75h3.5c.414 0 .75-.336.75-.75V15h2.25a.75.75 0 00.75-.75V11.25z" />
                  </svg>
                  Phone:
                </h4>
                <p className="pl-9"><a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-light-gold transition-colors duration-300">{COMPANY_INFO.phone}</a></p>
              </div>
              <div>
                <h4 className="font-semibold text-white mb-2 flex items-center">
                  <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6 mr-3 text-accent">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25H4.5a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5H4.5A2.25 2.25 0 002.25 6.75m19.5 0v.243a2.25 2.25 0 01-1.07 1.903l-11.25 6.468a2.25 2.25 0 01-2.102 0L2.25 9.196A2.25 2.25 0 011.187 6.99V6.75" />
                  </svg>
                  Email:
                </h4>
                <p className="pl-9"><a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-light-gold transition-colors duration-300">{COMPANY_INFO.email}</a></p>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-dark-gray p-8 rounded-lg shadow-xl">
            <h3 className="text-3xl font-bold text-accent mb-6">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-white text-lg font-semibold mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-primary border border-gray-600 rounded-md focus:border-accent focus:outline-none text-white transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-white text-lg font-semibold mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 bg-primary border border-gray-600 rounded-md focus:border-accent focus:outline-none text-white transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-white text-lg font-semibold mb-2">Phone</label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-primary border border-gray-600 rounded-md focus:border-accent focus:outline-none text-white transition-colors duration-300"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-white text-lg font-semibold mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows={5}
                  required
                  className="w-full px-4 py-3 bg-primary border border-gray-600 rounded-md focus:border-accent focus:outline-none text-white transition-colors duration-300 resize-y"
                ></textarea>
              </div>
              <Button type="submit" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>

        {/* Google Map Embed */}
        <section className="mt-16">
          <SectionHeader
            title="Find Our Location"
            subtitle="Visit Us Today"
          />
          <div className="bg-dark-gray p-4 rounded-lg shadow-xl overflow-hidden">
            <iframe
              src={COMPANY_INFO.mapEmbedUrl}
              width="100%"
              height="450"
              style={{ border: 0 }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={`${COMPANY_NAME} Location`}
              className="rounded-md"
            ></iframe>
          </div>
        </section>
      </div>
    </div>
  );
};

export default ContactUsPage;