"use client";

import Link from "next/link";

export default function Footer() {
    return (
        <footer className="bg-base-200 text-base-content rounded-t-xl shadow-lg negative">
            <div className="container mx-auto px-6 py-10 flex flex-col md:flex-row justify-between items-center gap-6">

                {/* Navigation Links */}
                <nav className="flex flex-wrap justify-center md:justify-start gap-6">
                    <Link href="/" className="link link-hover hover:text-primary transition-colors">Home</Link>
                    <Link href="/service" className="link link-hover hover:text-primary transition-colors">Services</Link>
                    <Link href="/booking" className="link link-hover hover:text-primary transition-colors">Booked Services</Link>
                    <Link href="/about-us" className="link link-hover hover:text-primary transition-colors">About Us</Link>
                    <Link href="/contact-us" className="link link-hover hover:text-primary transition-colors">Contact Us</Link>
                </nav>

                {/* Social Icons */}
                <div className="flex gap-6">
                    {/* GitHub */}
                    <a href="https://github.com/Rakib-Hasan1" target="_blank" rel="noopener noreferrer"
                        className="hover:text-black transition-colors transform hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                            <path d="M12 0C5.373 0 0 5.373 0 12c0 5.302 3.438 9.8 8.205 11.387.6.113.82-.26.82-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.744.082-.729.082-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.775.419-1.305.762-1.605-2.665-.305-5.467-1.334-5.467-5.931 0-1.31.468-2.381 1.236-3.221-.124-.303-.536-1.527.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 013.003-.404c1.018.005 2.043.137 3.003.404 2.289-1.552 3.296-1.23 3.296-1.23.655 1.649.243 2.873.12 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.371.814 1.102.814 2.222v3.293c0 .32.218.694.825.576C20.565 21.796 24 17.298 24 12c0-6.627-5.373-12-12-12z" />
                        </svg>
                    </a>

                    {/* LinkedIn */}
                    <a href="https://www.linkedin.com/in/dev-mdrakib/" target="_blank" rel="noopener noreferrer"
                        className="hover:text-blue-600 transition-colors transform hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                            <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-10h3v10zm-1.5-11.25c-.966 0-1.75-.784-1.75-1.75s.784-1.75 1.75-1.75 1.75.784 1.75 1.75-.784 1.75-1.75 1.75zm13.5 11.25h-3v-5.5c0-1.379-1.121-2.5-2.5-2.5s-2.5 1.121-2.5 2.5v5.5h-3v-10h3v1.361c.586-.874 1.619-1.361 2.743-1.361 2.072 0 3.757 1.686 3.757 3.757v6.243z" />
                        </svg>
                    </a>

                    {/* Facebook */}
                    <a href="https://www.facebook.com/md.rakib.hasan.0001/" target="_blank" rel="noopener noreferrer"
                        className="hover:text-blue-800 transition-colors transform hover:scale-110">
                        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" className="fill-current">
                            <path d="M22.675 0h-21.35c-.733 0-1.325.592-1.325 1.325v21.351c0 .732.592 1.324 1.325 1.324h11.495v-9.294h-3.123v-3.622h3.123v-2.671c0-3.1 1.893-4.788 4.659-4.788 1.325 0 2.464.099 2.797.143v3.24l-1.918.001c-1.504 0-1.794.715-1.794 1.763v2.312h3.587l-.467 3.622h-3.12v9.293h6.116c.73 0 1.323-.592 1.323-1.324v-21.35c0-.733-.593-1.325-1.325-1.325z" />
                        </svg>
                    </a>
                </div>
            </div>

            {/* Divider */}
            <div className="border-t border-base-300 mt-6"></div>

            {/* Copyright */}
            <div className="py-4 text-center text-sm">
                <p>© {new Date().getFullYear()} Explore Travel Destination Ltd. All rights reserved.</p>
            </div>
        </footer>
    );
}
