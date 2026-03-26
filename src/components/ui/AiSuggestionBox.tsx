import React from 'react';

export function AiSuggestionBox({ message }: { message: string }) {
  return (
    <div className="bg-primary/5 border border-primary/10 rounded-2xl p-4 flex items-start space-x-4 my-4">
      <div className="bg-primary-container text-on-primary-container rounded-full p-2.5 flex-shrink-0 animate-pulse">
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      </div>
      <div>
        <h4 className="font-manrope font-bold text-on-surface text-sm mb-1 uppercase tracking-wider text-primary">Smart Curator</h4>
        <p className="font-inter text-sm text-on-surface-variant leading-relaxed">
          {message}
        </p>
      </div>
    </div>
  );
}
