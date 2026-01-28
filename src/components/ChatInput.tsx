import { useState, type FormEvent } from 'react';
import { Button } from '@/components/ui/button';
import { IoSend } from 'react-icons/io5';

interface ChatInputProps {
    onSubmit: (message: string) => void;
    disabled?: boolean;
}

export function ChatInput({ onSubmit, disabled }: ChatInputProps) {
    const [message, setMessage] = useState('');

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault();
        if (message.trim() && !disabled) {
            onSubmit(message.trim());
            setMessage('');
        }
    };

    return (
        <form onSubmit={handleSubmit} className="relative">
            <div className="relative flex items-center">
                <textarea
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                            e.preventDefault();
                            handleSubmit(e);
                        }
                    }}
                    placeholder="Ask me anything..."
                    disabled={disabled}
                    rows={1}
                    className="w-full resize-none rounded-xl sm:rounded-2xl border border-border bg-background px-3 sm:px-4 py-2.5 sm:py-3 pr-12 sm:pr-14 text-sm sm:text-base placeholder:text-muted-foreground focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 disabled:opacity-50 transition-all duration-200"
                    style={{ minHeight: '44px', maxHeight: '200px' }}
                />
                <Button
                    type="submit"
                    size="icon"
                    disabled={!message.trim() || disabled}
                    className="absolute right-1.5 sm:right-2 h-8 w-8 sm:h-10 sm:w-10 rounded-lg sm:rounded-xl bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/25 disabled:opacity-50 disabled:shadow-none transition-all duration-200"
                >
                    <IoSend className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </Button>
            </div>
        </form>
    );
}
