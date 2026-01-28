import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const loadingSteps = [
    { text: 'Connecting to AI...', icon: '🔗' },
    { text: 'Analyzing your request...', icon: '🔍' },
    { text: 'Searching knowledge base...', icon: '📚' },
    { text: 'Processing information...', icon: '⚙️' },
    { text: 'Generating response...', icon: '✨' },
    { text: 'Almost there...', icon: '🎯' },
];

export function ThinkingIndicator() {
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setCurrentStep((prev) => (prev + 1) % loadingSteps.length);
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const step = loadingSteps[currentStep];

    return (
        <div className="flex flex-col gap-2">
            <AnimatePresence mode="wait">
                <motion.div
                    key={currentStep}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    className="flex items-center gap-2 text-muted-foreground"
                >
                    <span className="text-base">{step.icon}</span>
                    <span className="text-xs sm:text-sm font-normal">{step.text}</span>
                </motion.div>
            </AnimatePresence>

            {/* Progress dots */}
            <div className="flex gap-1.5 ml-7">
                {loadingSteps.map((_, index) => (
                    <div
                        key={index}
                        className={`h-1.5 w-1.5 rounded-full transition-all duration-300 ${index === currentStep
                                ? 'bg-purple-500 scale-125'
                                : index < currentStep
                                    ? 'bg-purple-500/50'
                                    : 'bg-muted-foreground/30'
                            }`}
                    />
                ))}
            </div>
        </div>
    );
}
