"use client";
import React from "react";
import Link from "next/link";

export default function error({ error, reset }) {
    console.error(error);

    return (
        <div className="flex flex-col items-center justify-center h-screen bg-base-200 px-4 text-center">
            <h1 className="text-4xl font-bold text-primary mb-4">Something went wrong!</h1>
            <p className="text-gray-700 mb-6">{error.message}</p>
            <div className="space-x-4">
                <button
                    onClick={() => reset()}
                    className="btn btn-primary rounded-md"
                >
                    Try Again
                </button>
                <Link
                    href="/"
                    className="btn btn-active rounded-md"
                >
                    Go Home
                </Link>
            </div>
        </div>
    );
}
