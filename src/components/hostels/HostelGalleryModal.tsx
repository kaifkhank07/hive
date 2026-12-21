"use client";

import Image from "next/image";
import React, { useCallback, useEffect, useRef, useState } from "react";

export interface HostelGalleryModalProps {
  isOpen: boolean;
  onClose: () => void;
  images: string[];
  initialIndex?: number;
  title?: string;
}

export default function HostelGalleryModal({
  isOpen,
  onClose,
  images = [],
  initialIndex = 0,
  title = "Hostel Gallery",
}: HostelGalleryModalProps) {
  const validInitial =
    initialIndex >= 0 && initialIndex < images.length ? initialIndex : 0;

  const [currentIndex, setCurrentIndex] = useState(validInitial);
  const thumbnailRef = useRef<HTMLDivElement | null>(null);
  const touchStartX = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = originalOverflow;
    };
  }, [isOpen]);

  const handlePrev = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev - 1 + images.length) % images.length);
  }, [images.length]);

  const handleNext = useCallback(() => {
    if (images.length <= 1) return;
    setCurrentIndex((prev) => (prev + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose, handlePrev, handleNext]);

  useEffect(() => {
    if (!isOpen || !thumbnailRef.current) return;
    const activeThumb = thumbnailRef.current.children[currentIndex] as
      | HTMLElement
      | undefined;
    if (activeThumb) {
      activeThumb.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
        inline: "center",
      });
    }
  }, [currentIndex, isOpen]);

  function handleTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.targetTouches[0].clientX;
    touchEndX.current = null;
  }

  function handleTouchMove(e: React.TouchEvent) {
    touchEndX.current = e.targetTouches[0].clientX;
  }

  function handleTouchEnd() {
    if (touchStartX.current === null || touchEndX.current === null) return;
    const distance = touchStartX.current - touchEndX.current;
    if (distance > 40) {
      handleNext();
    } else if (distance < -40) {
      handlePrev();
    }
    touchStartX.current = null;
    touchEndX.current = null;
  }

  if (!isOpen) return null;

  const currentImage = images[currentIndex];
  const totalImages = images.length;

  return (
    <div
      className="fixed inset-0 z-[100] flex select-none flex-col justify-between bg-black/50 backdrop-blur-md"
      onMouseDown={(e) => {
        if (e.target === e.currentTarget) {
          onClose();
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      role="dialog"
      aria-modal="true"
      aria-label={`${title} photo gallery`}
    >
      {/* Top Bar */}
      <div className="z-20 flex shrink-0 items-center justify-between border-b border-beige bg-ivory/95 px-4 py-3.5 backdrop-blur-md sm:px-8 sm:py-4">
        <span className="max-w-[180px] truncate font-unbounded text-xs font-bold text-black sm:max-w-md sm:text-sm">
          {title}
        </span>

        {totalImages > 0 && (
          <div className="rounded-full bg-black px-3.5 py-1 font-unbounded text-[11px] font-bold text-yellow sm:text-xs">
            {currentIndex + 1} / {totalImages}
          </div>
        )}

        <button
          type="button"
          onClick={onClose}
          className="cursor-pointer rounded-full border border-beige bg-white p-2 text-black transition-colors hover:border-black hover:bg-yellow sm:p-2.5"
          aria-label="Close gallery"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5 stroke-current"
            fill="none"
            strokeWidth={1.8}
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      {/* Main Slide Area */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden p-3 sm:p-6 lg:p-8"
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            onClose();
          }
        }}
      >
        {totalImages > 1 && (
          <button
            type="button"
            onClick={handlePrev}
            className="absolute top-1/2 left-3 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-beige bg-white text-black shadow-lg transition-all hover:scale-105 hover:bg-yellow active:scale-95 sm:left-6 sm:h-12 sm:w-12"
            aria-label="Previous photo"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 stroke-current"
              fill="none"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M15 18l-6-6 6-6"
              />
            </svg>
          </button>
        )}

        <div className="relative flex w-full max-w-5xl items-center justify-center">
          {currentImage ? (
            <div className="relative aspect-[4/3] max-h-[60vh] w-full overflow-hidden rounded-2xl bg-black sm:max-h-[68vh] sm:rounded-3xl">
              <Image
                key={currentImage + currentIndex}
                src={currentImage}
                alt={`${title} view ${currentIndex + 1}`}
                fill
                priority
                sizes="100vw"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="rounded-3xl bg-white px-8 py-12 text-center text-sm text-brown">
              No image available
            </div>
          )}
        </div>

        {totalImages > 1 && (
          <button
            type="button"
            onClick={handleNext}
            className="absolute top-1/2 right-3 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-beige bg-white text-black shadow-lg transition-all hover:scale-105 hover:bg-yellow active:scale-95 sm:right-6 sm:h-12 sm:w-12"
            aria-label="Next photo"
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5 stroke-current"
              fill="none"
              strokeWidth={2}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9 18l6-6-6-6"
              />
            </svg>
          </button>
        )}
      </div>

      {/* Bottom Thumbnails */}
      {totalImages > 1 && (
        <div className="z-20 w-full shrink-0 border-t border-beige bg-ivory/95 px-4 py-3 backdrop-blur-md">
          <div
            ref={thumbnailRef}
            className="mx-auto flex max-w-5xl items-center justify-start gap-2 overflow-x-auto px-3 py-1.5 sm:justify-center sm:gap-3"
          >
            {images.map((img, idx) => (
              <button
                key={`${img}-${idx}`}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`relative h-12 w-16 shrink-0 cursor-pointer overflow-hidden rounded-xl transition-all sm:h-14 sm:w-20 ${
                  idx === currentIndex
                    ? "z-10 opacity-100 ring-2 ring-yellow ring-offset-2 ring-offset-ivory shadow-md"
                    : "opacity-60 ring-1 ring-beige hover:opacity-100"
                }`}
                aria-label={`View photo ${idx + 1}`}
              >
                <Image
                  src={img}
                  alt={`Thumbnail ${idx + 1}`}
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
