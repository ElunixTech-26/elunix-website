import { useEffect } from 'react';

export function useRevealOnScroll() {
    useEffect(() => {
        const elements = document.querySelectorAll('[data-reveal]');

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.remove('opacity-0-init');
                        entry.target.classList.add(entry.target.getAttribute('data-reveal') || '');
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.1 }
        );

        elements.forEach((el) => observer.observe(el));
        return () => observer.disconnect();
    }, []);
}