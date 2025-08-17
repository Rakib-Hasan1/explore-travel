import React from 'react';
import tours from "@/data/tours.json"
import Link from 'next/link';
import Image from 'next/image';

export default async function ServiceCards() {
    const limitedTours = tours.slice(0, 8);
    // console.log(tours);
    return (
        <div className='bg-base-300 negative'>
            <div className='w-11/12 mx-auto'>
                <h2 className='font-bold text-3xl text-primary text-center pt-10'>Top Tour Destination</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 py-16">
                    {limitedTours.map((tour) => (
                        <Link key={tour.id} href={`/services/${tour.id}`}>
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
                    ))}
                </div>
            </div>
        </div>
    )
}
