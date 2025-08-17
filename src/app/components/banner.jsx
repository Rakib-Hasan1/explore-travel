'use client';

import React from 'react'
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

export default function Banner() {
  return (
    <div>
      <Swiper
        modules={[Navigation, Pagination]}
        spaceBetween={50}
        slidesPerView={1}
        navigation
        pagination={{ clickable: true }}
        onSlideChange={() => console.log('slide change')}
        onSwiper={(swiper) => console.log(swiper)}
      >
        <SwiperSlide>
          <img src="/images/thailand.jpg" alt="banner-image" className='w-full h-[80vh] object-cover object-center' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/blue-villa.jpg" alt="banner-image" className='w-full h-[80vh] object-cover object-center' />
        </SwiperSlide>
        <SwiperSlide>
          <img src="/images/landmark.jpg" alt="banner-image" className='w-full h-[80vh] object-cover object-center' />
        </SwiperSlide>
      </Swiper>
      {/* <div class="swiper">
        <div class="swiper-wrapper">
          <div class="swiper-pagination">
            <img src="/images/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand.jpg" alt="" />
          </div>
          <div class="swiper-pagination">
            <img src="/images/beautiful-girl-standing-boat-looking-mountains-ratchaprapha-dam-khao-sok-national-park-surat-thani-province-thailand.jpg" alt="" />          </div>
        </div>
      </div> */}
    </div>
  )
}
