import React from "react";
import axios from "axios";
import Image from "next/image";
import BackButton from "./BackButton";
import Product from "../Product/Product";

export default async function Page({ params }) {
  const { productdetails } = await params;

  const { data } = await axios.get(
    `https://ecommerce.routemisr.com/api/v1/Products/${productdetails}`
  );
  const product = data.data;

  // Fetch related products from the same category
  let relatedProducts = [];
  
    
      const categoryData = await axios.get(
        `https://ecommerce.routemisr.com/api/v1/products?category=${product.category._id}`
      );
      // Filter out the current product and limit to 4 related products
      relatedProducts = categoryData.data.data;
    
  


  

  return (
    <>
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-white py-6 sm:py-12 px-4 sm:px-6 mt-24 relative">
      <BackButton />
      <div className="max-w-5xl w-full bg-white rounded-2xl sm:rounded-3xl shadow-xl overflow-hidden hover:shadow-2xl transition-shadow duration-300">
        <div className="flex flex-col lg:flex-row">
          {/* Product Image */}
          <div className="lg:w-1/2 relative group aspect-square lg:aspect-auto lg:h-auto min-h-[300px] sm:min-h-[500px]">
            <Image
              src={product.imageCover}
              alt={product.title}
              fill
              className="object-cover transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
            />
            <button className="absolute top-4 right-4 bg-white p-2 rounded-full shadow-md text-gray-500 hover:text-red-500 transition-colors z-10">
              <svg
                className="w-5 h-5 sm:w-6 sm:h-6"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                />
              </svg>
            </button>
          </div>

          {/* Product Info */}
          <div className="lg:w-1/2 p-6 sm:p-8 flex flex-col justify-between bg-slate-50 min-h-[500px] lg:min-h-auto">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-2 sm:mb-3 line-clamp-2">
                {product.title}
              </h1>
              <p className="text-xs sm:text-sm text-gray-500 mb-4">{product.slug}</p>

              <p className="text-sm sm:text-base text-gray-700 leading-relaxed mb-4 sm:mb-6 line-clamp-4 sm:line-clamp-none">
                {product.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 mb-4">
                <div>
                <span className="text-2xl sm:text-3xl block font-extrabold text-gray-900">
                  ${product.price}
                </span>
                <span className="text-[12px] sm:text-[14px]  text-gray-900 line-through">
                  ${Math.trunc(product.price)+10.99}
                </span>
                </div>
                <span className="bg-red-100 text-red-600 text-xs font-semibold px-3 py-1 rounded-full">
                  Limited Offer
                </span>
              </div>

              <p className="text-green-600 text-sm font-semibold mb-4 sm:mb-6">
                ✅ In Stock – Free Delivery
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-xl transition-all duration-300 text-sm sm:text-base">
                Buy Now
              </button>
              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-bold py-3 px-4 rounded-xl transition-all duration-300 text-sm sm:text-base">
                Add to Cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>

    {relatedProducts.length > 0 && (
      <div className="min-h-[calc(100vh-80px)] bg-gray-50 py-12 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 mb-8 text-center">
            Related Products
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {relatedProducts.map((item) => (
              <Product 
                key={item._id} 
                id={item._id} 
                title={item.title} 
                slug={item.slug} 
                price={item.price} 
                imageCover={item.imageCover} 
                description={item.description} 
              />
            ))}
          </div>
        </div>
      </div>
    )}

    </>
  );
}
