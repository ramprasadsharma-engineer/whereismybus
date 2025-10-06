// Authentication service with offline support
export interface User {
  id: string;
  email: string;
  name: string;
  phone?: string;
  preferences: UserPreferences;
  favoriteRoutes: string[];
  notifications: NotificationSettings;
  createdAt: string;
  lastLogin: string;
}

export interface UserPreferences {
  defaultCity: string;
  preferredProvider: string;
  crowdLevelAlert: 'Low' | 'Medium' | 'High';
  notificationRadius: number; // in km
  language: 'en' | 'hi' | 'kn' | 'te' | 'ta';
  theme: 'light' | 'dark' | 'auto';
}

export interface NotificationSettings {
  busArrival: boolean;
  routeUpdates: boolean;
  crowdAlerts: boolean;
  serviceDisruptions: boolean;
  promotions: boolean;
  push: boolean;
  email: boolean;
  sms: boolean;
}

class AuthService {
  private user: User | null = null;
  private authTokens: { access: string; refresh: string } | null = null;
  private isOnline = navigator.onLine;

  constructor() {
    this.loadFromStorage();
    this.setupOnlineListener();
  }

  private setupOnlineListener() {
    window.addEventListener('online', () => {
      this.isOnline = true;
      this.syncOfflineData();
    });
    
    window.addEventListener('offline', () => {
      this.isOnline = false;
    });
  }

  private loadFromStorage() {
    try {
      const userData = localStorage.getItem('user');
      const tokens = localStorage.getItem('authTokens');
      
      if (userData) {
        this.user = JSON.parse(userData);
      }
      
      if (tokens) {
        this.authTokens = JSON.parse(tokens);
      }
    } catch (error) {
      console.error('Error loading auth data from storage:', error);
      this.clearStorage();
    }
  }

  private saveToStorage() {
    try {
      if (this.user) {
        localStorage.setItem('user', JSON.stringify(this.user));
      }
      
      if (this.authTokens) {
        localStorage.setItem('authTokens', JSON.stringify(this.authTokens));
      }
    } catch (error) {
      console.error('Error saving auth data to storage:', error);
    }
  }

  private clearStorage() {
    localStorage.removeItem('user');
    localStorage.removeItem('authTokens');
    localStorage.removeItem('offlineActions');
  }

  async register(email: string, password: string, name: string, phone?: string): Promise<User> {
    try {
      if (this.isOnline) {
        // Online registration
        const response = await fetch('/api/auth/register', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password, name, phone }),
        });

        if (!response.ok) {
          throw new Error('Registration failed');
        }

        const data = await response.json();
        this.user = data.user;
        this.authTokens = data.tokens;
        this.saveToStorage();
        
