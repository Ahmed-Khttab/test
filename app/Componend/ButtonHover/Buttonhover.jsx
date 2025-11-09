'use client'
import React, { useState } from 'react'

export default function Buttonhover({className , text , icon} ) {

    const [hovered, setHovered] = useState(false);

  return (
    <div>
        <button
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        className={`relative ${className}  rounded-full shadow-lg font-semibold overflow-hidden flex justify-center items-center transition-all duration-300 text-[14px]`}
      >
        {/* Front Text */}
        <span
          className={`absolute transition-all duration-300  ${
            hovered ? "-translate-y-full opacity-0" : "translate-y-0 opacity-100"
          }`}
        >
          {text}
        </span>

        {/* Hidden Text */}
        <span
          className={`absolute transition-all duration-300  ${
            hovered ? "translate-y-0 opacity-100" : "translate-y-full opacity-0"
          }`}
        >
            {icon}
        </span>
      </button>

    </div>
  )
}
