"use client";
import React, { useEffect, useRef, useState } from 'react'

export default function Cardintroduction() {
  const [visibleCards, setVisibleCards] = useState({});
  const cardRefs = useRef({});

  useEffect(() => {
    const observers = [];
    
    Object.keys(cardRefs.current).forEach((key) => {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setVisibleCards((prev) => ({ ...prev, [key]: true }));
            }
          });
        },
        { threshold: 0.1 }
      );
      
      if (cardRefs.current[key]) {
        observer.observe(cardRefs.current[key]);
        observers.push(observer);
      }
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  return (
    <>
      <h1 className="text-4xl md:text-5xl font-extrabold mb-10 text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent mt-12 animate-fade-in">
        Explore Our Latest Collections
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 p-4 bg-white">
        
        {/* Left Large Card */}
        <div 
          ref={(el) => (cardRefs.current['large'] = el)}
          className={`relative group rounded-2xl overflow-hidden shadow-2xl h-[500px] cursor-pointer transform transition-all duration-700 ${
            visibleCards['large'] ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'
          }`}
        >
          <img
            src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000"
            alt="Fashion Collection"
            className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-black/40 via-black/30 to-transparent group-hover:from-black/50 group-hover:via-black/40 transition duration-500"></div>
          <div className="absolute bottom-8 left-8 text-white z-10 transform group-hover:translate-y-[-5px] transition-transform duration-300">
            <h2 className="text-3xl md:text-4xl font-bold mb-2 transform group-hover:scale-105 transition-transform duration-300">
              New Season Arrivals
            </h2>
            <p className="text-lg opacity-90 mb-4">Discover the latest in fashion & style</p>
            <button className="group/btn relative px-6 py-2.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-lg hover:scale-105">
              <span className="relative z-10">Shop Now</span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
            </button>
          </div>
          {/* Shine effect */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
        </div>

        {/* Right Column with Two Cards */}
        <div className="flex flex-col gap-4 md:gap-6">
          
          {/* Top Small Card */}
          <div 
            ref={(el) => (cardRefs.current['top'] = el)}
            className={`relative group rounded-2xl overflow-hidden shadow-xl h-[240px] cursor-pointer transform transition-all duration-700 ${
              visibleCards['top'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1568602471122-7832951cc4c5?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&fm=jpg&q=60&w=3000"
              alt="Men's Fashion"
              className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-purple-900/60 via-purple-900/40 to-transparent group-hover:from-purple-900/70 transition duration-500"></div>
            <div className="absolute bottom-5 left-5 text-white transform group-hover:translate-y-[-3px] transition-transform duration-300">
              <h3 className="text-2xl font-semibold mb-1">Men's Fashion</h3>
              <p className="text-sm opacity-90">Smart, casual & classy wear</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </div>

          {/* Bottom Small Card */}
          <div 
            ref={(el) => (cardRefs.current['bottom'] = el)}
            className={`relative group rounded-2xl overflow-hidden shadow-xl h-[240px] cursor-pointer transform transition-all duration-700 ${
              visibleCards['bottom'] ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
            }`}
          >
            <img
              src="https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80"
              alt="Women's Fashion"
              className="w-full h-full object-cover transform group-hover:scale-110 transition duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-indigo-900/60 via-indigo-900/40 to-transparent group-hover:from-indigo-900/70 transition duration-500"></div>
            <div className="absolute bottom-5 left-5 text-white transform group-hover:translate-y-[-3px] transition-transform duration-300">
              <h3 className="text-2xl font-semibold mb-1">Women's Fashion</h3>
              <p className="text-sm opacity-90">Elegant and trendy styles</p>
            </div>
            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
          </div>
        </div>
      </div>
    </>
  )
}