        return this.user;
      } else {
        // Offline registration - store for later sync
        const tempUser: User = {
          id: `temp_${Date.now()}`,
          email,
          name,
          phone,
          preferences: this.getDefaultPreferences(),
          favoriteRoutes: [],
          notifications: this.getDefaultNotificationSettings(),
          createdAt: new Date().toISOString(),
          lastLogin: new Date().toISOString(),
        };

        this.user = tempUser;
        this.saveToStorage();
        this.queueOfflineAction('register', { email, password, name, phone });
        
        return tempUser;
      }
    } catch (error) {
      console.error('Registration error:', error);
      throw error;
    }
  }

  async login(email: string, password: string): Promise<User> {
    try {
      if (this.isOnline) {
        const response = await fetch('/api/auth/login', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
          throw new Error('Login failed');
        }

        const data = await response.json();
        this.user = data.user;
        this.authTokens = data.tokens;
        this.saveToStorage();
        
        return this.user;
      } else {
        // Check if user exists in local storage
        if (this.user && this.user.email === email) {
          this.user.lastLogin = new Date().toISOString();
          this.saveToStorage();
          return this.user;
        } else {
          throw new Error('Offline login failed - user not found');
        }
      }
    } catch (error) {
      console.error('Login error:', error);
      throw error;
    }
  }

  async logout(): Promise<void> {
    try {
      if (this.isOnline && this.authTokens) {
        await fetch('/api/auth/logout', {
          method: 'POST',
          headers: {
            'Authorization': `Bearer ${this.authTokens.access}`,
          },
        });
      }
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      this.user = null;
      this.authTokens = null;
      this.clearStorage();
    }
  }

  getCurrentUser(): User | null {
    return this.user;
  }

  isAuthenticated(): boolean {
    return this.user !== null;
  }

  async updateUserPreferences(preferences: Partial<UserPreferences>): Promise<void> {
    if (!this.user) {
      throw new Error('User not authenticated');
    }

    this.user.preferences = { ...this.user.preferences, ...preferences };
    this.saveToStorage();

    if (this.isOnline) {
      try {
        await fetch('/api/user/preferences', {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${this.authTokens?.access}`,
          },
          body: JSON.stringify(preferences),
        });
      } catch (error) {
        console.error('Error updating preferences online:', error);
        this.queueOfflineAction('updatePreferences', preferences);
      }
    } else {
      this.queueOfflineAction('updatePreferences', preferences);
    }
  }

  async addFavoriteRoute(routeId: string): Promise<void> {
    if (!this.user) {
      throw new Error('User not authenticated');
    }

    if (!this.user.favoriteRoutes.includes(routeId)) {
      this.user.favoriteRoutes.push(routeId);
      this.saveToStorage();

      if (this.isOnline) {
        try {
          await fetch('/api/user/favorites', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${this.authTokens?.access}`,
            },
            body: JSON.stringify({ routeId }),
          });
        } catch (error) {
          console.error('Error adding favorite route online:', error);
          this.queueOfflineAction('addFavorite', { routeId });
        }
      } else {
        this.queueOfflineAction('addFavorite', { routeId });
      }
    }
  }

  async removeFavoriteRoute(routeId: string): Promise<void> {
    if (!this.user) {
      throw new Error('User not authenticated');
    }

    this.user.favoriteRoutes = this.user.favoriteRoutes.filter(id => id !== routeId);
    this.saveToStorage();

    if (this.isOnline) {
      try {
        await fetch(`/api/user/favorites/${routeId}`, {
          method: 'DELETE',
          headers: {
            'Authorization': `Bearer ${this.authTokens?.access}`,
          },
        });
      } catch (error) {
        console.error('Error removing favorite route online:', error);
        this.queueOfflineAction('removeFavorite', { routeId });
      }
    } else {
      this.queueOfflineAction('removeFavorite', { routeId });
    }
  }

  private queueOfflineAction(action: string, data: any) {
    try {
      const offlineActions = JSON.parse(localStorage.getItem('offlineActions') || '[]');
      offlineActions.push({
        id: Date.now().toString(),
        action,
        data,
        timestamp: new Date().toISOString(),
      });
      localStorage.setItem('offlineActions', JSON.stringify(offlineActions));
    } catch (error) {
      console.error('Error queuing offline action:', error);
    }
  }

  private async syncOfflineData() {
    try {
      const offlineActions = JSON.parse(localStorage.getItem('offlineActions') || '[]');
      
      for (const action of offlineActions) {
        try {
          switch (action.action) {
            case 'register':
              await this.register(action.data.email, action.data.password, action.data.name, action.data.phone);
              break;
            case 'updatePreferences':
              await this.updateUserPreferences(action.data);
              break;
            case 'addFavorite':
              await this.addFavoriteRoute(action.data.routeId);
              break;
            case 'removeFavorite':
              await this.removeFavoriteRoute(action.data.routeId);
              break;
          }
        } catch (error) {
          console.error(`Error syncing offline action ${action.action}:`, error);
        }
      }
      
      // Clear synced actions
      localStorage.removeItem('offlineActions');
    } catch (error) {
      console.error('Error syncing offline data:', error);
    }
  }

  private getDefaultPreferences(): UserPreferences {
    return {
      defaultCity: 'Bangalore',
      preferredProvider: 'BMTC',
      crowdLevelAlert: 'Medium',
      notificationRadius: 5,
      language: 'en',
      theme: 'auto',
    };
  }

  private getDefaultNotificationSettings(): NotificationSettings {
    return {
      busArrival: true,
      routeUpdates: true,
      crowdAlerts: true,
      serviceDisruptions: true,
      promotions: false,
      push: true,
      email: true,
      sms: false,
    };
  }
}

export const authService = new AuthService();

export const initializeAuth = async (): Promise<User | null> => {
  return authService.getCurrentUser();
};

export const getCurrentUser = (): User | null => {
  return authService.getCurrentUser();
};
