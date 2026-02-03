import Image from "next/image";
import { redColor } from "../constants/themeColor";
import Typewriter from "./Typewriter";
import HeroBanner from "./HeroBanner";
import VideoTestimonials from "./VideoTestimonials";

const testimonials = [
    { duration: "0:16" },
    { duration: "0:27" },
    { duration: "0:37" },
];

const logos = [
    {
        src: "trustpilot.png",
        verticalPos: 'end'
    },
    {
        src: "amazon.png",
        verticalPos: 'end'
    },
    {
        src: "barnes&noble.png",
        verticalPos: 'center'
    },
    {
        src: "thriftbooks.png",
        verticalPos: 'end'
    }
];

const features = [
    {
        image: '/home/experts.png',
        title: "Expert Guidance, Every Step",
        text: "We provide professional editing, design, and marketing support, all under one roof. No need to cobble together services from different sources.",
    },
    {
        image: '/home/quality.png',
        title: "Quality Control",
        text: "We have a discerning eye and a commitment to excellence. We’ll help your manuscript shine and compete with the best.",
    },
    {
        image: '/home/idea.png',
        title: "Your Vision Amplified",
        text: "Our editorial team offers insightful suggestions to elevate your work, but the final call is always yours.",
    },
    {
        image: '/home/open-book.png',
        title: "Faster Path to Publication",
        text: "We streamline the process with clear communication and efficient workflows. Get your book in readers’ hands sooner.",
    },
];

const books = Array.from({ length: 8 });

const socials = ["facebook", "twitter", "instagram", "linkedin"];

