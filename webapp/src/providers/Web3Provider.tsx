// src/providers/Web3Provider.tsx
import '@rainbow-me/rainbowkit/styles.css';
import {
  getDefaultConfig,
  RainbowKitProvider,
  darkTheme,
} from '@rainbow-me/rainbowkit';
import { WagmiProvider } from 'wagmi';
import { mainnet, sepolia } from 'wagmi/chains';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

const projectId =
  import.meta.env.VITE_WALLETCONNECT_PROJECT_ID ||
  '2f05a7cfe0b2c8c8e5e5e5e5e5e5e5e5';

console.log('Web3Provider initializing with projectId:', projectId);

const config = getDefaultConfig({
  appName: 'Web3 Application',
  projectId,
  chains: [mainnet, sepolia],
  ssr: false,
});

const queryClient = new QueryClient();

export const Web3Provider = ({ children }: { children: React.ReactNode }) => {
  console.log('Web3Provider rendering...');
  return (
    <QueryClientProvider client={queryClient}>
      <WagmiProvider config={config}>
        <RainbowKitProvider theme={darkTheme()}>
          {children}
        </RainbowKitProvider>
      </WagmiProvider>
    </QueryClientProvider>
  );
};
