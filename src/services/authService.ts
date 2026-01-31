/**
 * Authentication Service
 * Handles user authentication (sign up, login, logout, session management)
 */

export interface User {
  id: string;
  email: string;
  name: string;
  createdAt: Date;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  user?: User;
  token?: string;
}

class AuthService {
  private readonly DB_KEY = 'packwise_users';
  private readonly SESSION_KEY = 'packwise_session';
  private readonly TOKEN_PREFIX = 'packwise_token_';

  /**
   * Sign up a new user
   */
  async signup(email: string, password: string, name: string): Promise<AuthResponse> {
    try {
      // Validate input
      if (!email || !password || !name) {
        return {
          success: false,
          message: 'Email, password, and name are required'
        };
      }

      // Validate email format
      if (!this.isValidEmail(email)) {
        return {
          success: false,
          message: 'Invalid email format'
        };
      }

      // Validate password strength
      if (password.length < 6) {
        return {
          success: false,
          message: 'Password must be at least 6 characters long'
        };
      }

      // Check if user already exists
      const users = this.getAllUsers();
      if (users.some(u => u.email === email)) {
        return {
          success: false,
          message: 'Email already registered'
        };
      }

      // Create new user
      const user: User = {
        id: this.generateId(),
        email,
        name,
        createdAt: new Date()
      };

      // Hash password and store
      const passwordHash = await this.hashPassword(password);
      const userData = {
        ...user,
        passwordHash
      };

      // Store user in localStorage (in production, use backend)
      users.push(userData);
      localStorage.setItem(this.DB_KEY, JSON.stringify(users));

      // Create session
      const token = this.generateToken(user.id);
      this.setSession(user, token);

      return {
        success: true,
        message: 'Sign up successful!',
        user,
        token
      };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Sign up failed';
      return {
        success: false,
        message: errorMsg
      };
    }
  }

  /**
   * Login an existing user
   */
  async login(email: string, password: string): Promise<AuthResponse> {
    try {
      // Validate input
      if (!email || !password) {
        return {
          success: false,
          message: 'Email and password are required'
        };
      }

      // Find user
      const users = this.getAllUsers();
      const userData = users.find(u => u.email === email);

      if (!userData) {
        return {
          success: false,
          message: 'Invalid email or password'
        };
      }

      // Verify password
      const isValid = await this.verifyPassword(password, userData.passwordHash);
      if (!isValid) {
        return {
          success: false,
          message: 'Invalid email or password'
        };
      }

      // Create session
      const user: User = {
        id: userData.id,
        email: userData.email,
        name: userData.name,
        createdAt: userData.createdAt
      };

      const token = this.generateToken(user.id);
      this.setSession(user, token);

      return {
        success: true,
        message: 'Login successful!',
        user,
        token
      };
    } catch (error) {
      const errorMsg = error instanceof Error ? error.message : 'Login failed';
      return {
        success: false,
        message: errorMsg
      };
    }
  }

  /**
   * Logout current user
   */
  logout(): void {
    localStorage.removeItem(this.SESSION_KEY);
  }

  /**
   * Get current session
   */
  getCurrentSession(): { user: User; token: string } | null {
    const session = localStorage.getItem(this.SESSION_KEY);
    if (!session) return null;

    try {
      return JSON.parse(session);
    } catch {
      return null;
    }
  }

  /**
   * Check if user is authenticated
   */
  isAuthenticated(): boolean {
    return this.getCurrentSession() !== null;
  }

  /**
   * Get current user
   */
  getCurrentUser(): User | null {
    const session = this.getCurrentSession();
    return session?.user ?? null;
  }

  /**
   * Demo login for testing (uses demo credentials)
   */
  async demoLogin(): Promise<AuthResponse> {
    const demoUser: User = {
      id: 'demo_user_123',
      email: 'demo@packwise.app',
      name: 'Demo User',
      createdAt: new Date()
    };

    const token = this.generateToken(demoUser.id);
    this.setSession(demoUser, token);

    return {
      success: true,
      message: 'Demo login successful!',
      user: demoUser,
      token
    };
  }

  // Private helper methods

  private getAllUsers(): any[] {
    const stored = localStorage.getItem(this.DB_KEY);
    return stored ? JSON.parse(stored) : [];
  }

  private setSession(user: User, token: string): void {
    const session = { user, token };
    localStorage.setItem(this.SESSION_KEY, JSON.stringify(session));
  }

  private isValidEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private generateId(): string {
    return `user_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private generateToken(userId: string): string {
    return `${this.TOKEN_PREFIX}${userId}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
  }

  private async hashPassword(password: string): Promise<string> {
    // Simple hash for demo purposes (in production, use bcrypt or similar)
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    const hashHex = hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
    return hashHex;
  }

  private async verifyPassword(password: string, hash: string): Promise<boolean> {
    const hashedPassword = await this.hashPassword(password);
    return hashedPassword === hash;
  }
}

export default new AuthService();
