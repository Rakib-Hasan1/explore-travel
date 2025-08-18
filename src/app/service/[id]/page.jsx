"use client"
import React, { use } from 'react';
import tours from "@/data/tours.json";
import { FaClock, FaDollarSign, FaGlobe, FaMapMarkerAlt, FaStar, FaUsers } from 'react-icons/fa';
import Image from 'next/image';
import toast from 'react-hot-toast';

export default function ServiceDetailsPage({ params }) {
    const { id } = use(params);


    const specificTour = tours.find(tour => tour.id === parseInt(id));

    const handleBooking = (tour) => {
        const bookings = JSON.parse(localStorage.getItem("bookings") || "[]");

        if (bookings.find((b) => b.id === tour.id)) {
            toast.error("Already booked!");
            return;
        }

        bookings.push(tour);
        localStorage.setItem("bookings", JSON.stringify(bookings));
        toast.success("Booked Successfully");
    };

    return (
        <div className="bg-base-300 min-h-screen negative">
            {/* Hero Image */}
            <div className="relative h-96 w-full">
                <Image
                    src={specificTour.img}
                    alt={specificTour.heading}
                    width={500}
                    height={500}
                    className="object-cover w-full h-96"
                />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
                    <h1 className="text-4xl sm:text-5xl font-bold text-white text-center px-4">
                        {specificTour.heading}
                    </h1>
                </div>
            </div>

            {/* Tour Info */}
            <div className="max-w-3xl mx-auto px-4 py-12">
                {/* Location & Price */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                    <div className="flex items-center gap-2 text-gray-600 font-semibold">


                    </div>
                    <div className="text-2xl font-bold text-primary">

                    </div>
                </div>



                {/* Details Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8 text-gray-700">

                    <div className="flex items-center gap-2 font-semibold text-lg">
                        <FaMapMarkerAlt className="text-red-500" />{specificTour.location}
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-lg">
                        <FaClock className="text-blue-500" /> Duration: {specificTour.stayDuration}
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-lg">
                        <FaUsers className="text-green-500" /> Group: {specificTour.groupSize} people
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-lg">
                        <FaGlobe className="text-purple-500" /> Language: {specificTour.language}
                    </div>
                    <div className="flex items-center gap-2 font-semibold text-lg">
                        Type: <span className="font-semibold">{specificTour.tourType}</span>
                    </div>
                    <div className="flex items-center gap-2 font-bold text-lg text-primary">
                        <FaDollarSign className='text-blue-500' /> Cost: ${specificTour.packagePrice}
                    </div>
                </div>

                {/* Ratings */}
                <div className="flex items-center gap-2 text-yellow-500 mb-6 font-semibold text-lg">
                    {Array.from({ length: 5 }).map((_, i) => (
                        <FaStar
                            key={i}
                            className={i < specificTour.reviewStars ? "fill-current" : "opacity-30"}
                        />
                    ))}
                    <span className="text-gray-600">({specificTour.reviewNumber} reviews)</span>
                </div>

                {/* About Section */}
                <div className="prose prose-lg max-w-none text-gray-800">
                    <h2 className="text-2xl font-bold mb-4">About this Tour</h2>
                    <p>{specificTour.about}</p>
                </div>



                {/* CTA Button */}
                <div className="mt-8 text-center">
                    <button onClick={() => handleBooking(specificTour)} className="btn btn-primary btn-lg rounded-xl">
                        Book Now
                    </button>
                </div>
            </div>
        </div>
    );
}
