'use client';

import { useRouter } from 'next/navigation';
import React from 'react';

export default function BackButton() {
  const router = useRouter();

  return (
    <button
      onClick={() => router.back()}
      className="fixed top-32 left-4 sm:left-16 bg-white hover:bg-gray-100 px-4 py-3 rounded-full shadow-lg transition-all duration-300 z-50 flex items-center justify-center gap-2 group"
      aria-label="Go back"
    >
      <svg
        className="w-5 h-5 text-gray-700 group-hover:text-gray-900 transition-colors"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M10 19l-7-7m0 0l7-7m-7 7h18"
        />
      </svg>
      <span className='text-sm font-medium text-gray-700 group-hover:text-gray-900 transition-colors'>Back</span>
    </button>
  );
}

