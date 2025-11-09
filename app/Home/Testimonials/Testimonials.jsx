"use client";
import React, { useEffect, useRef, useState } from "react";

export default function Testimonials() {
  const [visibleCards, setVisibleCards] = useState({});
  const cardRefs = useRef({});

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "Fashion Enthusiast",
      image:
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop",
      text: "The quality and style exceeded my expectations! The delivery was super fast and the customer service was amazing.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Style Blogger",
      image:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop",
      text: "I've found my go-to fashion brand. Every piece is thoughtfully designed and the fit is perfect every time.",
      rating: 5,
    },
    {
      name: "Emily Rodriguez",
      role: "Influencer",
      image:
        "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop",
      text: "Absolutely love the new collection! The materials are premium and the designs are trendy. Highly recommended!",
      rating: 5,
    },
  ];

  // Scroll animation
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
        { threshold: 0.2 }
      );

      if (cardRefs.current[key]) {
        observer.observe(cardRefs.current[key]);
        observers.push(observer);
      }
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <section className="relative py-20 md:py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-extrabold mb-4 text-gray-900">
            What Our Customers Say
          </h2>
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            Real reviews from real customers who love our products
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <div
              key={i}
              ref={(el) => (cardRefs.current[i] = el)}
              className={`relative bg-white rounded-3xl p-8 shadow-md border border-gray-100 transition-all duration-500 ${
                visibleCards[i]
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-10"
              } hover:shadow-xl hover:-translate-y-2 hover:bg-gray-50`}
              style={{ transitionDelay: `${i * 150}ms` }}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(t.rating)].map((_, i) => (
                  <span key={i} className="text-yellow-400 text-lg">
                    ★
                  </span>
                ))}
              </div>

              {/* Text */}
              <p className="text-gray-700 text-lg mb-6 leading-relaxed italic">
                {t.text}
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-16 h-16 rounded-full object-cover shadow-sm"
                />
                <div>
                  <h4 className="font-semibold text-gray-900">{t.name}</h4>
                  <p className="text-sm text-gray-500">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
