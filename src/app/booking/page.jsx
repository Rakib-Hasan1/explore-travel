"use client";
import Image from 'next/image';
import React, { useEffect, useState } from 'react'
import toast from 'react-hot-toast';

export default function BookedTour() {
    const [tour, setTour] = useState([]);

    useEffect(() => {
        const bookedTour = JSON.parse(localStorage.getItem("bookings")) || [];
        setTour(bookedTour);
    }, [])

    if (tour.length === 0) {
        return <p className='text-red-500 text-xl font-semibold text-center pt-10'>No Booked Tour Yet</p>
    }

    const handleDelete = (tour) => {
        const stored = JSON.parse(localStorage.getItem("bookings")) || [];
        const updated = stored.filter(s => s.id !== tour.id);
        localStorage.setItem("bookings", JSON.stringify(updated));
        setTour(updated);
        toast.success("Booking removed successfully!");
    }

    console.log(tour);
    return (
        <div className='bg-base-300 min-h-screen'>
            <div className='w-10/12 mx-auto py-16'>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5'>
                    {
                        tour.map(tour => {
                            return (
                                <div key={tour.id} >
                                    <div className="card bg-base-100 hover:scale-105 hover:shadow-md transition">
                                        <figure>
                                            <Image width={500} height={500} src={tour.img} alt={tour.heading} className="h-56 w-full object-cover" />
                                        </figure>
                                        <div className="card-body">
                                            <h2 className="card-title">{tour.heading}</h2>
                                            <p>{tour.location}</p>
                                            <p className="text-primary font-bold">${tour.packagePrice}</p>
                                            <button onClick={() => handleDelete(tour)} className='btn btn-error rounded-md mt-2'>Remove</button>
                                        </div>
                                    </div>
                                </div>
                            )
                        })
                    }
                </div>
            </div>
        </div>
    )
}
