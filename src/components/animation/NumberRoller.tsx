"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

export interface NumberRollerProps {
    value: number | string;
    suffix?: string;
    duration?: number;
    delay?: number;
    stagger?: number;
    threshold?: number;
    rootMargin?: string;
    replayOnScroll?: boolean;
    className?: string;
    digitClassName?: string;
}

export default function NumberRoller({
    value,
    suffix = "",
    duration = 1.4,
    delay = 0,
    stagger = 0.08,
    threshold = 0.1,
    rootMargin = "0px 0px -8% 0px",
    replayOnScroll = false,
    className = "",
    digitClassName = "",
}: NumberRollerProps) {
    const wrapperRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        const wrapper = wrapperRef.current;
        if (!wrapper) return;

        const digitLists = Array.from(
            wrapper.querySelectorAll<HTMLElement>(".digit-list")
        );
        if (digitLists.length === 0) return;

        const prefersReducedMotion = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        const getTargetYPercent = (_index: number, element: HTMLElement) => {
            const targetDigit = Number(element.getAttribute("data-target") ?? 0);
            return -(targetDigit * 10);
        };

        if (prefersReducedMotion) {
            gsap.set(digitLists, { yPercent: getTargetYPercent });
            return;
        }

        let hasAnimated = false;

        const ctx = gsap.context(() => {
            gsap.set(digitLists, { yPercent: 0 });
        }, wrapper);

        const playRoll = () => {
            if (!replayOnScroll && hasAnimated) return;
            hasAnimated = true;
            ctx.add(() => {
                gsap.fromTo(
                    digitLists,
                    { yPercent: 0 },
                    {
                        yPercent: getTargetYPercent,
                        duration,
                        delay,
                        stagger,
                        ease: "power3.out",
                        force3D: true,
                    }
                );
            });
        };

        if (typeof IntersectionObserver === "undefined") {
            playRoll();
            return () => ctx.revert();
        }

        const observer = new IntersectionObserver(
            (entries) => {
                for (const entry of entries) {
                    if (entry.isIntersecting) {
                        playRoll();
                        if (!replayOnScroll) {
                            observer.disconnect();
                        }
                        break;
                    } else if (replayOnScroll && hasAnimated) {
                        ctx.add(() => {
                            gsap.set(digitLists, { yPercent: 0 });
                        });
                    }
                }
            },
            { threshold, rootMargin }
        );

        observer.observe(wrapper);

        return () => {
            observer.disconnect();
            ctx.revert();
        };
    }, [value, duration, delay, stagger, threshold, rootMargin, replayOnScroll]);

    const valueString = value.toString();

    return (
        <div
            ref={wrapperRef}
            className={`flex items-center h-[1em] leading-none overflow-hidden tabular-nums ${className}`}
        >
            {valueString.split("").map((character, index) => {
                if (!/\d/.test(character)) {
                    return (
                        <span key={`${character}-${index}`} className="shrink-0">
                            {character}
                        </span>
                    );
                }

                return (
                    <div
                        key={`${character}-${index}`}
                        className={`stat-digit-col overflow-hidden h-[1em] ${digitClassName}`}
                    >
                        <div
                            className="digit-list flex flex-col justify-start will-change-transform"
                            data-target={character}
                        >
                            {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((num) => (
                                <div
                                    key={num}
                                    className="h-[1em] flex items-center justify-center leading-none shrink-0"
                                >
                                    {num}
                                </div>
                            ))}
                        </div>
                    </div>
                );
            })}

            {suffix && <span className="shrink-0">{suffix}</span>}
        </div>
    );
}