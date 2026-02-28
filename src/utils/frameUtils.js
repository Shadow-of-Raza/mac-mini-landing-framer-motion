/**
 * Generates the zero-padded image path for a given frame number.
 * @param {number} frame - The frame number (1-120).
 * @returns {string} The formatted image path.
 */
export const getFramePath = (frame) => {
    const paddedFrame = String(frame).padStart(3, '0');
    return `/src/assets/frames/ezgif-frame-${paddedFrame}.png`;
};

/**
 * Preloads a range of frames to ensure smooth animation.
 * @param {number} currentFrame - The current frame index.
 * @param {number} range - How many frames to preload in both directions.
 */
export const preloadFrames = (currentFrame, range = 10) => {
    if (typeof window === 'undefined') return;

    const start = Math.max(1, currentFrame - range);
    const end = Math.min(120, currentFrame + range);

    for (let i = start; i <= end; i++) {
        const img = new Image();
        img.src = getFramePath(i);
    }
};
