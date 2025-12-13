import React from 'react';

export const COMPANY_NAME = "United Guard Force";
export const SLOGAN = "Your Trusted Partner in Protection and Safety";
export const OWNER_NAMES = "Munir Hussain Kataria & Choudhary Noor Hussain";

export const NAV_LINKS = [
  { name: 'Home', path: '/' },
  { name: 'About Us', path: '/about-us' },
  { name: 'Services', path: '/services' },
  { name: 'Why Choose Us', path: '/why-choose-us' },
  { name: 'Gallery', path: '/gallery' },
  { name: 'Contact Us', path: '/contact-us' },
];

export const COMPANY_INFO = {
  address: `461, Squatter’s Colony, Gate, New Patel Masjid,
  Chincholi Bunder, Malad East, Mumbai,
  Maharashtra 400097`,
  phone: '098194 35309',
  email: 'info@unitedguardforce.com',
  mapEmbedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3767.24584218321!2d72.82516767503794!3d19.2272228817446!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b79d2b7c62b7%3A0x6a1a1f0a2c5f1a5!2sNew%20Patel%20Masjid!5e0!3m2!1sen!2sin!4v1700000000000!5m2=1sen!2sin' // Placeholder
};

export const SOCIAL_LINKS = {
  facebook: 'https://www.facebook.com/unitedguardforce', // Placeholder
  instagram: 'https://www.instagram.com/unitedguardforce', // Placeholder
  linkedin: 'https://www.linkedin.com/company/unitedguardforce', // Placeholder
  youtube: 'http://www.youtube.com/@unitedguardforce4705',
};

export const SERVICES = [
  {
    title: 'Industrial Security',
    description: 'Specialized security for factories, plants, and industrial complexes to protect assets and ensure operational continuity.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M19.5 10.5V.75a.75.75 0 00-1.5 0v10.5m-6-10.5v10.5m-6-10.5v10.5M4.5 18.75h15c.621 0 1.125-.504 1.125-1.125v-9.75a.75.75 0 00-.75-.75H3.75a.75.75 0 00-.75.75v9.75c0 .621.504 1.125 1.125 1.125zm10.5-6h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm15 3h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008zm-3 0h.008v.008h-.008v-.008z" })
    ),
  },
  {
    title: 'Commercial Security',
    description: 'Comprehensive security solutions for businesses, offices, and retail spaces to protect property, employees, and customers.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M16.5 6V4.5A2.25 2.25 0 0014.25 2.25H9.75A2.25 2.25 0 007.5 4.5V6H3.75a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 003.75 21h16.5a2.25 2.25 0 002.25-2.25V8.25A2.25 2.25 0 0020.25 6H16.5zm-4.5 9.75a.75.75 0 00.75-.75V12a.75.75 0 00-1.5 0v2.25c0 .414.336.75.75.75z" })
    ),
  },
  {
    title: 'Residential Security',
    description: 'Reliable guards for homes, apartments, and private properties, ensuring the safety of residents and their belongings.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" })
    ),
  },
  {
    title: 'Bouncer Services',
    description: 'Professional bouncers for crowd control, entry management, and maintaining order at various venues and events.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" })
    ),
  },
  {
    title: 'Event Security',
    description: 'Customized security plans for events of all sizes, ensuring safety for attendees, performers, and staff.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5m-9-6h.008v.008H12v-.008zM12 12h.008v.008H12v-.008zM12 9h.008v.008H12v-.008zM12 15h.008v.008H12v-.008zM12 18h.008v.008H12v-.008z" })
    ),
  },
  {
    title: 'Bodyguard / Personal Security',
    description: 'Discreet and professional personal protection services for individuals requiring enhanced safety and privacy.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75l3 3m0 0l3-3m-3 3v2.25M21 12a9 9 0 11-18 0 9 9 0 0118 0z" })
    ),
  },
  {
    title: 'Fire Safety Personnel',
    description: 'Trained personnel to ensure fire safety compliance, conduct drills, and respond effectively to fire emergencies.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M15.362 5.214A8.252 8.252 0 0112 21 8.252 8.252 0 018.638 5.214m6.724 0H18a2.25 2.25 0 012.25 2.25V18a2.25 2.25 0 01-2.25 2.25h-1.372c.516-.966.351-1.956-.464-2.55L11.25 9V7.5a2.25 2.25 0 00-2.25-2.25H6A2.25 2.25 0 003.75 7.5V18a2.25 2.25 0 002.25 2.25h1.372c-.516.966-.351 1.956.464 2.55L12 15.75l5.516 4.143a2.25 2.25 0 00-.464 2.55L18 21a2.25 2.25 0 012.25-2.25V7.5a2.25 2.25 0 01-2.25-2.25h-1.372z" })
    ),
  },
  {
    title: 'Housekeeping Services',
    description: 'Professional housekeeping and maintenance services to ensure clean, safe, and organized environments.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" })
    ),
  },
  {
    title: 'Labour Supply',
    description: 'Providing skilled and unskilled labor for various operational needs, supporting a wide range of industries.',
    icon: React.createElement(
      "svg",
      { xmlns: "http://www.w3.org/2000/svg", fill: "none", viewBox: "0 0 24 24", strokeWidth: 1.5, stroke: "currentColor", className: "w-10 h-10 text-accent" },
      React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M18 18.75V10.5m0 0a2.25 2.25 0 00-4.5 0m4.5 0a2.25 2.25 0 01-4.5 0m4.5 0H12.75M12 12v3l3 3m3-3L12 12v3l3 3m3-3L12 12v3l3 3M12 18h.008v.008H12v-.008zM12 15h.008v.008H12v-.008zM12 9h.008v.008H12v-.008zM12 6h.008v.008H12v-.008zM12 3h.008v.008H12v-.008z" })
    ),
  },
];

