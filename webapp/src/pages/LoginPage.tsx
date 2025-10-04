import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { WalletIcon, ShieldCheckIcon, UsersIcon } from 'lucide-react';

const LoginPage = () => {
  const { user, login, isConnected, loading } = useAuth();
  const navigate = useNavigate();
  const [hasRedirected, setHasRedirected] = useState(false);

  // Add debugging
  useEffect(() => {
    console.log('LoginPage mounted');
    console.log('User:', user);
    console.log('IsConnected:', isConnected);
    console.log('Loading:', loading);
  }, [user, isConnected, loading]);

  // Redirect to dashboard if already logged in - but only after loading is complete and prevent multiple redirects
  useEffect(() => {
    if (!loading && user && isConnected && !hasRedirected) {
      console.log('Redirecting to dashboard...');
      setHasRedirected(true);
      setTimeout(() => {
        navigate('/dashboard');
      }, 500);
    }
  }, [user, loading, isConnected, hasRedirected, navigate]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-muted flex items-center justify-center p-4">
      <div className="w-full max-w-md space-y-6">
        {/* Debug Info */}
        <div className="text-xs text-muted-foreground text-center">
          Debug: LoginPage is rendering | Connected: {isConnected ? 'Yes' : 'No'} | User: {user ? 'Logged in' : 'Not logged in'}
        </div>

        {/* Header */}
        <div className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <div className="p-3 bg-primary/10 rounded-full">
              <WalletIcon className="h-8 w-8 text-primary" />
            </div>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Welcome to Web3 App</h1>
          <p className="text-muted-foreground">
            Connect your wallet to access the dashboard
          </p>
        </div>

        {/* Login Card */}
        <Card>
          <CardHeader className="text-center">
            <CardTitle className="flex items-center justify-center gap-2">
              <ShieldCheckIcon className="h-5 w-5" />
              Wallet Authentication
            </CardTitle>
            <CardDescription>
              Secure login using your Web3 wallet signature
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Connect Wallet Button */}
            <div className="flex justify-center">
              <ConnectButton />
            </div>

            {/* Login Button */}
            {isConnected && !user && (
              <Button 
                onClick={login} 
                disabled={loading}
                className="w-full gap-2"
                size="lg"
              >
                <WalletIcon className="h-4 w-4" />
                {loading ? 'Authenticating...' : 'Sign Message to Login'}
              </Button>
            )}

            {/* Info Text */}
            <div className="text-sm text-muted-foreground text-center space-y-2">
              <p>
                We'll ask you to sign a message to verify your wallet ownership.
              </p>
              <p>
                This doesn't cost any gas fees and keeps your wallet secure.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Features */}
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <UsersIcon className="h-5 w-5" />
              Dashboard Features
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Manage users and profiles
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Wallet address integration
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Secure Web3 authentication
              </li>
              <li className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 bg-primary rounded-full" />
                Real-time data synchronization
              </li>
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default LoginPage;