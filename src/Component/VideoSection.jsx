import React, { useState } from 'react'
import videoImg from "../assets/video-img.jpg";
import { Form } from 'lucide-react';
import { Play, X } from 'lucide-react';
const VideoSection = () => {
    const [showVideo, setShowVideo] = useState(false);
    return (
        <section className="flex justify-center items-center px-4 sm:py-20 py-16 bg-white">
            <div className="relative w-full max-w-7xl head-reveal">


                {/* image container */}
                <img
                    src={videoImg}
                    alt="BMW Cars"
                    className="w-full h-75 sm:h-112.5 rounded-xl object-cover shadow-lg"
                />

                {/* button */}
                <button className='absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 cursor-pointer z-10' onClick={() => setShowVideo(true)} >
                    <span className='relative flex justify-center items-center w-20 h-20 rounded-full bg-white bg-opacity-70 shadow-xl'>
                        <span className='absolute inset-0 w-28 h-28 m-auto bg-white/50 rounded-full -z-10 animate-ping'></span>
                        <span className='absolute inset-0 w-32 h-32 m-auto bg-white/50 rounded-full delay-100 -z-10 animate-ping'></span>
                        <Play className='text-red-500 w-8 h-8' />
                    </span>
                </button>
                {/* video model */}
                {showVideo && (
                    <div className='fixed inset-0 bg-black bg-opacity-10 z-50 flex items-center justify-center px-4'>
                        <div className='relative w-full max-w-3xl'>
                            <button
                                className="absolute -top-10 right-0 bg-black/70 text-white p-2 rounded-full hover:bg-red-500 transition"
                                onClick={() => setShowVideo(false)}
                            >
                                <X className="w-6 h-6 cursor-pointer" />
                            </button>
                            <div className='aspect-video w-full'>
                                <iframe width="560" height="315"
                                    src="https://www.youtube.com/embed/tSGW7Hb3X3s?si=mgL9dYQLHd8PV6dw"
                                    title="YouTube video player"
                                    frameborder="0" allow="accelerometer;
                                  autoplay; clipboard-write; encrypted-media;
                                   gyroscope;
                                  picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin"
                                    allowfullscreen className='rounded-lg w-full h-full'></iframe>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </section>
    )
}

export default VideoSection