export const WHY_CHOOSE_US_HOME = [
  {
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.007 12.007 0 002.944 12c0 4.965 2.682 9.39 6.75 11.188A12.007 12.007 0 0012 21.056c4.068-1.798 6.75-6.223 6.75-11.188a12.007 12.007 0 00-1.882-6.756z" })),
    title: 'Expert Personnel',
    description: 'Highly trained and experienced security guards dedicated to your safety.',
  },
  {
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M8 11V7a4 4 0 118 0m-4 8v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2z" })),
    title: 'Advanced Technology',
    description: 'Utilizing modern surveillance and access control systems for enhanced security.',
  },
  {
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" })),
    title: '24/7 Vigilance',
    description: 'Round-the-clock monitoring and rapid response to any security threat.',
  },
  {
    icon: React.createElement("svg", { xmlns: "http://www.w3.org/2000/svg", className: "h-12 w-12", fill: "none", viewBox: "0 0 24 24", stroke: "currentColor", strokeWidth: 1.5 }, React.createElement("path", { strokeLinecap: "round", strokeLinejoin: "round", d: "M10 21h7a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" })),
    title: 'Customized Solutions',
    description: 'Tailored security plans designed to meet your unique needs and budget.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Munir Hussain Kataria',
    role: 'Co-Founder & CEO',
    imageUrl: 'https://picsum.photos/id/64/200/200', // Placeholder image
    bio: 'Visionary leader with over 20 years of experience in security management and strategic operations.',
  },
  {
    name: 'Choudhary Noor Hussain',
    role: 'Co-Founder & COO',
    imageUrl: 'https://picsum.photos/id/65/200/200', // Placeholder image
    bio: 'Expert in operational excellence and personnel training, ensuring the highest standards of service delivery.',
  },
];

