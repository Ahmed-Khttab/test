import React from 'react'
import Hero from './1Hero/Hero'
import Cardcategory from './2CardCategory/Cardcategory'
import Cardintroduction from './CardIntroduction/Cardintroduction'
import Banner from './Banner/Banner'
import Stats from './Stats/Stats'
import Testimonials from './Testimonials/Testimonials'
import Product from '../products/Product/Product'

export default function Homepage() {
  return (
    <div className="overflow-x-hidden">
       <Hero /> 
       <Cardintroduction />
       <Stats />
       <Cardcategory />
       <Testimonials />
       <Banner />
    </div>
  )
}
