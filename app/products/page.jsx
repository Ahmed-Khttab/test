// 'use client';

import axios from 'axios';
// import React, { useEffect, useState } from 'react';
import Product from './Product/Product';

export default async function Page() {

    // const [products , setProducts] = useState([]);

    
        

    
        
        const data = await axios.get('https://ecommerce.routemisr.com/api/v1/Products');
        const products = data.data.data;
        


        // fetchProducts();
        

    


  return (
    <div>
      
      <div class="min-h-screen bg-gray-50 flex items-center justify-center p-6 mt-24">
        <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 max-w-7xl w-full">
          {
            products.map((product) => (
              <Product key={product._id} id={product._id} title={product.title} slug={product.slug} price={product.price} imageCover={product.imageCover} description={product.description} />
            ) )
          }
          
          
        </div>
      </div>


    </div>
  )
}
