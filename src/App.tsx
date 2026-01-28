import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { ClerkProvider, SignedIn, SignedOut, RedirectToSignIn } from '@clerk/clerk-react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { Sidebar } from '@/components/Sidebar';
import { Home } from '@/pages/Home';
import { Chat } from '@/pages/Chat';
import { SignInPage } from '@/pages/SignIn';
import { SignUpPage } from '@/pages/SignUp';
import { FeatureNotImplemented } from '@/pages/FeatureNotImplemented';

const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

if (!clerkPubKey) {
  throw new Error('Missing VITE_CLERK_PUBLISHABLE_KEY in environment variables');
}

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  return (
    <>
      <SignedIn>{children}</SignedIn>
      <SignedOut>
        <RedirectToSignIn />
      </SignedOut>
    </>
  );
}

function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="h-screen flex flex-col overflow-hidden bg-background text-foreground">
      {/* Header - fixed height */}
      <Header />

      {/* Main content area - takes remaining height */}
      <div className="flex flex-1 min-h-0">
        {/* Sidebar - full height of content area */}
        <SignedIn>
          <Sidebar />
        </SignedIn>

        {/* Content + Footer column */}
        <div className="flex flex-1 flex-col min-h-0 min-w-0">
          {/* Main content - scrollable */}
          <main className="flex-1 min-h-0 overflow-hidden">
            {children}
          </main>

          {/* Footer - fixed height */}
          <Footer />
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/sign-in/*" element={<SignInPage />} />
            <Route path="/sign-up/*" element={<SignUpPage />} />
            <Route
              path="/chat"
              element={
                <ProtectedRoute>
                  <Chat />
                </ProtectedRoute>
              }
            />
            <Route
              path="/feature/*"
              element={
                <ProtectedRoute>
                  <FeatureNotImplemented />
                </ProtectedRoute>
              }
            />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </ClerkProvider>
  );
}

export default App;
