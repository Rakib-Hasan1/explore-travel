"use client";
import React from "react";
import { FaSpinner } from "react-icons/fa";

const loading = () => {
    return (
        <div className="flex flex-col items-center justify-center h-screen bg-base-200">
            {/* Rotating Icon */}
            <FaSpinner className="text-4xl text-primary animate-spin mb-4" />

            {/* Loading Text */}
            <p className="text-xl font-medium text-gray-700">
                Loading Destinations...
            </p>
        </div>
    );
};

export default loading;