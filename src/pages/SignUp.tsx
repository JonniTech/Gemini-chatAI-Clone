import { SignUp } from '@clerk/clerk-react';

export function SignUpPage() {
    return (
        <div className="flex flex-1 items-center justify-center px-4 py-12">
            <SignUp
                routing="path"
                path="/sign-up"
                signInUrl="/sign-in"
                appearance={{
                    elements: {
                        rootBox: 'mx-auto',
                        card: 'bg-card border border-border shadow-lg rounded-2xl',
                        headerTitle: 'text-foreground',
                        headerSubtitle: 'text-muted-foreground',
                        socialButtonsBlockButton: 'bg-secondary hover:bg-secondary/80 border border-border',
                        socialButtonsBlockButtonText: 'text-foreground',
                        formFieldLabel: 'text-foreground',
                        formFieldInput: 'bg-background border-border text-foreground',
                        footerActionLink: 'text-primary hover:text-primary/80',
                        formButtonPrimary: 'bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:opacity-90',
                    },
                }}
            />
        </div>
    );
}
