import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';
import type { User, Business, ChatMessage, DashboardStats } from './types';

interface AppState {
  // Auth
  isAuthenticated: boolean;
  currentUser: User | null;
  currentBusiness: Business | null;

  // Auth flow
  selectedCategory: string;
  phoneNumber: string;
  userName: string;
  businessName: string;
  businessAddress: string;
  businessEmail: string;

  // Chat
  chatMessages: ChatMessage[];
  isChatLoading: boolean;

  // Dashboard
  dashboardStats: DashboardStats | null;
  isLoadingStats: boolean;

  // Notifications
  isNotificationOpen: boolean;
  unreadCount: number;

  // Language
  language: 'en' | 'bn';

  // Theme
  theme: 'light' | 'dark' | 'system';

  // Global Search
  isSearchOpen: boolean;
  recentSearches: string[];

  // Actions
  setAuth: (user: User, business: Business) => void;
  logout: () => void;
  setSelectedCategory: (category: string) => void;
  isRegistering: boolean;
  setPhoneNumber: (phone: string, isRegistering?: boolean) => void;
  setUserName: (name: string) => void;
  setBusinessName: (name: string) => void;
  setBusinessAddress: (address: string) => void;
  setBusinessEmail: (email: string) => void;
  addChatMessage: (message: ChatMessage) => void;
  setChatLoading: (loading: boolean) => void;
  clearChat: () => void;
  setDashboardStats: (stats: DashboardStats) => void;
  setIsLoadingStats: (loading: boolean) => void;
  setNotificationOpen: (open: boolean) => void;
  setUnreadCount: (count: number) => void;
  setLanguage: (lang: 'en' | 'bn') => void;
  setTheme: (theme: 'light' | 'dark' | 'system') => void;
  setSearchOpen: (open: boolean) => void;
  addRecentSearch: (query: string) => void;
  clearRecentSearches: () => void;
  updateProfile: (user: Partial<User>, business: Partial<Business>) => void;
}

const getDefaultState = () => ({
  isAuthenticated: false,
  currentUser: null,
  currentBusiness: null,
  selectedCategory: '',
  phoneNumber: '',
  isRegistering: false,
  userName: '',
  businessName: '',
  businessAddress: '',
  businessEmail: '',
  chatMessages: [],
  isChatLoading: false,
  dashboardStats: null,
  isLoadingStats: false,
  isNotificationOpen: false,
  unreadCount: 5,
  language: 'en' as const,
  theme: 'light' as const,
  isSearchOpen: false,
  recentSearches: [],
});

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      ...getDefaultState(),

      setAuth: (user, business) => {
        set({
          isAuthenticated: true,
          currentUser: user,
          currentBusiness: business,
        });
      },

      logout: () => {
        set({
          ...getDefaultState(),
        });
      },

      setSelectedCategory: (category) => set({ selectedCategory: category }),
      setPhoneNumber: (phone, isRegistering = true) => set({ phoneNumber: phone, isRegistering }),
      setUserName: (name) => set({ userName: name }),
      setBusinessName: (name) => set({ businessName: name }),
      setBusinessAddress: (address) => set({ businessAddress: address }),
      setBusinessEmail: (email) => set({ businessEmail: email }),

      addChatMessage: (message) =>
        set((state) => ({ chatMessages: [...state.chatMessages, message] })),
      setChatLoading: (loading) => set({ isChatLoading: loading }),
      clearChat: () => set({ chatMessages: [] }),

      setDashboardStats: (stats) => set({ dashboardStats: stats }),
      setIsLoadingStats: (loading) => set({ isLoadingStats: loading }),

      setNotificationOpen: (open) => set({ isNotificationOpen: open }),
      setUnreadCount: (count) => set({ unreadCount: count }),

      setLanguage: (lang) => set({ language: lang }),
      setTheme: (theme) => set({ theme }),

      setSearchOpen: (open) => set({ isSearchOpen: open }),

      addRecentSearch: (query) =>
        set((state) => {
          const filtered = state.recentSearches.filter((s) => s !== query);
          return { recentSearches: [query, ...filtered].slice(0, 10) };
        }),
      clearRecentSearches: () => set({ recentSearches: [] }),

      updateProfile: (userUpdate, businessUpdate) =>
        set((state) => ({
          currentUser: state.currentUser ? { ...state.currentUser, ...userUpdate } : state.currentUser,
          currentBusiness: state.currentBusiness ? { ...state.currentBusiness, ...businessUpdate } : state.currentBusiness,
        })),
    }),
    {
      name: 'hellokhata-storage',
      storage: createJSONStorage(() => {
        const inMemory: Record<string, string | null> = {};
        return {
          getItem: async (name) => {
            try {
              if (Platform.OS === 'web') return localStorage.getItem(name);
              const value = await AsyncStorage.getItem(name);
              return value;
            } catch (e) {
              console.warn('Storage getItem failed, using fallback', e);
              return inMemory[name] || null;
            }
          },
          setItem: async (name, value) => {
            try {
              if (Platform.OS === 'web') {
                localStorage.setItem(name, value);
              } else {
                await AsyncStorage.setItem(name, value);
              }
            } catch (e) {
              console.warn('Storage setItem failed, using fallback', e);
              inMemory[name] = value;
            }
          },
          removeItem: async (name) => {
            try {
              if (Platform.OS === 'web') {
                localStorage.removeItem(name);
              } else {
                await AsyncStorage.removeItem(name);
              }
            } catch (e) {
              console.warn('Storage removeItem failed, using fallback', e);
              delete inMemory[name];
            }
          },
        };
      }),
      partialize: (state) => ({
        isAuthenticated: state.isAuthenticated,
        currentUser: state.currentUser,
        currentBusiness: state.currentBusiness,
        selectedCategory: state.selectedCategory,
        phoneNumber: state.phoneNumber,
        userName: state.userName,
        businessName: state.businessName,
        businessAddress: state.businessAddress,
        businessEmail: state.businessEmail,
        chatMessages: state.chatMessages,
        language: state.language,
        theme: state.theme,
        recentSearches: state.recentSearches,
      }), // only persist specific keys
    }
  )
);
