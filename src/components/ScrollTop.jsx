import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export default function ScrollTop() {
    const location = useLocation();

    useEffect(() => {
        // Delay the scroll action a bit to ensure layout is fully rendered
        setTimeout(() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }, 50); // Delay to ensure layout renders first
    }, [location]);

    return null; // This component doesn't render anything, it just triggers the scroll behavior.
}
