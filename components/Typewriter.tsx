"use client";

import { useEffect, useState } from "react";

export default function Typewriter({ isLoaded, text, speed = 35 }) {
    const [displayed, setDisplayed] = useState("");

    useEffect(() => {
        if (!isLoaded) return;
        let i = 0;
        const interval = setInterval(() => {
            setDisplayed(text.slice(0, i + 1));
            i++;
            if (i === text.length) clearInterval(interval);
        }, speed);

        return () => clearInterval(interval);
    }, [text, speed, isLoaded]);

    return (
        <div className="relative ">
            <span>{displayed}</span>
            <span className="h-5.5 w-0.75 inline-block -mb-0.5 ml-1 bg-white disappear" />
        </div>
    );
}
