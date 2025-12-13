import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_INFO, COMPANY_NAME, NAV_LINKS, SOCIAL_LINKS } from '../constants';
import SocialIcons from './SocialIcons';
import Logo from './Logo'; // Import the new Logo component

const Footer: React.FC = () => {
  return (
    <footer className="bg-dark-gray text-gray-300 py-12">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Company Info */}
        <div className="col-span-1 md:col-span-2">
          <div className="mb-4">
            <Logo height="30px" className="h-8 w-auto" /> {/* Use the Logo component */}
          </div>
          <p className="mb-4 text-gray-400">{COMPANY_NAME} is your premier partner for robust security solutions. We are committed to safeguarding your assets and ensuring peace of mind with unparalleled professionalism and vigilance.</p>
          <address className="not-italic">
            <p className="text-gray-400">{COMPANY_INFO.address.split('\n').map((line, index) => <React.Fragment key={index}>{line}<br /></React.Fragment>)}</p>
            <p className="mt-2">
              Phone: <a href={`tel:${COMPANY_INFO.phone}`} className="hover:text-accent transition-colors duration-300">{COMPANY_INFO.phone}</a>
            </p>
            <p>
              Email: <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-accent transition-colors duration-300">{COMPANY_INFO.email}</a>
            </p>
          </address>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.path}
                  className="text-gray-400 hover:text-accent transition-colors duration-300"
                >
                  {link.name}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/careers" className="text-gray-400 hover:text-accent transition-colors duration-300">
                Careers {/* Added as per requirement, though no specific page yet */}
              </Link>
            </li>
          </ul>
        </div>

        {/* Social Icons */}
        <div>
          <h3 className="text-xl font-semibold text-white mb-4">Follow Us</h3>
          <SocialIcons />
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-gray-700 mt-10 pt-8 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;