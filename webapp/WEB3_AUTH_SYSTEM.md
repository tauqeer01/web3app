# Web3 Authentication System

This application now features a complete **Web3 Wallet Authentication System** with secure login/logout functionality and protected dashboard access.

## 🔐 Authentication Flow

### 1. **Landing Page (Login)**
- Users are presented with a clean, professional login interface
- **Connect Wallet Button** - powered by RainbowKit for multiple wallet support
- **Sign Message Button** - appears after wallet connection

### 2. **Authentication Process**
1. **Connect Wallet**: User connects their Web3 wallet (MetaMask, WalletConnect, etc.)
2. **Request Message**: Frontend requests a unique nonce message from the backend
3. **Sign Message**: User signs the message with their wallet (no gas fees)
4. **Verify Signature**: Backend verifies the signature and creates/retrieves user
5. **Session Creation**: Secure session established with wallet address
6. **Dashboard Redirect**: User redirected to protected dashboard

### 3. **Dashboard Access**
- **Protected Route**: Only authenticated users can access
- **User Management**: Complete CRUD operations for users
- **Profile Display**: Shows connected wallet address and user info
- **Secure Logout**: Clears session and redirects to login

## 🏗 Technical Architecture

### **Backend API Endpoints**

#### `POST /api/auth/request-message`
```json
Request: { "address": "0x..." }
Response: { "message": "Please sign this message to login. Nonce: abc123" }
```

#### `POST /api/auth/verify`
```json
Request: { 
  "address": "0x...", 
  "message": "Please sign...", 
  "signature": "0x..." 
}
Response: { 
  "success": true, 
  "user": { "id": 1, "walletAddress": "0x...", ... } 
}
```

#### `GET /api/auth/profile`
```json
Response: { "id": 1, "walletAddress": "0x...", "name": "...", ... }
```

#### `POST /api/auth/logout`
```json
Response: { "success": true }
```

### **Frontend Components**

#### **Web3Provider** (`src/providers/Web3Provider.tsx`)
- Wraps app with Wagmi and RainbowKit providers
- Supports multiple chains: Mainnet, Polygon, Sepolia
- Dark theme integration with shadcn/ui

#### **AuthContext** (`src/context/AuthContext.tsx`)
- Manages authentication state globally
- Handles login/logout flows
- Auto-loads user session on app start
- TypeScript-safe context with proper error handling

#### **LoginPage** (`src/pages/LoginPage.tsx`)
- Beautiful, responsive login interface
- Wallet connection with RainbowKit
- Loading states and user feedback
- Feature highlights and security information

#### **DashboardPage** (`src/pages/DashboardPage.tsx`)
- Protected dashboard with user management
- Profile display with wallet address
- Users CRUD operations (moved from main app)
- Secure logout functionality

## 🎯 User Experience Flow

### **New User Journey**
1. **Landing**: Arrives at login page
2. **Connect**: Clicks "Connect Wallet" button
3. **Choose**: Selects wallet from RainbowKit modal
4. **Approve**: Approves connection in wallet
5. **Sign**: Clicks "Sign Message to Login"
6. **Authenticate**: Signs message in wallet (free)
7. **Access**: Redirected to dashboard automatically

### **Returning User Journey**
1. **Landing**: Arrives at login page
2. **Auto-Check**: App checks for existing session
3. **Redirect**: If session valid, redirects to dashboard
4. **Fresh Login**: If session expired, follows new user flow

### **Dashboard Experience**
1. **Welcome**: Personalized dashboard greeting
2. **Profile**: Wallet address displayed in header
3. **Users**: Full CRUD operations with React Query
4. **Toast**: Success/error feedback for all actions
5. **Logout**: Secure session cleanup

## 🔧 Configuration

### **Environment Setup**
```bash
# Install dependencies
npm install @rainbow-me/rainbowkit wagmi viem @tanstack/react-query

# Backend packages
dotnet add package Nethereum.Signer
```

### **Wallet Configuration**
Update `src/providers/Web3Provider.tsx`:
```typescript
const config = getDefaultConfig({
  appName: 'Your App Name',
  projectId: 'YOUR_WALLETCONNECT_PROJECT_ID', // Get from WalletConnect Cloud
  chains: [mainnet, polygon, sepolia],
});
```

### **API Configuration**
Update `src/services/api.ts` for your backend URL:
```typescript
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';
```

## 🛡 Security Features

### **Message Signing**
- **Unique Nonces**: Each login request gets a unique nonce
- **Message Format**: Clear, readable message format
- **No Gas Fees**: Signing messages is free for users
- **Wallet Verification**: Cryptographically proves wallet ownership

### **Session Management**
- **Server-Side Sessions**: Secure session storage in ASP.NET Core
- **HttpOnly Cookies**: Session cookies not accessible via JavaScript
- **Auto-Expiration**: Sessions expire after inactivity
- **Secure Logout**: Complete session cleanup

### **Route Protection**
- **Frontend Guards**: React Router protection for dashboard
- **Backend Authorization**: API endpoints check session validity
- **Auto-Redirect**: Unauthenticated users redirected to login

## 🎨 UI/UX Features

### **Modern Design**
- **shadcn/ui Components**: Consistent, professional styling
- **Dark Theme Support**: RainbowKit dark theme integration
- **Responsive Layout**: Mobile-first responsive design
- **Loading States**: Visual feedback for all async operations

### **Wallet Integration**
- **Multiple Wallets**: MetaMask, WalletConnect, Rainbow, etc.
- **Chain Support**: Mainnet, Polygon, Sepolia
- **Connection Status**: Clear wallet connection indicators
- **Address Display**: Truncated address format (0x1234...5678)

### **Error Handling**
- **Toast Notifications**: Success/error feedback
- **Graceful Failures**: Proper error boundaries
- **Retry Logic**: Automatic retry for failed requests
- **User Guidance**: Clear error messages and next steps

## 🧪 Testing the System

### **Login Flow Testing**
1. Navigate to `http://localhost:3000`
2. Click "Connect Wallet"
3. Select your wallet and approve connection
4. Click "Sign Message to Login"
5. Sign the message in your wallet
6. Verify redirect to dashboard

### **Session Persistence**
1. Complete login flow
2. Refresh the page
3. Verify you remain logged in
4. Close and reopen browser
5. Check session persistence

### **Logout Testing**
1. Access dashboard while logged in
2. Click "Logout" button
3. Verify redirect to login page
4. Try accessing `/dashboard` directly
5. Confirm redirect back to login

## 🚀 Deployment Considerations

### **Environment Variables**
```bash
# Frontend (.env)
VITE_API_URL=https://your-api.domain.com/api

# Backend (appsettings.json)
"ConnectionStrings": {
  "DefaultConnection": "your-production-db-string"
}
```

### **Security Headers**
- Configure CORS for production domains
- Set secure cookie policies
- Enable HTTPS enforcement
- Configure CSP headers

### **Performance**
- React Query caching for optimal performance
- Lazy loading for dashboard components
- Optimized wallet connection handling
- Efficient session management

The authentication system provides enterprise-grade security with an excellent user experience, making Web3 login as simple as traditional authentication while maintaining the security benefits of blockchain technology.