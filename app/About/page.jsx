import React from 'react'

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50">
      
      {/* 🌟 Hero Section */}
      <section className="relative h-[100vh] flex items-center justify-center text-center overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1470&q=80"
          alt="About Banner"
          className="absolute inset-0 w-full h-full o object-cover transform scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-200/70 to-purple-700/70"></div>

        <div className="relative z-10 px-6 text-white">
          <h1 className="text-5xl md:text-6xl font-extrabold mb-4">About Our Brand</h1>
          <p className="max-w-2xl mx-auto text-lg opacity-90">
            Redefining modern fashion — with comfort, confidence, and creativity in every stitch.
          </p>
        </div>
      </section>

      {/* 🧵 Our Story Section */}
      <section className="container mx-auto px-6 py-20 grid md:grid-cols-2 gap-10 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Story</h2>
          <p className="text-gray-600 leading-relaxed mb-6">
            Founded in 2020, <span className="font-semibold text-indigo-600">Elegance Threads</span> started as a small local boutique with a big vision — 
            to merge timeless style with everyday comfort. From humble beginnings, we’ve grown into a global brand loved for our
            attention to detail, ethical production, and unique design philosophy.
          </p>
          <p className="text-gray-600 leading-relaxed">
            Our collections are inspired by modern minimalism, celebrating individuality and confidence. 
            Every piece is crafted with care — because fashion should make you feel as good as you look.
          </p>
        </div>
        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&w=1000&q=80"
            alt="Our Story"
            className="rounded-2xl shadow-2xl"
          />
          <div className="absolute -bottom-6 -right-6 bg-gradient-to-r from-indigo-500 to-purple-500 text-white px-6 py-4 rounded-xl shadow-lg">
            <p className="font-semibold">Over 100K+ Happy Customers</p>
          </div>
        </div>
      </section>

      {/* 👩‍💼 Team Section */}
      <section className="bg-white py-20">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-12">Meet Our Team</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "John Doe",
                role: "Founder & CEO",
                img: "https://images.unsplash.com/photo-1603415526960-f7e0328c63b1?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Jane Smith",
                role: "Creative Director",
                img: "https://images.unsplash.com/photo-1552374196-c4e7ffc6e126?auto=format&fit=crop&w=600&q=80",
              },
              {
                name: "Michael Lee",
                role: "Marketing Lead",
                img: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6?auto=format&fit=crop&w=600&q=80",
              },
            ].map((member, i) => (
              <div
                key={i}
                className="group bg-white rounded-2xl shadow-md p-6 hover:shadow-2xl transition duration-300"
              >
                <div className="w-32 h-32 mx-auto rounded-full overflow-hidden mb-4">
                  <img
                    src={member.img}
                    alt={member.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                </div>
                <h3 className="text-xl font-semibold text-gray-800">{member.name}</h3>
                <p className="text-indigo-600">{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 🎯 Mission Section */}
      <section className="py-20 bg-gradient-to-r from-indigo-500 to-purple-500 text-white">
        <div className="container mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold mb-10">Our Mission & Values</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: "Sustainability",
                desc: "We prioritize eco-friendly materials and ethical production to protect our planet.",
                icon: "🌿",
              },
              {
                title: "Creativity",
                desc: "We believe in empowering individuality through innovative, expressive designs.",
                icon: "🎨",
              },
              {
                title: "Quality",
                desc: "Our garments are made to last, crafted with premium fabrics and attention to detail.",
                icon: "💎",
              },
            ].map((item, i) => (
              <div
                key={i}
                className="p-6 bg-white/10 rounded-2xl backdrop-blur-lg hover:bg-white/20 transition duration-300"
              >
                <div className="text-5xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                <p className="opacity-90 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
