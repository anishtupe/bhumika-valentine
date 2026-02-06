'use client';

import { motion } from 'framer-motion';
import { useEffect, useState } from 'react';

const HeartBackground = () => {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    // Create an array of hearts with random properties
    const hearts = Array.from({ length: 20 }).map((_, i) => ({
        id: i,
        x: Math.random() * 100, // random position %
        delay: Math.random() * 5,
        duration: 5 + Math.random() * 10,
        size: 10 + Math.random() * 30,
    }));

    return (
        <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
            {hearts.map((heart) => (
                <motion.div
                    key={heart.id}
                    className="absolute text-pink-300 opacity-50"
                    initial={{ y: '110vh', x: `${heart.x}vw`, opacity: 0 }}
                    animate={{
                        y: '-10vh',
                        opacity: [0, 0.6, 0],
                    }}
                    transition={{
                        duration: heart.duration,
                        repeat: Infinity,
                        delay: heart.delay,
                        ease: 'linear',
                    }}
                    style={{
                        fontSize: `${heart.size}px`,
                    }}
                >
                    ❤️
                </motion.div>
            ))}
        </div>
    );
};

export default HeartBackground;
