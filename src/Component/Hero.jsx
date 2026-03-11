import React, { useEffect } from 'react'
import { MapPin, Calendar, Clock, Search } from "lucide-react";
// Scroll Reveal
import ScrollReveal from 'scrollreveal'
const Hero = () => {

 useEffect(() => {
  ScrollReveal().reveal(".hero-reveal", {
    distance: "50px",
    easing: "ease-in-out",
    duration: 1000,
    origin: "left",
    reset: false,
  });
}, []);

useEffect(() => {
  ScrollReveal().reveal(".head-reveal", {
    scale: 0.85,
    distance: "0px",
    easing: "ease-in-out",
    duration: 1500,
    reset: false,
  });
}, []);

useEffect(() => {
  ScrollReveal().reveal(".reveal-y", {
    distance: "100px",
    easing: "ease-in-out",
    duration: 1500,
    origin: "bottom",
    interval:200,
    reset: false,
  });
}, []);
    return (
        <section className='bg-linear-to-br from-blue-500 to-blue-700 text-white sm:py-28 py-16 text-center px-4'>
            <h1 className='text-4xl sm:text-5xl font-bold mb-4 hero-reveal'>Find Your Perfect <span className='text-yellow-400'>Rental Car</span></h1>
            <p className='text-lg sm:text-xl mb-12 text-gray-200 hero-reveal'>Discover Amazing Deals On Quality Vehicles. Book Now And Drive Away With Confidence.</p>

            <div className='bg-white rounded-xl shadow-lg p-4 sm:p-6 max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-5 gap-4 items-end text-black hero-reveal'>


                {/* Pickup Location */}
                <div className=''>
                    <label className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                        <MapPin className="w-5 h-4 " />
                        <span>Pickup Location</span>
                    </label>
                    <select className="w-full p-2 border-gray-300 rounded cursor-pointer">
                        <option disabled>Select City</option>
                        <option>New York</option>
                        <option>Delhi</option>
                        <option>Noida</option>
                        <option>Phoenix</option>
                    </select>
                </div>

                {/* Pickup Date */}
                <div className=''>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2'>
                        <Calendar className='w-5 h-5' /> <span>Pickup Date</span>
                    </label>
                    <input type="date" className='w-full p-2 border border-gray-300 rounded cursor-pointer' />
                </div>

                {/* Pickup Time */}
                <div>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2' >
                        <Clock className='w-5 h-5' /> <span>Pickup Time</span>
                    </label>
                    <input className='w-full p-2 border border-gray-300 rounded cursor-pointer' type="time" />
                </div>

                {/* Return Date */}

                <div>
                    <label className='flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2' >
                        <Calendar className='w-5 h-5' /> <span>Return Date </span>
                    </label>
                    <input className='w-full p-2 border border-gray-300 rounded cursor-pointer' type="date" />
                </div>


                {/* Button */}
                <div>
                    <button className='flex items-center justify-center gap-2 w-full cursor-pointer
     bg-blue-500 text-white p-2 rounded hover:bg-blue-700 transition duration-300'>
                        <Search className='w-5 h-5' /> <span>Search Cars</span>
                    </button>
                </div>
            </div>
            {/* Stats */}
            <div className='mt-16 max-w-4xl mx-auto grid grid-cols-2 sm:grid-cols-4 gap-8  text-white hero-reveal'>
                <div>
                    <h2 className='sm:text-4xl text-3xl font-bold'>500+</h2>
                    <p className='sm:text-lg text-gray-200'>Premium Cars</p>
                </div>
                 <div>
                    <h2 className='sm:text-4xl text-3xl font-bold'>100+</h2>
                    <p  className='sm:text-lg text-gray-200'>Locations</p>
                </div>
                 <div>
                    <h2 className='sm:text-4xl text-3xl font-bold'>24/7</h2>
                    <p  className='sm:text-lg text-gray-200'>Support Cars</p>
                </div>
                <div>
                    <h2 className='sm:text-4xl text-3xl font-bold'>100%</h2>
                    <p  className='sm:text-lg text-gray-200'>Satisfaction</p>
                </div>
            </div>
        </section>
    )
}

export default Hero