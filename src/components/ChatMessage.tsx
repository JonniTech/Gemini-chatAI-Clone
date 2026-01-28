import { HiSparkles, HiUser } from 'react-icons/hi2';
import type { Message } from '@/store/chatStore';
import { MarkdownRenderer } from '@/components/MarkdownRenderer';

interface ChatMessageProps {
    message: Message;
}

export function ChatMessage({ message }: ChatMessageProps) {
    const isUser = message.role === 'user';

    return (
        <div
            className={`flex gap-3 sm:gap-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-300 ${isUser ? 'flex-row-reverse' : ''
                }`}
        >
            {/* Avatar */}
            <div
                className={`flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full ${isUser
                        ? 'bg-gradient-to-br from-indigo-500 to-purple-600'
                        : 'bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/20'
                    }`}
            >
                {isUser ? (
                    <HiUser className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                ) : (
                    <HiSparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white" />
                )}
            </div>

            {/* Message Content */}
            <div
                className={`flex-1 min-w-0 rounded-xl sm:rounded-2xl px-3 sm:px-4 py-2 sm:py-3 ${isUser
                        ? 'bg-gradient-to-br from-indigo-500/90 to-purple-600/90 text-white ml-8 sm:ml-12'
                        : 'bg-muted/60 dark:bg-muted/40 border border-border/50 mr-8 sm:mr-12'
                    }`}
            >
                {isUser ? (
                    <p className="text-sm sm:text-base whitespace-pre-wrap break-words font-normal">{message.content}</p>
                ) : (
                    <MarkdownRenderer content={message.content} className="text-sm sm:text-base" />
                )}
            </div>
        </div>
    );
}
