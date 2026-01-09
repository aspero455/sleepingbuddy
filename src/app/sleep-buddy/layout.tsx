"use client";

import { useEffect } from "react";

export default function SleepBuddyLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    // Request fullscreen on mount
    useEffect(() => {
        // Try to enter fullscreen mode
        const enterFullscreen = async () => {
            try {
                if (document.documentElement.requestFullscreen) {
                    // Don't auto-request - let user trigger it for better UX
                    // await document.documentElement.requestFullscreen();
                }
            } catch (error) {
                console.log('Fullscreen not available');
            }
        };

        enterFullscreen();

        // Hide main layout elements
        const header = document.querySelector('header');
        const footer = document.querySelector('footer');
        const main = document.querySelector('main');

        if (header) header.style.display = 'none';
        if (footer) footer.style.display = 'none';
        if (main) main.style.paddingTop = '0';

        // Prevent body scroll
        document.body.style.overflow = 'hidden';

        return () => {
            // Restore on unmount
            if (header) header.style.display = '';
            if (footer) footer.style.display = '';
            if (main) main.style.paddingTop = '';
            document.body.style.overflow = '';
        };
    }, []);

    return (
        <div className="sleep-buddy-layout">
            {children}

            <style jsx global>{`
                /* Full immersive mode */
                .sleep-buddy-layout {
                    position: fixed;
                    inset: 0;
                    z-index: 9999;
                    background: #0a0f1c;
                }
                
                /* Override any parent styles */
                body {
                    overflow: hidden !important;
                }
            `}</style>
        </div>
    );
}
