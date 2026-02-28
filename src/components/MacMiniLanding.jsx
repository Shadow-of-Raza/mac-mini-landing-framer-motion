import React, { useMemo, useEffect, useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { useFrameScroll } from '../hooks/useFrameScroll';
import { getFramePath, preloadFrames } from '../utils/frameUtils';
import ScrollText from './ScrollText';

const MacMiniLanding = () => {
    const totalFrames = 120;
    const currentFrame = useFrameScroll(totalFrames);
    const { scrollYProgress } = useScroll();

    // Parallax scale effect for the background image
    const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.1]);

    // Calculate normalized progress (0-100) across the full bidirectional path
    const progress = Math.round(scrollYProgress.get() * 100);

    // Buffer frames around current index
    useEffect(() => {
        preloadFrames(currentFrame, 10);
    }, [currentFrame]);

    // Define story points based on scroll progress (0 to 1)
    const storyPoints = [
        {
            id: 'point1',
            text: "Mac Mini. Power Packed.",
            range: [0, 0.12],
            animation: {
                initial: { opacity: 0, scale: 0.8 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 1.2 },
            }
        },
        {
            id: 'point2',
            text: "M2 Chip. Insane Speed.",
            range: [0.13, 0.25],
            animation: {
                initial: { opacity: 0, y: 50, filter: "blur(10px)" },
                animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                exit: { opacity: 0, y: -50, filter: "blur(10px)" },
            }
        },
        {
            id: 'point3',
            text: "Compact Design. Zero Compromise.",
            range: [0.26, 0.38],
            animation: {
                initial: { opacity: 0, rotate: -10, scale: 0.5 },
                animate: { opacity: 1, rotate: 0, scale: 1 },
                exit: { opacity: 0, rotate: 10, scale: 1.5 },
            }
        },
        {
            id: 'point4',
            text: "Your Next Workstation.",
            range: [0.39, 0.5],
            animation: {
                initial: { opacity: 0, scale: 0.9 },
                animate: { opacity: 1, scale: 1, transition: { duration: 0.8 } },
                exit: { opacity: 0 },
            },
            isTyping: true
        },
        {
            id: 'point5',
            text: "Connectivity. All the ports you need.",
            range: [0.51, 0.63],
            animation: {
                initial: { opacity: 0, x: -100 },
                animate: { opacity: 1, x: 0 },
                exit: { opacity: 0, x: 100 },
            }
        },
        {
            id: 'point6',
            text: "Silent Performance. Cool under pressure.",
            range: [0.64, 0.76],
            animation: {
                initial: { opacity: 0, y: 100 },
                animate: { opacity: 1, y: 0 },
                exit: { opacity: 0, y: -100 },
            }
        },
        {
            id: 'point7',
            text: "Mac Mini. Small. Mighty.",
            range: [0.77, 0.89],
            animation: {
                initial: { opacity: 0, scale: 2 },
                animate: { opacity: 1, scale: 1 },
                exit: { opacity: 0, scale: 0.1 },
            }
        },
        {
            id: 'point8',
            text: "Designed for the Future.",
            range: [0.9, 1.0],
            animation: {
                initial: { opacity: 0, rotateY: 90 },
                animate: { opacity: 1, rotateY: 0 },
                exit: { opacity: 0, rotateY: -90 },
            }
        }
    ];

    // We use scrollYProgress directly for story point logic now
    const currentScroll = scrollYProgress.get();
    const activePoint = storyPoints.find(p => currentScroll >= p.range[0] && currentScroll <= p.range[1]);

    // Typing animation simulation for the last point
    const [typedText, setTypedText] = useState("");
    useEffect(() => {
        if (activePoint?.isTyping) {
            let i = 0;
            const fullText = activePoint.text;
            setTypedText("");
            const timer = setInterval(() => {
                setTypedText(fullText.slice(0, i + 1));
                i++;
                if (i >= fullText.length) clearInterval(timer);
            }, 50);
            return () => clearInterval(timer);
        }
    }, [activePoint?.id]);

    const framePath = useMemo(() => getFramePath(currentFrame), [currentFrame]);

    return (
        <div className="relative w-full h-full">
            {/* Skip to content for accessibility */}
            <a
                href="#main-cta"
                className="fixed top-4 left-4 z-50 bg-white text-black px-4 py-2 rounded-md font-bold opacity-0 focus:opacity-100 transition-opacity"
            >
                Skip to Specs
            </a>

            {/* Fixed Background Frame Image with Parallax */}
            <motion.div
                style={{ scale: bgScale }}
                className="fixed inset-0 w-full h-full bg-black overflow-hidden pointer-events-none"
            >
                <img
                    src={framePath}
                    alt={`Mac Mini Frame ${currentFrame}`}
                    className="w-full h-full object-cover md:object-contain transition-opacity duration-150"
                    onError={(e) => {
                        e.target.style.display = 'none';
                    }}
                />
                <div className="absolute inset-0 bg-black/20" />
            </motion.div>

            {/* Story Content Overlay using ScrollText */}
            <div className="fixed inset-0 pointer-events-none z-10">
                <AnimatePresence mode="wait">
                    {activePoint && (
                        <ScrollText
                            key={activePoint.id}
                            text={activePoint.text}
                            animation={activePoint.animation}
                            isVisible={true}
                            isTyping={activePoint.isTyping}
                            typedText={typedText}
                            className={activePoint.id === 'point2' ? 'items-end pb-24' : activePoint.id === 'point3' ? 'items-start md:p-24' : ''}
                        />
                    )}
                </AnimatePresence>
            </div>

            {/* Progress Indicator */}
            <div className="fixed bottom-10 left-10 z-20 flex flex-col items-start space-y-2">
                <div className="w-32 h-1 bg-white/20 rounded-full overflow-hidden">
                    <motion.div
                        className="h-full bg-white"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                        transition={{ type: "spring", bounce: 0, duration: 0.1 }}
                    />
                </div>
                <span className="text-white/50 text-xs font-mono uppercase tracking-widest">
                    Scroll Progress: {progress}%
                </span>
            </div>

            <div className="fixed top-10 right-10 z-20 text-white/30 text-[10px] font-mono">
                FRAME_{String(currentFrame).padStart(3, '0')}
            </div>
        </div>
    );
};

export default MacMiniLanding;
