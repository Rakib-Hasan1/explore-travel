import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function Offers() {
    return (
        <div className='bg-base-300 negative'>
            <div className='w-11/12 lg:w-8/12 mx-auto py-16'>
                <div className='flex flex-col lg:flex-row items-center gap-8 border border-gray-300 rounded-lg bg-base-200'>
                    <Image src={"/images/selfie.jpg"} width={500} height={500} alt='travel-selfie' className='flex-1 rounded-t-lg lg:rounded-l-lg lg:rounded-t-none object-cover'></Image>
                    <div className='flex flex-col gap-4 text-center p-5'>
                        <h2 className='font-semibold text-3xl'>Get special offers, and more from ERT</h2>
                        <p className='text-sm'>Contact us to see secret deals prices drop the moment you sign up!</p>
                        <Link href={"/service"}>
                        <button className="max-w-xs mx-auto cursor-pointer px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-600 text-white font-semibold shadow-md transition duration-200"
                        >Explore Now
                        </button>
                        </Link>
                    </div>
                </div>
            </div>
        </div>
    )
}
