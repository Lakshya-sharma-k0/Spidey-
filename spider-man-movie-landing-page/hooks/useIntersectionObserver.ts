
import React, { useState, useEffect, useRef } from 'react';

type ObserverOptions = {
    root?: Element | null;
    rootMargin?: string;
    threshold?: number | number[];
};

export const useIntersectionObserver = <T extends HTMLElement,>(options: ObserverOptions): [React.RefObject<T>, boolean] => {
    const [isIntersecting, setIsIntersecting] = useState(false);
    const ref = useRef<T>(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsIntersecting(true);
                    if(ref.current) {
                       observer.unobserve(ref.current);
                    }
                }
            },
            {
                ...options,
            }
        );

        if (ref.current) {
            observer.observe(ref.current);
        }

        return () => {
            if (ref.current) {
                // eslint-disable-next-line react-hooks/exhaustive-deps
                observer.unobserve(ref.current);
            }
        };
    }, [options]);

    return [ref, isIntersecting];
};
