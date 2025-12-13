import React, { useState } from 'react';
import SectionHeader from '../components/SectionHeader';
import ImageViewer from '../components/ImageViewer';
import { GALLERY_IMAGES } from '../constants';

const GalleryPage: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const openImage = (index: number) => {
    setSelectedIndex(index);
  };

  const closeImage = () => {
    setSelectedIndex(null);
  };

  const handleNext = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! + 1) % GALLERY_IMAGES.length);
  };

  const handlePrevious = () => {
    if (selectedIndex === null) return;
    setSelectedIndex((prev) => (prev! - 1 + GALLERY_IMAGES.length) % GALLERY_IMAGES.length);
  };

  const currentImage = selectedIndex !== null ? GALLERY_IMAGES[selectedIndex] : null;

  return (
    <div className="py-16 md:py-24 px-4 bg-primary">
      <div className="container mx-auto">
        <SectionHeader
          title="Our Gallery"
          subtitle="Moments of Vigilance and Dedication"
        />

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {GALLERY_IMAGES.map((imageUrl, index) => (
            <div 
              key={index} 
              className="relative group overflow-hidden rounded-lg shadow-xl cursor-pointer"
              onClick={() => openImage(index)}
            >
              <img
                src={imageUrl}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-48 object-cover transform transition-transform duration-500 group-hover:scale-110"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-4">
                <div className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 delay-100 flex items-center justify-between w-full">
                  <span>Securing the Future ({index + 1})</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
              </div>
            </div>
          ))}
        </div>

        {GALLERY_IMAGES.length === 0 && (
          <div className="bg-dark-gray p-12 rounded-lg shadow-xl max-w-3xl mx-auto mt-12 text-center">
            <h3 className="text-3xl font-bold text-accent mb-4">No Images Available Yet!</h3>
            <p className="text-gray-300 text-lg leading-relaxed">
              Our gallery is currently being curated with our latest projects and team photos. Please check back soon for a visual representation of our commitment to safety and excellence.
            </p>
          </div>
        )}
      </div>

      {/* Image Viewer Component */}
      <ImageViewer 
        src={currentImage} 
        onClose={closeImage} 
        onNext={handleNext}
        onPrevious={handlePrevious}
      />
    </div>
  );
};

export default GalleryPage;