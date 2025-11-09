"use client";
import React, { useEffect, useState } from 'react'

export default function Hero() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
    
    const handleMouseMove = (e) => {
      setMousePosition({
        x: (e.clientX / window.innerWidth) * 100,
        y: (e.clientY / window.innerHeight) * 100,
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div className='flex items-center justify-center h-screen relative overflow-hidden'>
        <section 
          className="relative bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white py-20 w-[calc(100vw-30px)] h-[calc(100vh-30px)] flex items-center rounded-3xl mx-auto overflow-hidden"
          style={{
            background: `radial-gradient(circle at ${mousePosition.x}% ${mousePosition.y}%, rgba(99, 102, 241, 0.8), rgba(168, 85, 247, 0.8), rgba(236, 72, 153, 0.8))`
          }}
        >
          {/* Animated gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 animate-gradient-shift opacity-90"></div>
          
          {/* Floating particles effect */}
          <div className="absolute inset-0 overflow-hidden">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className="absolute w-2 h-2 bg-white/30 rounded-full animate-float"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 3}s`,
                  animationDuration: `${3 + Math.random() * 4}s`
                }}
              />
            ))}
          </div>

          <div className={`relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center transition-all duration-1000 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
          }`}>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate-slide-up">
                <span className="inline-block bg-gradient-to-r from-white via-yellow-200 to-white bg-clip-text text-transparent animate-shimmer">
                  Summer Collection 2025
                </span>
              </h1>
              <p className="text-xl md:text-2xl mb-8 text-white/90 animate-slide-up delay-200">
                Discover our latest trends and styles
              </p>
              <button className="group relative bg-white text-indigo-600 px-8 py-3 rounded-full font-bold overflow-hidden transition-all duration-300 hover:scale-110 hover:shadow-2xl animate-slide-up delay-400">
                <span className="relative z-10 inline-block transition-colors duration-300 group-hover:text-white">
                  Shop Now
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
          </div>
    </section>
    </div>
  )
}
