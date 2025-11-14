
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative h-24 w-24">
        <div className="absolute top-0 left-0 h-full w-full rounded-full border-4 border-t-indigo-500 border-gray-700 animate-spin"></div>
      </div>
      <p className="mt-4 text-lg font-semibold text-gray-400">Gemini is analyzing your data...</p>
      <p className="mt-1 text-sm text-gray-500">This may take a moment.</p>
    </div>
  );
};

export default LoadingSpinner;
