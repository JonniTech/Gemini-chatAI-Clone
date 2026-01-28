import { useEffect, useRef } from 'react';
import { ChatInput } from '@/components/ChatInput';
import { ChatMessage } from '@/components/ChatMessage';
import { ThinkingIndicator } from '@/components/ThinkingIndicator';
import { Button } from '@/components/ui/button';
import { useChatStore } from '@/store/chatStore';
import { sendMessageToAI } from '@/lib/gemini';
import { HiSparkles, HiTrash, HiPlus } from 'react-icons/hi2';

export function Chat() {
    const {
        isLoading,
        error,
        addMessage,
        setLoading,
        setError,
        clearCurrentConversation,
        createConversation,
        getMessages,
        getCurrentConversation,
    } = useChatStore();

    const messages = getMessages();
    const currentConversation = getCurrentConversation();
    const scrollRef = useRef<HTMLDivElement>(null);
    const hasProcessedRef = useRef<string | null>(null);

    // Auto-scroll to bottom when new messages arrive
    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollIntoView({ behavior: 'smooth' });
        }
    }, [messages, isLoading]);

    // Process pending user message
    useEffect(() => {
        const lastMessage = messages[messages.length - 1];

        if (
            lastMessage?.role === 'user' &&
            !isLoading &&
            hasProcessedRef.current !== lastMessage.id
        ) {
            hasProcessedRef.current = lastMessage.id;
            processMessage(lastMessage.content);
        }
    }, [messages, isLoading]);

    const processMessage = async (content: string) => {
        setLoading(true);
        setError(null);

        try {
            const response = await sendMessageToAI(content);
            addMessage('assistant', response);
        } catch (err) {
            const errorMessage = err instanceof Error ? err.message : 'An unexpected error occurred';
            setError(errorMessage);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (message: string) => {
        addMessage('user', message);
    };

    const handleNewChat = () => {
        createConversation();
    };

    const handleClear = () => {
        clearCurrentConversation();
    };

    const showEmptyState = messages.length === 0 && !isLoading;

    return (
        <div className="h-full flex flex-col min-h-0">
            {/* Chat Header - Fixed */}
            <div className="flex items-center justify-between border-b border-border px-3 sm:px-4 py-2 sm:py-3 shrink-0 bg-background">
                <div className="flex items-center gap-2 min-w-0">
                    <div className="flex h-6 w-6 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500">
                        <HiSparkles className="h-3 w-3 sm:h-4 sm:w-4 text-white" />
                    </div>
                    <span className="font-medium text-sm sm:text-base truncate">
                        {currentConversation?.title || 'New Chat'}
                    </span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2 shrink-0">
                    <Button
                        variant="ghost"
                        size="sm"
                        onClick={handleNewChat}
                        className="gap-1 sm:gap-2 text-muted-foreground hover:text-foreground h-7 sm:h-8 px-2 font-normal"
                    >
                        <HiPlus className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                        <span className="hidden sm:inline text-xs sm:text-sm">New</span>
                    </Button>
                    {messages.length > 0 && (
                        <Button
                            variant="ghost"
                            size="sm"
                            onClick={handleClear}
                            className="gap-1 sm:gap-2 text-muted-foreground hover:text-destructive h-7 sm:h-8 px-2 font-normal"
                        >
                            <HiTrash className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                            <span className="hidden sm:inline text-xs sm:text-sm">Clear</span>
                        </Button>
                    )}
                </div>
            </div>

            {/* Messages - Scrollable */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 px-3 sm:px-4">
                <div className="mx-auto max-w-3xl space-y-6 sm:space-y-8 py-6 sm:py-8">
                    {showEmptyState && (
                        <div className="flex flex-col items-center justify-center py-8 sm:py-12 text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                            <div className="flex h-12 w-12 sm:h-16 sm:w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/20 mb-4 sm:mb-6">
                                <HiSparkles className="h-6 w-6 sm:h-8 sm:w-8 text-white" />
                            </div>
                            <h2 className="text-xl sm:text-2xl font-semibold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
                                Start a conversation
                            </h2>
                            <p className="text-sm sm:text-base text-muted-foreground max-w-md px-4 font-normal">
                                Type a message below to start chatting with Gemini.
                            </p>
                        </div>
                    )}

                    {messages.map((message) => (
                        <ChatMessage key={message.id} message={message} />
                    ))}

                    {isLoading && (
                        <div className="flex items-start gap-3 sm:gap-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
                            <div className="flex h-8 w-8 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/20">
                                <HiSparkles className="h-4 w-4 sm:h-5 sm:w-5 text-white animate-pulse" />
                            </div>
                            <ThinkingIndicator />
                        </div>
                    )}

                    {error && (
                        <div className="rounded-xl sm:rounded-2xl border-2 border-destructive/50 bg-destructive/10 px-3 sm:px-4 py-2 sm:py-3 text-xs sm:text-sm text-destructive animate-in fade-in-0 slide-in-from-bottom-4 duration-300">
                            <p className="font-medium">Error</p>
                            <p className="mt-1 text-destructive/80 font-normal">{error}</p>
                        </div>
                    )}

                    <div ref={scrollRef} />
                </div>
            </div>

            {/* Input - Fixed at bottom */}
            <div className="border-t border-border bg-background px-3 sm:px-4 py-3 sm:py-4 shrink-0">
                <div className="mx-auto max-w-3xl">
                    <ChatInput onSubmit={handleSubmit} disabled={isLoading} />
                </div>
            </div>
        </div>
    );
}
