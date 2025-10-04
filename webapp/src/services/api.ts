import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

export interface User {
  id: number;
  name: string;
  email: string;
  walletAddress: string;
  createdAt: string;
  updatedAt: string | null;
}

export interface CreateUserRequest {
  name: string;
  email: string;
  walletAddress?: string;
}

export interface UpdateUserRequest {
  id: number;
  name: string;
  email: string;
  walletAddress?: string;
}

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Important for session management
});

// Add request interceptor for debugging
apiClient.interceptors.request.use(
  (config) => {
    console.log('API Request:', config.method?.toUpperCase(), config.url, config.data);
    return config;
  },
  (error) => {
    console.error('API Request Error:', error);
    return Promise.reject(error);
  }
);

// Add response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    console.log('API Response:', response.status, response.data);
    return response;
  },
  (error) => {
    console.error('API Response Error:', error.response?.status, error.response?.data || error.message);
    return Promise.reject(error);
  }
);

// User API methods
export const userApi = {
  // Get all users
  getUsers: async (): Promise<User[]> => {
    const response = await apiClient.get<User[]>('/users');
    return response.data;
  },

  // Get user by ID
  getUser: async (id: number): Promise<User> => {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  },

  // Create new user
  createUser: async (user: CreateUserRequest): Promise<User> => {
    const response = await apiClient.post<User>('/users', user);
    return response.data;
  },

  // Update user
  updateUser: async (user: UpdateUserRequest): Promise<void> => {
    await apiClient.put(`/users/${user.id}`, user);
  },

  // Delete user
  deleteUser: async (id: number): Promise<void> => {
    await apiClient.delete(`/users/${id}`);
  },
};

// Authentication API methods
export const authApi = {
  // Request message for wallet authentication
  requestMessage: async (walletAddress: string): Promise<{ message: string }> => {
    const response = await apiClient.post<{ message: string }>('/auth/request-message', { 
      address: walletAddress 
    });
    return response.data;
  },

  // Verify wallet signature
  verifySignature: async (address: string, message: string, signature: string): Promise<{ success: boolean; user: User }> => {
    const response = await apiClient.post<{ success: boolean; user: User }>('/auth/verify', { 
      address, 
      message, 
      signature 
    });
    return response.data;
  },

  // Get current user profile
  getProfile: async (): Promise<User | null> => {
    try {
      const response = await apiClient.get<User>('/auth/profile');
      return response.data;
    } catch (error) {
      return null;
    }
  },

  // Logout user
  logout: async (): Promise<{ success: boolean }> => {
    const response = await apiClient.post<{ success: boolean }>('/auth/logout');
    return response.data;
  },
};

// Wallet API methods (for Web3 integration)
export const walletApi = {
  // Connect wallet (placeholder for Web3 integration)
  connectWallet: async (): Promise<string> => {
    // This will be implemented with Web3 library
    throw new Error('Wallet connection not implemented yet');
  },

  // Disconnect wallet
  disconnectWallet: async (): Promise<void> => {
    // Clear wallet session
    await authApi.logout();
  },
};




export default apiClient;