export default function RedfoxLanding() {
    return (
        <main className="w-full bg-white">
            {/* HERO BANNER */}
            <section style={{ backgroundColor: redColor }} className={`w-full text-white `}>
                <HeroBanner />
            </section>

            {/* VIDEO TESTIMONIALS */}
            <section className="w-full py-20">
                <h2 className="text-center text-[49px] font-bold mb-12 text-[#a01c13]">
                    Don&apos;t Believe Us, Believe What Others Have To Say
                </h2>

                <div className="max-w-360 mx-auto">
                    <VideoTestimonials />
                </div>
            </section>

            {/* BRANDS BANNER */}
            <section className="bg-linear-to-r from-[#9b241d] via-[#842325] to-[#9b241d] py-6">
                <div className="max-w-6xl mx-auto px-6">
                    <div className="rounded-2xl py-4 px-6">
                        <div className="h-50 flex items-center justify-between gap-25">
                            {logos.map((logo) => (
                                <div
                                    key={logo.src}
                                    className={`h-14 px-6 flex items-${logo.verticalPos} justify-center rounded-lg`}
                                >
                                    <Image
                                        src={`/home/${logo.src}`}
                                        alt='image'
                                        width={160}
                                        height={60}
                                        className="object-contain scale-180 shrink-0"
                                    />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* REDFOX FINANCING */}
            <section className="w-full bg-white py-20">
                <div className="w-full bg-[#9e3c35] text-white ">
                    <h2 className="text-center text-[52px] font-bold mb-6">
                        Redfox Financing
                    </h2>
                </div>
                <div className="max-w-360 w-full mx-auto">
                    <p className="text-center text-[#a01c13] font-bold text-[40px]">
                        Have the money but feel nervous about putting it all down? Or don’t
                        have that much but want the premium plan?
                    </p>
                    <div className="text-center mt-4 font-bold text-[40px]">
                        Don’t worry, <span className="text-[#a01c13]"> REDFOX Financing </span>has got your back. and No, we dont steal
                        your royalties in exchange.
                    </div>
                    <p className="text-center mt-4 text-[#a01c13] font-bold text-[30px]">
                        Talk to our team, and we’ll show you how you can afford up to $20,000
                        in publishing plans without breaking the bank.
                    </p>
                </div>
            </section>

            <section className="w-full bg-white">
                <div className="max-w-360 mx-auto flex gap-12 px-6 items-center">
                    <div className="w-125 h-125 relative shrink-0" >
                        <Image src={'/home/slow-smooth-image.png'} alt="image" fill className="object-contain" />
                    </div>
                    <div className="w-full">
                        <h2 className="text-[61px] font-bold max-w-[90%]">
                            Slow is smooth, Smooth is <span className="text-[#a01c13]">Fast</span>
                        </h2>
                        <p className="mt-6 text-[23px] text-[#847362] max-w-160">
                            Get rid of guessing and hoping, submit your manuscript, tell us
                            what you want out of it, and leave the rest to us. You are here to
                            have a partner who gets the job done without making you vomit.
                        </p>
                    </div>
                </div>
            </section>

            {/* HERE'S HOW WE BRIDGE THE GAP */}
            <section className="w-full bg-white py-10 mt-30 border-t-2 border-b-2 max-w-360 mx-auto border-[#00000083]">
                <h2 className="text-center text-[74px] text-[#a01c13] font-bold mb-5">
                    Here’s How We Bridge The Gap
                </h2>
                <div className="max-w-360 mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 px-6">
                    {features.map((f, idx) => (
                        <div key={f.title} className={`text-center flex justify-between items-center gap-3`}>
                            <div>
                                <div className="w-18 h-18 relative mx-auto mb-6">
                                    <Image src={f.image} alt="image" fill className="object-contain" />
                                </div>
                                <h3 className="font-bold text-[21px] mb-4 text-[#a01c13]">{f.title}</h3>
                                <p className="text-[17px]">{f.text}</p>
                            </div>
                            <div className={`${idx !== features.length - 1 ? "w-0.5 h-40 bg-black/60 shrink-0" : ""}`} />
                        </div>
                    ))}
                </div>
            </section>

            {/* RECOMMENDED READS */}
            <section className="w-full bg-white mt-20">
                <h2 className="text-center text-[74px] text-[#a01c13] font-bold mb-6">
                    Recommended Reads
                </h2>
                <p className="text-center max-w-6xl text-[17px] mx-auto ">
                    Looking for your next great read? Explore our curated selection of exceptional books from our talented pool of published authors.
                </p>
                <p className="text-center max-w-5xl text-[17px] mx-auto mb-6">
                    Discover diverse voices and stories that will transport you, inspire you, and stay with you long after the last page.
                </p>
                <div className="w-full bg-[#9e3c35] text-white ">
                    <h2 className="text-center text-[52px] font-bold">
                        Redfox&apos;s Proud Publishing
                    </h2>
                </div>
                <div className="relative w-full h-135 overflow-hidden ">
                    <div className="absolute inset-0 bg-[url(/home/proud-publishing-bg.jpg)] bg-cover bg-center bg-no-repeat ">
                        <div className="absolute inset-0 bg-white/70" />
                        <div className="flex gap-6 px-6 relative z-10 max-w-360 w-full h-full overflow-hidden mx-auto items-center">
                            {books.map((_, i) => (
                                <div key={i} className="w-75 h-103.75 bg-gray-300 shrink-0" />
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <section className="w-full bg-red-800 py-16 text-white">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between px-6 gap-6">
                    <div>
                        <p className="text-sm">Get To Know About Our Latest Offers</p>
                        <h3 className="text-3xl font-bold">Join Our Community</h3>
                    </div>
                    <div className="flex w-full md:w-auto">
                        <input
                            className="px-4 py-2 text-black w-full md:w-80"
                            placeholder="Enter Email Here"
                        />
                        <button className="bg-black px-6">Send</button>
                    </div>
                </div>
            </section>

            <footer className="w-full bg-black text-white py-16">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 px-6 gap-12">
                    <div>
                        <div className="w-40 h-12 bg-gray-700 mb-6" />
                        <p className="text-sm max-w-xs">
                            Empowering authors to share their stories with the world through
                            professional publishing services and dedicated support.
                        </p>
                        <div className="flex gap-4 mt-6">
                            {socials.map((s) => (
                                <div key={s} className="w-5 h-5 bg-gray-600" />
                            ))}
                        </div>
                    </div>
                    <div>
                        <h4 className="font-semibold mb-4">Contact Us</h4>
                        <p className="text-sm">+1 (832) 810-5702</p>
                        <p className="text-sm">info@redfoxpublishers.com</p>
                        <p className="text-sm">
                            8000 Avalon Blvd, Suite 101–14,
                            <br />
                            Alpharetta, GA 30009
                        </p>
                        <button className="bg-red-700 mt-6 px-6 py-2 rounded">
                            Get Started Today
                        </button>
                    </div>
                </div>
            </footer>
        </main >
    );
}
