"use client";
import React from "react";
import Image from "next/image";
import Link from "next/link";

const About = () => {
  return (
    <div className="py-16 negative">
      {/* Banner */}
      <div className="max-w-6xl mx-auto relative h-[300px] md:h-[450px] w-full">
        <Image
          src="/images/landmark.jpg"
          alt="Travel Banner"
          fill
          className="object-cover rounded-2xl"
        />
      </div>

      {/* Text Grid */}
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-3 gap-8 leading-relaxed text-gray-700">
        {/* Full width section */}
        <div className="md:col-span-3">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Who We Are</h2>
          <p>
            Destination Explorer is built for curious travelers who believe that every
            journey should be unique and meaningful. Our platform connects you with
            authentic destinations, cultures, and stories that go beyond the ordinary.
            We aim to inspire exploration with purpose, offering experiences that leave
            a lasting impact.
          </p>
        </div>

        {/* 1/3 column */}
        <div>
          <h2 className="text-2xl font-semibold mb-4 text-primary">Our Mission</h2>
          <p>
            Our mission is simple — make travel accessible, enjoyable, and unforgettable.
            From hidden gems to world wonders, we guide you through experiences that match
            your interests and budget, ensuring every trip becomes a personal story worth
            telling.
          </p>
        </div>

        {/* 2/3 column */}
        <div className="md:col-span-2">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Our Story</h2>
          <p>
            Founded by passionate explorers, Destination Explorer grew from the desire to
            bridge the gap between travelers and authentic experiences. We believe travel
            is not just about reaching a place, but about embracing cultures, connecting
            with people, and creating lifelong memories. Over the years, we have helped
            thousands of travelers discover not just destinations, but themselves.
          </p>
          <p className="mt-4">
            With a commitment to sustainability and responsible tourism, we partner with
            local communities to ensure every journey contributes positively to both
            travelers and the places they visit. Our team works tirelessly to curate
            meaningful travel opportunities that inspire growth and understanding.
          </p>
        </div>

        {/* Tall row-span section */}
        <div className="md:row-span-2 md:col-span-2 flex flex-col justify-center">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Why Choose Us?</h2>
          <p>
            We combine technology with human expertise to craft personalized experiences.
            Whether you seek adventure, relaxation, or cultural immersion, we ensure your
            travel is seamless from start to finish. With dedicated support, curated
            itineraries, and transparent pricing, we’ve earned the trust of explorers
            worldwide.
          </p>
          <p className="mt-4">
            By choosing us, you’re not just booking a trip — you’re joining a community
            that values authenticity, discovery, and meaningful connections.
          </p>
        </div>

        {/* Closing section full width */}
        <div className="md:col-span-3">
          <h2 className="text-2xl font-semibold mb-4 text-primary">Our Promise</h2>
          <p>
            We promise to keep exploration simple yet extraordinary. From first-time
            adventurers to seasoned travelers, Destination Explorer is your trusted
            companion for journeys that truly matter. With us, every destination becomes
            more than a place — it becomes a story that lives with you forever.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-xl text-primary">If you have any further discussion you can contact our team.</h3>
          <Link href={"/contact-us"}><button className="btn btn-outline btn-primary rounded-md mt-3">Contact our team</button></Link>
        </div>
      </div>
    </div>
  );
};

export default About;
