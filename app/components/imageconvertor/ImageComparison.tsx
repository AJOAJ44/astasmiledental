'use client';

import React, { useState, useRef, useCallback, useEffect } from 'react';

interface ImageComparisonProps {
  beforeImage: string;
  afterImage: string;
  altBefore?: string;
  altAfter?: string;
}

export const ImageComparison = ({ beforeImage, afterImage, altBefore = 'Before', altAfter = 'After' }: ImageComparisonProps) => {
    const [sliderPosition, setSliderPosition] = useState(50);
    const [isDragging, setIsDragging] = useState(false);
    const [showHint, setShowHint] = useState(true);
    const containerRef = useRef<HTMLDivElement>(null);

    const handleMove = useCallback((clientX: number) => {
        if (!isDragging || !containerRef.current) return;
        const rect = containerRef.current.getBoundingClientRect();
        let newPosition = ((clientX - rect.left) / rect.width) * 100;
        newPosition = Math.max(0, Math.min(100, newPosition));
        setSliderPosition(newPosition);
        setShowHint(false);
    }, [isDragging]);

    const handleMouseDown = () => setIsDragging(true);
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: React.MouseEvent) => handleMove(e.clientX);
    const handleTouchStart = () => setIsDragging(true);
    const handleTouchEnd = () => setIsDragging(false);
    const handleTouchMove = (e: React.TouchEvent) => handleMove(e.touches[0].clientX);

    useEffect(() => {
        window.addEventListener('mouseup', handleMouseUp);
        return () => {
            window.removeEventListener('mouseup', handleMouseUp);
        };
    }, [handleMouseUp]);

    const toExt = (src: string, ext: string) => src.replace(/\.\w+$/, `.${ext}`);

    return (
        <div
            ref={containerRef}
            className="relative w-full max-w-4xl mx-auto select-none rounded-xl overflow-hidden shadow-2xl"
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseUp}
            onTouchMove={handleTouchMove}
            onTouchEnd={handleTouchEnd}
        >
            <picture>
                <source srcSet={toExt(beforeImage, 'avif')} type="image/avif" />
                <source srcSet={toExt(beforeImage, 'webp')} type="image/webp" />
                <img
                    src={beforeImage}
                    alt={altBefore}
                    className="block h-full w-full object-cover"
                    draggable="false"
                />
            </picture>

            <div
                className="absolute top-0 left-0 h-full w-full overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
            >
                <span className="absolute top-4 left-4 bg-black/50 text-white text-sm sm:text-base md:text-lg px-3 py-1 rounded-full">
                    {altAfter}
                </span>
                <picture>
                    <source srcSet={toExt(afterImage, 'avif')} type="image/avif" />
                    <source srcSet={toExt(afterImage, 'webp')} type="image/webp" />
                    <img
                        src={afterImage}
                        alt={altAfter}
                        className="h-full w-full object-cover"
                        draggable="false"
                    />
                </picture>
            </div>

            <div
                className="absolute top-0 left-0 h-full w-full overflow-hidden"
                style={{ clipPath: `inset(0 0 0 ${sliderPosition}%)` }}
            >
                <span className="absolute top-4 right-4 bg-black/50 text-white text-sm sm:text-base md:text-lg px-3 py-1 rounded-full">
                    {altBefore}
                </span>
                <picture>
                    <source srcSet={toExt(beforeImage, 'avif')} type="image/avif" />
                    <source srcSet={toExt(beforeImage, 'webp')} type="image/webp" />
                    <img
                        src={beforeImage}
                        alt={altBefore}
                        className="h-full w-full object-cover"
                        draggable="false"
                    />
                </picture>
            </div>

            <div
                className="absolute top-0 bottom-0 w-1.5 bg-white/80 cursor-ew-resize flex items-center justify-center z-20"
                style={{ left: `calc(${sliderPosition}% - 0.375rem)` }}
                onMouseDown={handleMouseDown}
                onTouchStart={handleTouchStart}
            >
                <div className={`bg-white rounded-full h-10 w-10 sm:h-12 sm:w-12 flex items-center justify-center shadow-md transition-all duration-200 ease-in-out ${isDragging ? 'scale-110 shadow-xl' : ''}`}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="text-gray-700 sm:w-6 sm:h-6">
                        <line x1="15" y1="18" x2="9" y2="12"></line>
                        <line x1="9" y1="6" x2="15" y2="12"></line>
                    </svg>
                </div>
            </div>

            {showHint && !isDragging && (
                <div className="absolute inset-0 flex items-center justify-center z-30 pointer-events-none">
                    <span className="text-white text-sm sm:text-base md:text-lg font-medium bg-black/40 px-4 py-2 rounded-full backdrop-blur-sm animate-pulse">
                        ← Slide to experience the change →
                    </span>
                </div>
            )}
        </div>
    );
};
