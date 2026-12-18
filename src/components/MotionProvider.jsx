"use client";

import { MotionConfig } from "framer-motion";

// Respects the visitor's OS "reduce motion" setting for every framer-motion animation.
export default function MotionProvider({ children }) {
    return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
