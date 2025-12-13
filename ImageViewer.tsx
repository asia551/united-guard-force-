import React, { useEffect } from 'react';

interface ImageViewerProps {
  src: string | null;
  onClose: () => void;
  onNext?: () => void;
  onPrevious?: () => void;
}

const ImageViewer: React.FC<ImageViewerProps> = ({ src, onClose, onNext, onPrevious }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight' && onNext) {
        onNext();
      } else if (e.key === 'ArrowLeft' && onPrevious) {
        onPrevious();
      }
    };

    if (src) {
      // Prevent scrolling when modal is open
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      // Restore scrolling when modal is closed
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [src, onClose, onNext, onPrevious]);

  if (!src) return null;

  return (
    <div
      className="fixed inset-0 z-[100] bg-black bg-opacity-95 flex items-center justify-center p-4 transition-opacity duration-300"
      onClick={onClose}
      aria-modal="true"
      role="dialog"
    >
      {/* Close Button */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-accent focus:outline-none transition-colors duration-300 z-20 bg-black bg-opacity-50 rounded-full p-1"
        aria-label="Close image view"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Navigation Buttons */}
      {onPrevious && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onPrevious();
          }}
          className="absolute left-2 md:left-8 top-1/2 transform -translate-y-1/2 text-white hover:text-accent focus:outline-none transition-colors duration-300 z-20 bg-black bg-opacity-40 hover:bg-opacity-60 rounded-full p-2 md:p-3"
          aria-label="Previous image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}

      {onNext && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            onNext();
          }}
          className="absolute right-2 md:right-8 top-1/2 transform -translate-y-1/2 text-white hover:text-accent focus:outline-none transition-colors duration-300 z-20 bg-black bg-opacity-40 hover:bg-opacity-60 rounded-full p-2 md:p-3"
          aria-label="Next image"
        >
          <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 md:h-10 md:w-10" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Image */}
      <img
        src={src}
        alt="Full screen view"
        className="max-w-full max-h-[90vh] object-contain rounded-md shadow-2xl cursor-default animate-fade-in"
        onClick={(e) => e.stopPropagation()} // Prevent clicking the image from closing the modal
      />
    </div>
  );
};

export default ImageViewer;