'use client';

import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { useEffect } from 'react';

const Celebration = () => {
    useEffect(() => {
        // Trigger confetti on mount
        const duration = 5 * 1000;
        const animationEnd = Date.now() + duration;
        const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

        const randomInRange = (min: number, max: number) => {
            return Math.random() * (max - min) + min;
        };

        const interval: any = setInterval(function () {
            const timeLeft = animationEnd - Date.now();

            if (timeLeft <= 0) {
                return clearInterval(interval);
            }

            const particleCount = 50 * (timeLeft / duration);
            // since particles fall down, start a bit higher than random
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 },
            });
            confetti({
                ...defaults,
                particleCount,
                origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 },
            });
        }, 250);

        return () => clearInterval(interval);
    }, []);

    return (
        <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-12 text-center max-w-2xl mx-4 border border-white/50 bg-white/40 backdrop-blur-lg shadow-2xl rounded-3xl z-20"
        >
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-pink-600 drop-shadow-md">
                Yay! 💖
            </h1>
            <p className="text-2xl md:text-4xl text-pink-800 font-medium leading-relaxed">
                I’m so happy, Bhumika! 🥰
                <br />
                <span className="text-xl mt-4 block text-pink-700">
                    Can't wait to celebrate with you.
                </span>
            </p>
        </motion.div>
    );
};

export default Celebration;
