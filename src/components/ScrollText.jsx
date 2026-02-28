import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'react-intersection-observer';

/**
 * ScrollText component that triggers animations when it enters the viewport.
 * @param {string} text - The text to display.
 * @param {object} animation - Framer Motion animation variants or props.
 * @param {number} threshold - Intersection observer threshold (0 to 1).
 * @param {string} className - Additional CSS classes.
 * @param {boolean} isVisible - Manual visibility override (e.g. from frame index).
 */
const ScrollText = ({
    text,
    animation,
    threshold = 0.5,
    className = "",
    isVisible = true,
    isTyping = false,
    typedText = ""
}) => {
    const { ref, inView } = useInView({
        threshold,
        triggerOnce: false,
    });

    // Combine manual visibility (from frames) with viewport intersection
    const show = isVisible && inView;

    return (
        <div ref={ref} className={`w-full h-full flex items-center justify-center ${className}`}>
            <motion.h1
                initial="initial"
                animate={show ? "animate" : "initial"}
                exit="exit"
                variants={animation}
                className="text-4xl md:text-7xl font-bold text-white text-center leading-tight tracking-tighter drop-shadow-2xl"
            >
                {isTyping ? typedText : text}
                {isTyping && show && (
                    <motion.span
                        animate={{ opacity: [1, 0] }}
                        transition={{ repeat: Infinity, duration: 0.8 }}
                    >
                        |
                    </motion.span>
                )}
            </motion.h1>
        </div>
    );
};

export default ScrollText;
