import type { Metadata } from 'next';
import { Inter, Great_Vibes } from 'next/font/google';
import './globals.css';
import HeartBackground from '../components/HeartBackground';
import MusicPlayer from '../components/MusicPlayer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const greatVibes = Great_Vibes({
    weight: '400',
    subsets: ['latin'],
    variable: '--font-great-vibes'
});

export const metadata: Metadata = {
    title: 'For Bhumika 💖',
    description: 'Will you be my Valentine?',
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={`${inter.variable} ${greatVibes.variable} antialiased min-h-screen flex flex-col items-center justify-center`}>
                <HeartBackground />
                <MusicPlayer />
                {children}
            </body>
        </html>
    );
}
