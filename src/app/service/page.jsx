"use client";
import React, { useState } from 'react';
import tours from "@/data/tours.json";
import Link from 'next/link';
import Image from 'next/image';

export default function ServicePage() {
  const [searchText, setSearchText] = useState("");

  // console.log(searchText);

  const filteredTours = searchText ? tours.filter(tour => tour.heading.toLowerCase().includes(searchText.toLowerCase() || tour.location.toLowerCase().includes(searchText.toLowerCase()))) : tours;


  return (
    <div className='bg-base-300 min-h-screen negative'>
      <div className='w-11/12 mx-auto py-16'>
        <h2 className='font-bold text-3xl text-primary text-center'>All Destinations & Packages</h2>
        <div className='flex justify-center pt-4 lg:pt-8 max-w-2xl mx-auto'>
          <input onChange={(e) => setSearchText(e.target.value)} type="text" name="search" placeholder='Find your next adventure…' value={searchText} className="border border-gray-300 rounded-2xl px-4 py-3 bg-base-200 w-full shadow-md placeholder:text-center placeholder:font-semibold placeholder:text-lg" />
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
          {filteredTours.length > 0 ? (
            filteredTours.map((tour) => (
              <Link key={tour.id} href={`/service/${tour.id}`}>
                <div className="card bg-base-100 hover:scale-105 hover:shadow-md transition">
                  <figure>
                    <Image width={500} height={500} src={tour.img} alt={tour.heading} className="h-56 w-full object-cover" />
                  </figure>
                  <div className="card-body">
                    <h2 className="card-title">{tour.heading}</h2>
                    <p>{tour.location}</p>
                    <p className="text-primary font-bold">${tour.packagePrice}</p>
                  </div>
                </div>
              </Link>
            ))
          ) : (<p className="text-center text-red-500 font-semibold text-xl col-span-full">No tours found. Try a different search.</p>)}
        </div>
      </div>
    </div>
  )
}
