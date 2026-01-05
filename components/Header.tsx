
import React from 'react';

const Header: React.FC = () => {
  return (
    <header className="py-8 px-4 text-center">
      <h1 className="text-4xl font-bold text-slate-900 mb-2">
        <span className="text-blue-600">Arabic</span> Text Extractor
      </h1>
      <p className="text-slate-600 max-w-md mx-auto">
        Paste a screenshot or upload an image to extract Arabic text using AI power.
      </p>
    </header>
  );
};

export default Header;
