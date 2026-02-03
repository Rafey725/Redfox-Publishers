"use client"


import Image from 'next/image'
import Link from 'next/link'

import React, { useRef, useState, useEffect } from 'react'

const VideoTestimonials = () => {
    // const videoTesti = [
    //     '/video-testi/Review-1.mp4',
    //     '/video-testi/Review-2.mp4',
    //     '/video-testi/Review-3.mp4',
    // ]

    const videoTestiUrls = [
        'https://redfoxpublishers.com/wp-content/uploads/2025/09/Review-1.mp4',
        'https://redfoxpublishers.com/wp-content/uploads/2025/09/Review-2.mp4',
        'https://redfoxpublishers.com/wp-content/uploads/2025/09/Review-3.mp4'
    ]

    return (
        <div className='relative md:h-120 w-full flex justify-center items-center mt-10 sm:gap-0 px-5'>
            <div className={`w-full h-auto flex flex-col md:flex-row justify-center items-start gap-y-10 gap-x-5 lg:gap-x-10 transition-all duration-500 ease-in-out`}>
                {videoTestiUrls.map((source, idx) => {
                    return (
                        <div
                            key={idx}
                            className="relative max-w-65 w-[50%] aspect-9/16 overflow-hidden rounded-xl shadow-md"
                        >
                            <video
                                controls
                                preload="metadata"
                                playsInline
                                className="absolute inset-0 w-full h-full object-cover shrink-0"
                            >
                                <source src={source} type="video/mp4" />
                            </video>
                        </div>
                    )
                })}
            </div>
        </div >
    )
}

export default VideoTestimonials