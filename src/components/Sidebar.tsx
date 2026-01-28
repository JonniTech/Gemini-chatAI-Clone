import { Link, useLocation } from 'react-router-dom';
import { useChatStore } from '@/store/chatStore';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { cn } from '@/lib/utils';
import {
    HiPlus,
    HiChatBubbleLeftRight,
    HiTrash,
    HiPhoto,
    HiFolderPlus,
    HiDocumentText,
    HiChevronLeft,
    HiChevronRight,
    HiCog6Tooth,
    HiQuestionMarkCircle,
    HiShieldCheck,
} from 'react-icons/hi2';

const featureButtons = [
    { icon: HiFolderPlus, label: 'Create Project', path: '/feature/project' },
    { icon: HiPhoto, label: 'Generate Image', path: '/feature/image' },
    { icon: HiDocumentText, label: 'Analyze Document', path: '/feature/document' },
];

const bottomLinks = [
    { icon: HiCog6Tooth, label: 'Settings', path: '/feature/settings' },
    { icon: HiQuestionMarkCircle, label: 'Help & FAQ', path: '/feature/help' },
    { icon: HiShieldCheck, label: 'Privacy Policy', path: '/feature/privacy' },
];

interface TooltipWrapperProps {
    children: React.ReactNode;
    label: string;
    isCollapsed: boolean;
}

function TooltipWrapper({ children, label, isCollapsed }: TooltipWrapperProps) {
    if (!isCollapsed) return <>{children}</>;

    return (
        <div className="relative group">
            {children}
            <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-2 py-1 bg-popover border border-border rounded-md shadow-lg text-xs sm:text-sm font-normal whitespace-nowrap opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                {label}
            </div>
        </div>
    );
}

