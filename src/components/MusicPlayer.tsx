'use client';

import { useState, useRef } from 'react';
import { Music, VolumeX } from 'lucide-react';

const MusicPlayer = () => {
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef<HTMLAudioElement | null>(null);

    const togglePlay = () => {
        if (audioRef.current) {
            if (isPlaying) {
                audioRef.current.pause();
            } else {
                audioRef.current.play();
            }
            setIsPlaying(!isPlaying);
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50">
            <audio ref={audioRef} loop>
                <source src="/romantic-music.mp3" type="audio/mpeg" />
                Your browser does not support the audio element.
            </audio>

            <button
                onClick={togglePlay}
                className="p-3 bg-white/50 backdrop-blur-md rounded-full shadow-lg border border-white/60 hover:bg-white/80 transition-all text-pink-600"
                title={isPlaying ? 'Pause Music' : 'Play Music'}
            >
                {isPlaying ? <Music size={24} className="animate-pulse" /> : <VolumeX size={24} />}
            </button>
        </div>
    );
};

export default MusicPlayer;
