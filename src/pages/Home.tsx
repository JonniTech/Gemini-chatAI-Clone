import { useNavigate } from 'react-router-dom';
import { ChatInput } from '@/components/ChatInput';
import { useChatStore } from '@/store/chatStore';
import { HiSparkles, HiLightBulb, HiCodeBracket, HiBookOpen } from 'react-icons/hi2';

const suggestions = [
    {
        icon: HiLightBulb,
        title: 'Give me creative ideas',
        subtitle: 'for a birthday party',
    },
    {
        icon: HiCodeBracket,
        title: 'Help me debug',
        subtitle: 'my JavaScript code',
    },
    {
        icon: HiBookOpen,
        title: 'Summarize the key themes',
        subtitle: 'of 1984 by Orwell',
    },
];

export function Home() {
    const navigate = useNavigate();
    const { createConversation, addMessage } = useChatStore();

    const handleSubmit = async (message: string) => {
        createConversation();
        addMessage('user', message);
        navigate('/chat');
    };

    const handleSuggestionClick = (title: string, subtitle: string) => {
        handleSubmit(`${title} ${subtitle}`);
    };

    return (
        <div className="flex h-full flex-col items-center justify-center px-4 py-6 sm:py-8">
            <div className="w-full max-w-3xl space-y-6 sm:space-y-8">
                {/* Hero Section */}
                <div className="text-center animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                    <div className="mb-4 sm:mb-6 flex justify-center">
                        <div className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-xl shadow-purple-500/20 animate-pulse-glow">
                            <HiSparkles className="h-7 w-7 sm:h-10 sm:w-10 text-white" />
                        </div>
                    </div>
                    <h1 className="text-2xl sm:text-4xl font-semibold mb-2 sm:mb-3">
                        <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            How can I help?
                        </span>
                    </h1>
                    <p className="text-sm sm:text-lg text-muted-foreground font-normal">
                        I'm your AI assistant. Ask me anything.
                    </p>
                </div>

                {/* Suggestions */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-100">
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            onClick={() => handleSuggestionClick(suggestion.title, suggestion.subtitle)}
                            className="group flex flex-row sm:flex-col items-center gap-3 sm:gap-2 rounded-xl sm:rounded-2xl border border-border bg-card p-3 sm:p-4 text-left transition-all duration-200 hover:border-primary/50 hover:bg-secondary/50 hover:shadow-lg hover:shadow-purple-500/10"
                        >
                            <div className="flex h-10 w-10 sm:h-12 sm:w-12 shrink-0 items-center justify-center rounded-lg sm:rounded-xl bg-gradient-to-br from-blue-500/20 via-purple-500/20 to-pink-500/20 transition-all duration-200 group-hover:from-blue-500/30 group-hover:via-purple-500/30 group-hover:to-pink-500/30">
                                <suggestion.icon className="h-5 w-5 sm:h-6 sm:w-6 text-purple-500" />
                            </div>
                            <div className="flex-1 sm:text-center min-w-0">
                                <p className="font-medium text-sm sm:text-base text-foreground truncate sm:whitespace-normal">{suggestion.title}</p>
                                <p className="text-xs sm:text-sm text-muted-foreground font-normal truncate sm:whitespace-normal">{suggestion.subtitle}</p>
                            </div>
                        </button>
                    ))}
                </div>

                {/* Input */}
                <div className="animate-in fade-in-0 slide-in-from-bottom-4 duration-500 delay-200">
                    <ChatInput onSubmit={handleSubmit} />
                </div>
            </div>
        </div>
    );
}