export function Sidebar() {
    const location = useLocation();
    const {
        conversations,
        currentConversationId,
        isSidebarOpen,
        createConversation,
        selectConversation,
        deleteConversation,
        toggleSidebar,
    } = useChatStore();

    const handleNewChat = () => {
        createConversation();
    };

    const handleSelectConversation = (id: string) => {
        selectConversation(id);
    };

    const handleDeleteConversation = (e: React.MouseEvent, id: string) => {
        e.stopPropagation();
        deleteConversation(id);
    };

    // On large screens: collapsed = icons only, expanded = full sidebar
    // On mobile: hidden completely when closed
    const isCollapsed = !isSidebarOpen;

    return (
        <>
            {/* Overlay for mobile only */}
            {isSidebarOpen && (
                <div
                    className="fixed inset-0 bg-black/50 z-40 lg:hidden"
                    onClick={toggleSidebar}
                />
            )}

            {/* Sidebar */}
            <aside
                className={cn(
                    'fixed lg:relative inset-y-0 left-0 z-50 flex h-full flex-col border-r border-border bg-background/95 backdrop-blur-xl transition-all duration-300 ease-in-out',
                    // Mobile: hide completely when closed
                    isSidebarOpen ? 'translate-x-0' : '-translate-x-full',
                    // Desktop: show collapsed or expanded
                    'lg:translate-x-0',
                    isSidebarOpen ? 'w-64 sm:w-72' : 'lg:w-14 sm:lg:w-16'
                )}
            >
                {/* Header */}
                <div className={cn(
                    'flex items-center border-b border-border p-2 sm:p-3 shrink-0',
                    isCollapsed ? 'justify-center' : 'justify-between'
                )}>
                    {!isCollapsed && <h2 className="font-medium text-base sm:text-lg pl-1">Chats</h2>}
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleSidebar}
                        className="h-7 w-7 sm:h-8 sm:w-8"
                    >
                        {isCollapsed ? (
                            <HiChevronRight className="h-4 w-4 sm:h-5 sm:w-5" />
                        ) : (
                            <HiChevronLeft className="h-4 w-4 sm:h-5 sm:w-5" />
                        )}
                    </Button>
                </div>

                {/* New Chat Button */}
                <div className="p-2 sm:p-3 shrink-0">
                    <TooltipWrapper label="New Chat" isCollapsed={isCollapsed}>
                        <Button
                            onClick={handleNewChat}
                            className={cn(
                                'gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white shadow-lg shadow-purple-500/20 text-xs sm:text-sm font-medium',
                                isCollapsed ? 'w-8 h-8 sm:w-10 sm:h-10 p-0' : 'w-full'
                            )}
                        >
                            <HiPlus className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                            {!isCollapsed && <span>New Chat</span>}
                        </Button>
                    </TooltipWrapper>
                </div>

                {/* Feature Buttons */}
                <div className={cn('px-2 sm:px-3 pb-2 sm:pb-3 space-y-1 shrink-0', isCollapsed && 'px-1.5 sm:px-2')}>
                    {featureButtons.map((feature) => (
                        <TooltipWrapper key={feature.path} label={feature.label} isCollapsed={isCollapsed}>
                            <Link to={feature.path}>
                                <Button
                                    variant="ghost"
                                    className={cn(
                                        'text-muted-foreground hover:text-foreground text-xs sm:text-sm font-normal',
                                        isCollapsed
                                            ? 'w-8 h-8 sm:w-10 sm:h-10 p-0 justify-center'
                                            : 'w-full justify-start gap-2 sm:gap-3',
                                        location.pathname === feature.path && 'bg-secondary text-foreground'
                                    )}
                                >
                                    <feature.icon className="h-4 w-4 sm:h-5 sm:w-5 shrink-0" />
                                    {!isCollapsed && feature.label}
                                </Button>
                            </Link>
                        </TooltipWrapper>
                    ))}
                </div>

                {!isCollapsed && (
                    <div className="px-2 sm:px-3 py-2 shrink-0">
                        <p className="text-[10px] sm:text-xs font-medium text-muted-foreground uppercase tracking-wider">
                            Recent Chats
                        </p>
                    </div>
                )}

                {isCollapsed && (
                    <div className="px-1.5 sm:px-2 py-2 border-t border-border shrink-0">
                        <TooltipWrapper label="Recent Chats" isCollapsed={isCollapsed}>
                            <div className="flex justify-center">
                                <HiChatBubbleLeftRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-muted-foreground" />
                            </div>
                        </TooltipWrapper>
                    </div>
                )}

                {/* Conversation List */}
                <ScrollArea className={cn('flex-1 min-h-0', isCollapsed ? 'px-1.5 sm:px-2' : 'px-2 sm:px-3')}>
                    <div className="space-y-1 pb-4">
                        {conversations.length === 0 ? (
                            !isCollapsed && (
                                <p className="text-xs sm:text-sm text-muted-foreground text-center py-6 sm:py-8 font-normal">
                                    No conversations yet
                                </p>
                            )
                        ) : (
                            conversations.map((conversation) => (
                                <TooltipWrapper
                                    key={conversation.id}
                                    label={conversation.title}
                                    isCollapsed={isCollapsed}
                                >
                                    <div
                                        onClick={() => handleSelectConversation(conversation.id)}
                                        className={cn(
                                            'group flex items-start rounded-lg cursor-pointer transition-colors',
                                            isCollapsed
                                                ? 'justify-center p-1.5 sm:p-2'
                                                : 'gap-2 sm:gap-3 px-2 sm:px-3 py-2 sm:py-2.5',
                                            conversation.id === currentConversationId
                                                ? 'bg-secondary text-foreground'
                                                : 'text-muted-foreground hover:bg-secondary/50 hover:text-foreground'
                                        )}
                                    >
                                        <HiChatBubbleLeftRight className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0 mt-0.5" />
                                        {!isCollapsed && (
                                            <>
                                                <span className="flex-1 text-xs sm:text-sm leading-relaxed break-words font-normal">
                                                    {conversation.title}
                                                </span>
                                                <Button
                                                    variant="ghost"
                                                    size="icon"
                                                    onClick={(e) => handleDeleteConversation(e, conversation.id)}
                                                    className="h-6 w-6 sm:h-7 sm:w-7 shrink-0 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                                                >
                                                    <HiTrash className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                                                </Button>
                                            </>
                                        )}
                                    </div>
                                </TooltipWrapper>
                            ))
                        )}
                    </div>
                </ScrollArea>

                {/* Bottom Links & Buttons */}
                <div className={cn('border-t border-border shrink-0', isCollapsed ? 'px-1.5 sm:px-2 py-2' : 'px-2 sm:px-3 py-2 sm:py-3')}>
                    <div className="space-y-1">
                        {bottomLinks.map((link) => (
                            <TooltipWrapper key={link.path} label={link.label} isCollapsed={isCollapsed}>
                                <Link to={link.path}>
                                    <Button
                                        variant="ghost"
                                        size="sm"
                                        className={cn(
                                            'text-muted-foreground hover:text-foreground text-xs sm:text-sm font-normal',
                                            isCollapsed
                                                ? 'w-8 h-8 sm:w-10 sm:h-10 p-0 justify-center'
                                                : 'w-full justify-start gap-2 sm:gap-3',
                                            location.pathname === link.path && 'bg-secondary text-foreground'
                                        )}
                                    >
                                        <link.icon className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" />
                                        {!isCollapsed && <span className="text-xs sm:text-sm">{link.label}</span>}
                                    </Button>
                                </Link>
                            </TooltipWrapper>
                        ))}
                    </div>

                    {!isCollapsed && (
                        <div className="mt-2 sm:mt-3 pt-2 sm:pt-3 border-t border-border/50">
                            <p className="text-[10px] sm:text-xs text-muted-foreground text-center font-normal">
                                Gemini Clone v1.0
                            </p>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
}
