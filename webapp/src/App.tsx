import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClientWrapper } from './components/QueryClientWrapper';
import { Web3Provider } from './providers/Web3Provider';
import { AuthProvider } from './context/AuthContext';
import { Toaster } from './components/toaster';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

function App() {
  console.log('App component rendering...');
  console.log('Environment variables:', {
    VITE_WALLETCONNECT_PROJECT_ID: import.meta.env.VITE_WALLETCONNECT_PROJECT_ID,
    VITE_API_URL: import.meta.env.VITE_API_URL,
  });

  return (
   <Web3Provider>
      <AuthProvider>
        <Router>
          <Routes>
            <Route path="/" element={<LoginPage />} />
            <Route path="/dashboard" element={<DashboardPage />} />
          </Routes>
        </Router>
        <Toaster />
        <ReactQueryDevtools initialIsOpen={false} />
      </AuthProvider>
    </Web3Provider>
  );
}

export default App;
