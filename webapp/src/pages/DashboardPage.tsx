import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Users from '../components/Users';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { LogOutIcon, UserIcon, WalletIcon } from 'lucide-react';

const DashboardPage = () => {
  const { user, logout, address, loading, isConnected } = useAuth();
  const navigate = useNavigate();
  const [hasRedirected, setHasRedirected] = useState(false);

  // Add debugging
  useEffect(() => {
    console.log('DashboardPage mounted');
    console.log('User:', user);
    console.log('IsConnected:', isConnected);
    console.log('Loading:', loading);
  }, [user, isConnected, loading]);

  // Redirect to login if not authenticated - but only after loading is complete and prevent multiple redirects
  useEffect(() => {
    if (!loading && !user && !hasRedirected) {
      console.log('No user found, redirecting to login...');
      setHasRedirected(true);
      setTimeout(() => {
        navigate('/');
      }, 500);
    }
  }, [user, loading, hasRedirected, navigate]);

  // Show loading state while checking authentication
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-muted-foreground">Checking authentication...</p>
      </div>
    );
  }

  // If not loading but no user, show authenticating message
  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-semibold mb-2">Authenticating...</h2>
          <p className="text-muted-foreground">Please wait while we verify your session.</p>
        </div>
      </div>
    );
  }
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto py-4 px-4">
          <div className="flex justify-between items-center">
            <div className="flex flex-col gap-1">
              <h1 className="text-2xl font-bold tracking-tight">Web3 Dashboard</h1>
              <p className="text-sm text-muted-foreground">
                Manage your Web3 application users and data
              </p>
            </div>
            
            {/* User Profile & Logout */}
            <div className="flex items-center gap-4">
              <Card className="p-3">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-2">
                    <UserIcon className="h-4 w-4 text-muted-foreground" />
                    <span className="text-sm font-medium">
                      {user.name || 'Anonymous User'}
                    </span>
                  </div>
                  {address && (
                    <div className="flex items-center gap-2 text-xs text-muted-foreground">
                      <WalletIcon className="h-3 w-3" />
                      <code className="bg-muted px-1 py-0.5 rounded">
                        {address.slice(0, 6)}...{address.slice(-4)}
                      </code>
                    </div>
                  )}
                </div>
              </Card>
              
              <Button 
                variant="outline" 
                onClick={logout}
                className="gap-2"
              >
                <LogOutIcon className="h-4 w-4" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </header>
      
      {/* Main Content */}
      <main className="container mx-auto py-6">
        {/* Welcome Card */}
        <Card className="mb-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <WalletIcon className="h-5 w-5" />
              Welcome back!
            </CardTitle>
            <CardDescription>
              You're successfully authenticated with your Web3 wallet. 
              Manage users and explore the application features below.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full" />
                <span>Wallet Connected</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full" />
                <span>Session Active</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full" />
                <span>Dashboard Ready</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Users Management */}
        <Users />
      </main>
      
      {/* Footer */}
      <footer className="border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 mt-12">
        <div className="container mx-auto py-6 px-4">
          <div className="flex justify-between items-center text-sm text-muted-foreground">
            <p>Web3 Dashboard • Powered by React, TypeScript & .NET 9</p>
            <p>Connected: {address?.slice(0, 6)}...{address?.slice(-4)}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default DashboardPage;