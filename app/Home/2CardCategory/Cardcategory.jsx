"use client";
import React, { useEffect, useRef, useState } from 'react'

export default function Cardcategory() {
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

  const categories = [
    {
      title: "Men's Wear",
      img: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=687&q=80",
      gradient: "from-blue-900/70 to-blue-700/70"
    },
    {
      title: "Women's Wear",
      img: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=686&q=80",
      gradient: "from-pink-900/70 to-pink-700/70"
    },
    {
      title: "Kids' Wear",
      img: "https://images.unsplash.com/photo-1600189261867-30e5ffe7b8da?auto=format&fit=crop&w=687&q=80",
      gradient: "from-yellow-900/70 to-yellow-700/70"
    },
    {
      title: "Accessories",
      img: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=1470&q=80",
      gradient: "from-purple-900/70 to-purple-700/70"
    },
  ];

  return (
    <div>
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl md:text-5xl p-6 font-extrabold mb-12 text-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent animate-fade-in">
          Shop by Category
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {categories.map((item, index) => (
            <div
              key={item.title}
              ref={(el) => (cardRefs.current[index] = el)}
              className={`group relative rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 cursor-pointer h-[350px] transform ${
                visibleCards[index] 
                  ? 'opacity-100 translate-y-0 scale-100' 
                  : 'opacity-0 translate-y-10 scale-95'
              }`}
              style={{ transitionDelay: `${index * 100}ms` }}
            >
              <div className="absolute inset-0">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover transform group-hover:scale-125 transition duration-700"
                />
              </div>
              
              <div className={`absolute inset-0 bg-gradient-to-t ${item.gradient} via-transparent to-transparent opacity-70 group-hover:opacity-90 transition duration-500`}></div>

              {/* Animated border on hover */}
              <div className="absolute inset-0 border-2 border-white/0 group-hover:border-white/30 rounded-2xl transition-all duration-500"></div>

              <div className="absolute bottom-0 left-0 right-0 p-6 text-center text-white transform group-hover:translate-y-[-5px] transition-transform duration-300">
                <h3 className="text-xl md:text-2xl font-semibold mb-3 transform group-hover:scale-105 transition-transform duration-300">
                  {item.title}
                </h3>
                <button className="group/btn relative px-6 py-2.5 bg-white text-indigo-600 rounded-full font-semibold overflow-hidden transition-all duration-300 hover:shadow-xl hover:scale-105">
                  <span className="relative z-10 inline-block transition-colors duration-300 group-hover/btn:text-white">
                    Shop Now
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-500 opacity-0 group-hover/btn:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>

              {/* Shine effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
            </div>
          ))}
        </div>
      </section>
    </div>
  )
}
