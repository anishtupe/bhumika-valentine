'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils'; // Make sure utils is created

interface QuestionCardProps {
    onAccept: () => void;
}

const QuestionCard = ({ onAccept }: QuestionCardProps) => {
    const [noBtnPosition, setNoBtnPosition] = useState({ x: 0, y: 0 });

    const moveNoButton = () => {
        const x = (Math.random() - 0.5) * 300; // Move within 300px range
        const y = (Math.random() - 0.5) * 300;
        setNoBtnPosition({ x, y });
    };

    return (
        <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="glass-card p-8 md:p-12 text-center max-w-md w-full mx-4 border border-white/50 bg-white/40 backdrop-blur-lg shadow-2xl rounded-3xl"
        >
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-pink-600 drop-shadow-sm">
                Bhumika...
            </h1>
            <p className="text-xl md:text-2xl text-pink-800 mb-8 font-medium">
                Will you be my Valentine? 💖
                <br />
                <span className="text-base text-pink-700/80 mt-2 block font-normal">
                    Every moment feels warmer with you around.
                </span>
            </p>

            <div className="flex flex-col md:flex-row gap-6 justify-center items-center relative min-h-[100px]">
                <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onAccept}
                    className="px-8 py-3 bg-gradient-to-r from-red-500 to-pink-500 text-white font-bold rounded-full text-xl shadow-lg hover:shadow-xl transition-all z-10"
                >
                    Yes 💘
                </motion.button>

                <motion.button
                    onHoverStart={moveNoButton}
                    onTap={moveNoButton}
                    animate={{ x: noBtnPosition.x, y: noBtnPosition.y }}
                    transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    className="px-8 py-3 bg-white text-pink-600 font-bold rounded-full text-xl shadow-md border-2 border-pink-200 hover:bg-pink-50 z-0"
                >
                    No 🙃
                </motion.button>
            </div>

            <div className="mt-8 text-sm text-pink-900/60 font-medium">
                From Anish ❤️
            </div>
        </motion.div>
    );
};

export default QuestionCard;
