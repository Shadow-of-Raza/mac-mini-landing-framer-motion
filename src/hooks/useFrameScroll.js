import { useState, useEffect } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import { preloadFrames } from '../utils/frameUtils';

/**
 * Custom hook to map scroll progress to a sequence of image frames.
 * @param {number} totalFrames - Total number of frames in the sequence (default: 120).
 * @returns {number} The current frame index (1 to totalFrames).
 */
export const useFrameScroll = (totalFrames = 120) => {
    const [currentFrame, setCurrentFrame] = useState(1);
    const { scrollYProgress } = useScroll();

    // Map scroll progress to bidirectional frame index (1 -> totalFrames -> 1)
    const frameIndex = useTransform(scrollYProgress, [0, 0.5, 1], [1, totalFrames, 1]);

    useMotionValueEvent(frameIndex, "change", (latest) => {
        const roundedFrame = Math.round(latest);
        if (roundedFrame !== currentFrame) {
            setCurrentFrame(roundedFrame);

            // Proactively preload the next few frames for smoother transitions
            preloadFrames(roundedFrame + 1, 5);
        }
    });

    return currentFrame;
};
