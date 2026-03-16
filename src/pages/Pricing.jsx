// Pricing.jsx — Page component that assembles pricing cards with plan data.

import PricingCard from '../components/PricingCard/PricingCard';
import { useEffect, useState } from 'react';

function Pricing() {
    const [theme, setTheme] = useState('light');

    useEffect(() => {
        const current = document.documentElement.dataset.theme;
        setTheme(current === 'dark' ? 'dark' : 'light');
    }, []);

    function toggleTheme() {
        const next = theme === 'dark' ? 'light' : 'dark';
        document.documentElement.dataset.theme = next;
        localStorage.setItem('theme', next);
        setTheme(next);
    }

    const hobbyPlan = {
        title: 'Hobby',
        priceAmount: 'Free',
        pricePeriod: null,
        includesText: 'Includes:',
        features: ['No credit card required', 'Limited Agent requests', 'Limited Tab completions'],
        buttonText: 'Download',
        buttonVariant: 'secondary',
    };
    const proPlan = {
        title: 'Pro',
        priceAmount: '$20',
        pricePeriod: '/mo.',
        includesText: 'Everything in Hobby, plus:',
        features: [
            'Extended limits on Agent',
            'Unlimited Tab completions',
            'Background Agents',
            'Maximum context windows',
        ],
        buttonText: 'Get Pro',
        buttonVariant: 'primary',
    };

    return (
        <>
            <p className="fixed top-4 left-1/2 -translate-x-1/2 text-sm text-text-secondary bg-card px-4 py-2 rounded-lg shadow-sm">
                <strong className="text-text-primary">React App</strong> — running with Vite + Tailwind Tokens
            </p>

            <div className="fixed top-4 right-4 z-50">
                <button
                    type="button"
                    onClick={toggleTheme}
                    className="rounded-full px-4 py-2 text-sm font-medium bg-btn-secondary text-text-primary hover:bg-btn-secondary-hover transition-colors duration-200"
                >
                    Theme: {theme === 'dark' ? 'Dark' : 'Light'}
                </button>
            </div>

            <div className="flex gap-6 justify-center items-start">
                <PricingCard {...hobbyPlan} />
                <PricingCard {...proPlan} />
            </div>
        </>
    );
}

export default Pricing;
