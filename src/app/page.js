import React from 'react'
import Home from './home/page'
import Banner from './components/banner'
import Features from './components/features'
import ServiceCards from './components/serviceCards'
import Offers from './components/offers'

export default function page() {
  return (
    <div>
      <Home/>
      <Banner/>
      <Features/>
      <ServiceCards/>
      <Offers/>
      
    </div>
  )
}
