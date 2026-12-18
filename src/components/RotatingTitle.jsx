"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function RotatingTitle({ items, interval = 2600 }) {
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const id = setInterval(() => setIndex((i) => (i + 1) % items.length), interval);
        return () => clearInterval(id);
    }, [items.length, interval]);

    return (
        <span className="relative inline-flex items-center overflow-hidden h-full align-top">
            <AnimatePresence mode="wait" initial={false}>
                <motion.span
                    key={items[index]}
                    initial={{ y: "100%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: "-100%", opacity: 0 }}
                    transition={{ duration: 0.35, ease: "easeOut" }}
                    className="inline-block"
                >
                    {items[index]}
                </motion.span>
            </AnimatePresence>
            <span className="ml-1 w-[3px] h-7 md:h-8 bg-blue-600 animate-pulse" aria-hidden="true" />
        </span>
    );
}
