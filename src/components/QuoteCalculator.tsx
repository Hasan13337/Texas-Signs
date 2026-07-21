import React from 'react';
import InteractiveSignViewer from './InteractiveSignViewer';

export default function QuoteCalculator() {
  return (
    <div id="quote-calculator-section" className="w-full relative z-10 py-6">
      <InteractiveSignViewer defaultTab="estimator" />
    </div>
  );
}