export const WHY_CHOOSE_US_DETAILS = [
  {
    title: 'Trained & Verified Guards',
    description: 'Our security personnel undergo rigorous training programs and thorough background verification, ensuring they are highly skilled, professional, and trustworthy. They are equipped to handle diverse security challenges with expertise.',
  },
  {
    title: '24/7 Customer Support',
    description: 'We offer round-the-clock customer support to address your queries and concerns promptly. Our dedicated team is always available to provide assistance and ensure your peace of mind, day or night.',
  },
  {
    title: 'Quick Deployment',
    description: 'In urgent situations, swift action is crucial. Our streamlined processes enable rapid deployment of security personnel, ensuring immediate response and coverage when you need it most.',
  },
  {
    title: 'Affordable Pricing',
    description: 'High-quality security shouldn\'t be cost-prohibitive. We offer competitive and transparent pricing tailored to fit your budget, without compromising on the quality and effectiveness of our services.',
  },
  {
    title: 'PAN India Service',
    description: 'With a widespread network, United Guard Force provides comprehensive security services across all regions of India. No matter your location, our reliable protection is always within reach.',
  },
  {
    title: 'Professional Management',
    description: 'Our operations are backed by a team of seasoned security professionals and managers. Their strategic oversight ensures seamless service delivery, adherence to best practices, and continuous improvement in all aspects of our work.',
  },
];

export const GALLERY_IMAGES = [
  // High quality images only - removed broken thumbnails
  'https://lh3.googleusercontent.com/p/AF1QipMCnE_KUVuopR8t-odoJ9_Hz-gO7eCWDqp9kEO-=s1360-w1360-h1020-rw',
  'https://lh3.googleusercontent.com/p/AF1QipOZHqsUAr5oMos22_OqYnsXFWp0pgHQycvn8v-O=s1360-w1360-h1020-rw',
  'https://lh3.googleusercontent.com/p/AF1QipOmP1e8K-rHh39-BCR45F0KQSupB1I2CrcOgcmb=s1360-w1360-h1020-rw',
  'https://lh3.googleusercontent.com/p/AF1QipPMs5XvaJh8fPZqYPlF_Xw-CTLsXSP9r5ms1qXT=s1360-w1360-h1020-rw',
  'https://lh3.googleusercontent.com/p/AF1QipPNoD4iHOFGmKRCjqm0XC1gBECwIWPRe8b9sMeQ=w750-h1235-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipNAQjqPYOF7VUoo5JQoj1ElnAUZv67BK035WiMY=w750-h1235-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipO_cfOAVFUQ8-C-Ykj_vxeRWhWxkhDi2ONIIoCg=w750-h1235-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipPpnpZMFgTGeudG3RsZaEBKItqhGY2nQpFo_v16=w750-h813-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipNnI7E5dFKv18IagZTEytFHK9vo6ftGkjxf12qw=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipMUX1dJ4cMMCnofBIxU9ds94FDQrkwmKMhQ7tSX=w750-h1235-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipOmP1e8K-rHh39-BCR45F0KQSupB1I2CrcOgcmb=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipNwhK3RyfP986G7UAHYgl87qxQahQNymMP1UoKU=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipO618YFpF-9Me8QWX1255qO42yaYQfIDGQZPQDr=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipNTBRoUle17R0uJg79CdjBsRDXTI9S6iqCu1D_Z=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipN-KD5d9aaFiYe3m5u2VgtRiZvI5STRz88-NOgf=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipPQiaNMMqfcmBWa8UxNbYVqqe_Z5yRrhuK5BSmz=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipP-mWKU5YrPusquAlnGk_Lv_5EzgKjqyXaJgD8i=w750-h606-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipOsMrQz9AuVGaJScutRyP_wiuiXnDbpWf50f8tD=w750-h1235-p-k-no',
];

export const HOME_PAGE_FEATURED_IMAGES = [
  'https://lh3.googleusercontent.com/p/AF1QipMs5-8tGi-GTA11zkY_EdfWhbVCkPIvdeaVcEoL=w750-h813-p-k-no',
  'https://lh3.googleusercontent.com/p/AF1QipPcVnR7uIanZIZtDytTB2R7GUnVl6X-8AKmfDJy=w750-h606-p-k-no',
];