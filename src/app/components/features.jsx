"use client";
import { FaGlobeAmericas, FaRegSmileBeam, FaGem, FaAward } from "react-icons/fa";

export default function Features() {
    return (
        <section className="py-16 bg-base-100 negative">
            <div className="flex flex-col lg:flex-row justify-center gap-7 px-4">
                <h2 className="flex gap-2 items-center font-semibold text-2xl"><FaGlobeAmericas className="text-4xl text-primary" />Ultimate Flexibility</h2>
                <h2 className="flex gap-2 items-center font-semibold text-2xl"><FaRegSmileBeam className="text-4xl text-primary" />Memorable Experiences</h2>
                <h2 className="flex gap-2 items-center font-semibold text-2xl"><FaGem className="text-4xl text-primary" />Quality at Our Core</h2>
                <h2 className="flex gap-2 items-center font-semibold text-2xl"><FaAward className="text-4xl text-primary" />Award-Winning Support</h2>
            </div>
        </section>
    );
}
