'use client';
import Buttonhover from '../../Componend/ButtonHover/Buttonhover';
import axios from 'axios';
import React from 'react';
import { useRouter } from 'next/navigation';

export default function Product({id , title , slug , price , imageCover , description}) {

    const router = useRouter();

    function handleClick() {
        router.push(`/products/${id}`);
    }

  return (
    <div>

        <div class="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden max-w-sm w-full border border-gray-100">
  <div class="relative group" onClick={handleClick}>
    <img src={imageCover}
         alt="Product image" 
         class="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
         onClick={handleClick} />
    
        <span class="absolute top-3 left-3 bg-gradient-to-r from-red-500 to-pink-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          SALE
        </span>
    
    <button class="absolute top-3 right-3 bg-white/90 backdrop-blur-sm p-2 rounded-full shadow hover:bg-white transition-colors duration-300">
      <svg class="w-5 h-5 text-gray-700 hover:text-red-500 transition-colors duration-200" 
           viewBox="0 0 24 24" 
           fill="none" 
           xmlns="http://www.w3.org/2000/svg">
        <path d="M15.7 4C18.87 4 21 6.98 21 9.76C21 15.39 12.16 20 12 20C11.84 20 3 15.39 3 9.76C3 6.98 5.13 4 8.3 4C10.12 4 11.31 4.91 12 5.71C12.69 4.91 13.88 4 15.7 4Z" 
              stroke="currentColor" 
              stroke-width="2" 
              stroke-linecap="round" 
              stroke-linejoin="round" />
      </svg>
    </button>
  </div>

  <div class="p-5" >
    <h2 onClick={handleClick} class="text-lg font-semibold text-gray-900 mb-1 line-clamp-1">{title}</h2>
    <p onClick={handleClick} class="text-sm text-gray-500 line-clamp-1 mb-3">{slug}</p>
    
    <div onClick={handleClick} class="flex items-center justify-between mb-2">
      <div class="flex items-center space-x-1 text-yellow-400">
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star"></i>
        <i class="fas fa-star-half-alt"></i>
      </div>
      <span class="text-gray-600 text-sm">(4.5/5)</span>
    </div>
    
    <div class="mb-3" onClick={handleClick}>
      <p class="text-xl font-bold text-green-600">${price}</p>
      <p class="text-sm text-gray-400 line-through">${(Math.trunc(price)+10.99)}</p>
    </div>
    
    <p class="text-gray-600 text-sm mb-4 line-clamp-1" onClick={handleClick}>
      {description}
    </p>
    
    <div class="flex items-center justify-between text-sm text-gray-500 mb-4" onClick={handleClick}>
      <div class="flex items-center">
        <i class="fas fa-truck text-blue-500 mr-1"></i> Free Shipping
      </div>
      <div class="flex items-center">
        <i class="fas fa-clock text-blue-500 mr-1"></i> In Stock
      </div>
    </div>
    
    <div class="flex space-x-2">
      {/* <button class="flex-1 bg-gradient-to-r from-blue-600 to-indigo-500 text-white py-2.5 px-4 rounded-full font-semibold hover:from-blue-700 hover:to-indigo-600 transition-all duration-200 shadow-md">
        Add to Cart
      </button> */}
      <Buttonhover className={'w-40 h-12 bg-blue-600 text-white '} text={"Add To Card"} icon={<i class="fa-solid fa-cart-shopping"></i>} />
      {/* <button class="bg-gray-100 text-gray-800 py-2.5 px-4 rounded-full font-semibold hover:bg-gray-200 transition-colors duration-200">
        Quick View
      </button> */}
      <Buttonhover className={'w-20 h-12 bg-gray-100 text-black '}  text={"Quick View"} icon={<i class="fa-solid fa-eye"></i>}/>
    </div>
  </div>
</div>


    </div>
  )
}
