'use client'

import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import Typewriter from './Typewriter'

const HeroBanner = () => {
    const [isAnimated, setIsAnimated] = useState(false)
    useEffect(() => {
        const onLoad = () => {
            document.documentElement.classList.add('page-loaded')
        }
        if (document.readyState === 'complete') onLoad()
        else window.addEventListener('load', onLoad)

        return () => window.removeEventListener('load', onLoad)
    }, [])

    useEffect(() => {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        const onEnd = () => setIsAnimated(true);

        hero.addEventListener('animationend', onEnd)
        return () => hero.removeEventListener('animatedend', onEnd)
    }, [])


    return (
        <div className="relative py-12 md:py-20 px-4 md:px-6 bg-[#a01c13]" >
            {/* Content */}
            <div className="hero flex flex-col md:flex-row gap-y-5 justify-center md:justify-between gap-x-5 items-center max-w-350 mx-auto">
                <div className="landing-content landing-content-text text-center md:text-start ">
                    <div className="relative w-120 h-116 mascot">
                        <Image src='/home/mascot.png' alt="Red fox mascot" fill className="object-contain shrink-0" />
                    </div>
                </div>

                <div className="landing-content landing-content-form lg:col-span-5">
                    <h1 className="text-[66px] font-bold leading-tight w-full">
                        <div>A publishing company</div>
                        <div>who actually gives a
                            <div>
                                <span className="text-[#ff8e8e] font-semibold">f</span>
                                <div className="relative w-17.5 h-17.5 inline-block">
                                    <Image src={'/home/fu_k_blur.png'} alt="image" fill className="object-contain mt-1.5" />
                                </div>
                                <span className="text-[#ff8e8e] font-semibold">k</span>{' '}
                                about authors
                            </div>
                        </div>
                    </h1>
                    <div className="mt-6 text-[25px] typewriter max-w-3xl w-3xl">
                        <Typewriter
                            isLoaded={isAnimated}
                            text={'You are not here to confuse your publishing with a high investment hobby. You are here to pick a path that serves your interests first. For that, you need a partner who gives a damn about you.'}
                            speed={80}
                        />
                    </div>
                </div>
            </div>
        </div >
    )
}

export default HeroBanner