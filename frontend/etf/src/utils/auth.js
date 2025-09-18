const API_BASE_URL = 'http://localhost:8080';

export const authService = {
  login: async (username, password) => {
    try {
      const formData = new FormData();
      formData.append('username', username);
      formData.append('password', password);

      const response = await fetch(API_BASE_URL + '/api/auth/login', {
        method: 'POST',
        body: formData,
        credentials: 'include', 
      });

      if (response.ok) {
        const data = await response.json();

        const userResponse = await fetch(API_BASE_URL + '/api/auth/check-auth', {
          credentials: 'include'
        });
        
        if (userResponse.ok) {
          const userData = await userResponse.json();
          if (userData.authenticated === false) {
            throw new Error('Authentication failed');
          }
          return userData;
        }
        
        return { username };
      } else {
        const errorText = await response.text();
        console.error('Login failed:', errorText);
        throw new Error('Invalid username or password');
      }
    } catch (error) {
      console.error('Login error:', error);
      if (error.message === 'Invalid username or password' || error.message === 'Authentication failed') {
        throw error;
      }
      throw new Error('Login failed - network error');
    }
  },

  register: async (username, password) => {
    try {
      const response = await fetch(API_BASE_URL + '/api/auth/register', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ username, password }),
        credentials: 'include',
      });

      if (response.ok) {
        return await authService.login(username, password);
      } else {
        const errorText = await response.text();
        let detailedError;
        try {
          const errorJson = JSON.parse(errorText);
          detailedError = errorJson.message || errorJson.error || 'Registration failed';
        } catch (parseError) {
          detailedError = errorText || 'Registration failed';
        }
        throw new Error(detailedError);
      }
    } catch (error) {
      console.error('Registration error:', error);
      if (error.message.includes('already exists') || error.message.includes('required') || error.message.includes('already taken')) {
        throw error;
      }
      throw new Error('Registration failed - network error');
    }
  },

  logout: async () => {
    try {
      await fetch(API_BASE_URL + '/api/auth/logout', {
        method: 'POST',
        credentials: 'include'
      });
    } catch (error) {
      console.log('Logout request failed, but continuing logout:', error);
    }
  },

  checkAuth: async () => {
    try {
      const response = await fetch(API_BASE_URL + '/api/auth/check-auth', {
        credentials: 'include'
      });
      
      if (response.ok) {
        const userData = await response.json();
        if (userData.authenticated === false) {
          return null;
        }
        return userData;
      }
      return null;
    } catch (error) {
      console.error('Auth check error:', error);
      return null;
    }
  },

  getRequestOptions: () => ({
    credentials: 'include' 
  }),

  getCurrentUser: async () => {
    try {
      const response = await fetch(API_BASE_URL + '/api/auth/user', {
        credentials: 'include'
      });

      if (response.ok) {
        return await response.json();
      } else if (response.status === 401) {
        return null; 
      }
    } catch (error) {
      console.error('Get current user error:', error);
    }
    return null;
  }
};