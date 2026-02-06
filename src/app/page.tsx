'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import QuestionCard from '../components/QuestionCard';
import Celebration from '../components/Celebration';

export default function Home() {
    const [accepted, setAccepted] = useState(false);

    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4 relative z-10">
            <AnimatePresence mode="wait">
                {!accepted ? (
                    <motion.div
                        key="question"
                        exit={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
                        className="absolute"
                    >
                        <QuestionCard onAccept={() => setAccepted(true)} />
                    </motion.div>
                ) : (
                    <motion.div
                        key="celebration"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="absolute"
                    >
                        <Celebration />
                    </motion.div>
                )}
            </AnimatePresence>
        </main>
    );
}
