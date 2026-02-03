import Image from 'next/image'
import React from 'react'
import { MdEmail } from "react-icons/md";
import { FaPhoneAlt } from "react-icons/fa";

const Navbar = () => {
    const navItems = ["Home", "Services", "Blogs", "About", "Contact"];

    return (
        <div>
            <header className="w-full h-10.25 bg-black text-white ">
                <div className="max-w-360 mx-auto flex justify-end gap-6 px-6 py-2">
                    <span className='flex gap-2 items-center cursor-text'>
                        <MdEmail size={18} />
                        info@redfoxpublishers.com</span>
                    <span className='flex gap-1 items-center cursor-text'>
                        <FaPhoneAlt />
                        +1 (832) 810-5702</span>
                </div>
            </header>

            <nav className="w-full bg-white">
                <div className="max-w-360 mx-auto flex items-center justify-between px-6 py-2">
                    <div className="relative w-50 h-23">
                        <Image src='/redfox_logo.png' alt="Red fox logo" fill className="object-contain shrink-0" />
                    </div>
                    <div className="flex gap-15 items-center text-black">
                        {navItems.map((item) => (
                            <span key={item} className={`text-[17px] font-medium font-poppins hover:text-[#a01c13] transition-all duration-300 cursor-pointer`}>
                                {item}
                            </span>
                        ))}
                        <button className="bg-linear-to-r from-[#971c14] to-[#731e18] text-white px-10 py-[7px] font-semibold rounded-md cursor-pointer">
                            Request A Review
                        </button>
                    </div>
                </div>
            </nav>
        </div>
    )
}

export default Navbar