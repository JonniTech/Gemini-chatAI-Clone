import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { HiWrenchScrewdriver, HiHome } from 'react-icons/hi2';

export function FeatureNotImplemented() {
    return (
        <div className="flex h-full flex-col items-center justify-center px-4 py-6 sm:py-8">
            <div className="text-center max-w-md animate-in fade-in-0 slide-in-from-bottom-4 duration-500">
                <div className="mb-4 sm:mb-6 flex justify-center">
                    <div className="flex h-14 w-14 sm:h-20 sm:w-20 items-center justify-center rounded-2xl sm:rounded-3xl bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 shadow-xl shadow-red-500/20">
                        <HiWrenchScrewdriver className="h-7 w-7 sm:h-10 sm:w-10 text-white" />
                    </div>
                </div>

                <h1 className="text-2xl sm:text-3xl font-semibold mb-2 sm:mb-3">
                    <span className="bg-gradient-to-r from-orange-600 via-red-600 to-pink-600 bg-clip-text text-transparent">
                        Coming Soon!
                    </span>
                </h1>

                <p className="text-sm sm:text-base text-muted-foreground mb-6 sm:mb-8 px-2 font-normal">
                    This feature is not implemented yet. We're working hard to bring it to you soon!
                </p>

                <Link to="/">
                    <Button className="gap-2 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white text-sm sm:text-base font-medium">
                        <HiHome className="h-4 w-4 sm:h-5 sm:w-5" />
                        Back to Home
                    </Button>
                </Link>
            </div>
        </div>
    );
}
