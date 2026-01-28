import { Link } from 'react-router-dom';
import { SignedIn, SignedOut, UserButton } from '@clerk/clerk-react';
import { Button } from '@/components/ui/button';
import { useTheme } from '@/hooks/useTheme';
import { IoMoon, IoSunny } from 'react-icons/io5';
import { HiSparkles, HiBars3 } from 'react-icons/hi2';
import { useChatStore } from '@/store/chatStore';

export function Header() {
    const { theme, toggleTheme } = useTheme();
    const { toggleSidebar } = useChatStore();

    return (
        <header className="sticky top-0 z-40 w-full border-b border-border bg-background/80 backdrop-blur-xl supports-[backdrop-filter]:bg-background/60">
            <div className="flex h-12 sm:h-16 items-center justify-between px-3 sm:px-4">
                <div className="flex items-center gap-2 sm:gap-3">
                    <SignedIn>
                        <Button
                            variant="ghost"
                            size="icon"
                            onClick={toggleSidebar}
                            className="h-8 w-8 sm:h-9 sm:w-9"
                        >
                            <HiBars3 className="h-4 w-4 sm:h-5 sm:w-5" />
                        </Button>
                    </SignedIn>

                    <Link to="/" className="flex items-center gap-1.5 sm:gap-2">
                        <div className="flex h-7 w-7 sm:h-8 sm:w-8 items-center justify-center rounded-lg bg-gradient-to-br from-blue-500 via-purple-500 to-pink-500 shadow-lg shadow-purple-500/25">
                            <HiSparkles className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-white" />
                        </div>
                        <span className="text-base sm:text-xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                            Gemini
                        </span>
                    </Link>
                </div>

                <div className="flex items-center gap-1 sm:gap-2">
                    <Button
                        variant="ghost"
                        size="icon"
                        onClick={toggleTheme}
                        className="h-8 w-8 sm:h-9 sm:w-9"
                    >
                        {theme === 'dark' ? (
                            <IoSunny className="h-4 w-4 sm:h-5 sm:w-5 text-yellow-500" />
                        ) : (
                            <IoMoon className="h-4 w-4 sm:h-5 sm:w-5 text-slate-700" />
                        )}
                    </Button>

                    <SignedOut>
                        <Link to="/sign-in">
                            <Button variant="ghost" size="sm" className="text-xs sm:text-sm h-8 px-2 sm:px-3">
                                Sign In
                            </Button>
                        </Link>
                        <Link to="/sign-up">
                            <Button size="sm" className="text-xs sm:text-sm h-8 px-2 sm:px-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
                                Sign Up
                            </Button>
                        </Link>
                    </SignedOut>

                    <SignedIn>
                        <UserButton
                            afterSignOutUrl="/"
                            appearance={{
                                elements: {
                                    avatarBox: "h-7 w-7 sm:h-8 sm:w-8"
                                }
                            }}
                        />
                    </SignedIn>
                </div>
            </div>
        </header>
    );
}
