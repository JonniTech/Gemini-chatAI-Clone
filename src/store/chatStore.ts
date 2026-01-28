import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type MessageRole = 'user' | 'assistant';

export interface Message {
    id: string;
    role: MessageRole;
    content: string;
    timestamp: Date;
}

export interface Conversation {
    id: string;
    title: string;
    messages: Message[];
    createdAt: Date;
    updatedAt: Date;
}

interface ChatState {
    conversations: Conversation[];
    currentConversationId: string | null;
    isLoading: boolean;
    error: string | null;
    isSidebarOpen: boolean;

    // Conversation actions
    createConversation: () => string;
    selectConversation: (id: string) => void;
    deleteConversation: (id: string) => void;

    // Message actions
    addMessage: (role: MessageRole, content: string) => void;
    clearCurrentConversation: () => void;

    // UI actions
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
    toggleSidebar: () => void;
    setSidebarOpen: (open: boolean) => void;

    // Getters
    getCurrentConversation: () => Conversation | null;
    getMessages: () => Message[];
}

export const useChatStore = create<ChatState>()(
    persist(
        (set, get) => ({
            conversations: [],
            currentConversationId: null,
            isLoading: false,
            error: null,
            isSidebarOpen: true,

            createConversation: () => {
                const newConversation: Conversation = {
                    id: crypto.randomUUID(),
                    title: 'New Chat',
                    messages: [],
                    createdAt: new Date(),
                    updatedAt: new Date(),
                };
                set((state) => ({
                    conversations: [newConversation, ...state.conversations],
                    currentConversationId: newConversation.id,
                    error: null,
                }));
                return newConversation.id;
            },

            selectConversation: (id) => {
                set({ currentConversationId: id, error: null });
            },

            deleteConversation: (id) => {
                set((state) => {
                    const filtered = state.conversations.filter((c) => c.id !== id);
                    const newCurrentId = state.currentConversationId === id
                        ? (filtered[0]?.id ?? null)
                        : state.currentConversationId;
                    return {
                        conversations: filtered,
                        currentConversationId: newCurrentId,
                    };
                });
            },

            addMessage: (role, content) => {
                const state = get();
                let conversationId = state.currentConversationId;

                // Create new conversation if none exists
                if (!conversationId) {
                    conversationId = get().createConversation();
                }

                const newMessage: Message = {
                    id: crypto.randomUUID(),
                    role,
                    content,
                    timestamp: new Date(),
                };

                set((state) => ({
                    conversations: state.conversations.map((conv) => {
                        if (conv.id === conversationId) {
                            // Update title based on first user message
                            const title = conv.messages.length === 0 && role === 'user'
                                ? content.slice(0, 50) + (content.length > 50 ? '...' : '')
                                : conv.title;
                            return {
                                ...conv,
                                title,
                                messages: [...conv.messages, newMessage],
                                updatedAt: new Date(),
                            };
                        }
                        return conv;
                    }),
                }));
            },

            clearCurrentConversation: () => {
                const { currentConversationId, deleteConversation } = get();
                if (currentConversationId) {
                    deleteConversation(currentConversationId);
                }
                set({ error: null });
            },

            setLoading: (loading) => set({ isLoading: loading }),
            setError: (error) => set({ error }),
            toggleSidebar: () => set((state) => ({ isSidebarOpen: !state.isSidebarOpen })),
            setSidebarOpen: (open) => set({ isSidebarOpen: open }),

            getCurrentConversation: () => {
                const state = get();
                return state.conversations.find((c) => c.id === state.currentConversationId) ?? null;
            },

            getMessages: () => {
                const conversation = get().getCurrentConversation();
                return conversation?.messages ?? [];
            },
        }),
        {
            name: 'gemini-chat-storage',
            partialize: (state) => ({
                conversations: state.conversations,
                currentConversationId: state.currentConversationId,
            }),
        }
    )
);
