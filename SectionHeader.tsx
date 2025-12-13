import React from 'react';

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  textAlign?: 'left' | 'center' | 'right';
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({ title, subtitle, textAlign = 'center', className }) => {
  const alignmentClass = `text-${textAlign}`;

  return (
    <div className={`mb-12 ${alignmentClass} ${className || ''}`}>
      {subtitle && (
        <p className="text-accent text-lg font-semibold uppercase tracking-wider mb-2">{subtitle}</p>
      )}
      <h2 className="text-4xl md:text-5xl font-bold text-white leading-tight">
        {title}
      </h2>
      <div className="w-24 h-1 bg-accent mx-auto mt-4" style={{marginLeft: textAlign === 'left' ? '0' : textAlign === 'right' ? 'auto' : 'auto', marginRight: textAlign === 'left' ? 'auto' : textAlign === 'right' ? '0' : 'auto'}}></div>
    </div>
  );
};

export default SectionHeader;