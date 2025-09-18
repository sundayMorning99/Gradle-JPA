import { create } from 'zustand';
import { authService } from '../utils/auth';

const API_BASE_URL = 'http://localhost:8080';

export const useStore = create((set, get) => ({
  // Auth state
  user: null,
  isAuthenticated: false,
  authLoading: true,

  // ETF state
  etfs: [],
  etfLoading: false,
  etfSearchTerm: '',
  etfSortBy: 'ticker',
  showEtfModal: false,
  editingEtf: null,
  etfFormData: {
    ticker: '',
    description: '',
    assetClass: '',
    expenseRatio: '',
    isPublic: false
  },

  // Portfolio state
  portfolios: [],
  portfolioLoading: false,
  portfolioSearchTerm: '',
  portfolioSortBy: 'name',
  showPortfolioModal: false,
  editingPortfolio: null,
  portfolioFormData: {
    name: '',
    isPublic: false
  },

  // Portfolio detail state
  currentPortfolio: null,
  portfolioEtfs: [],
  availableEtfs: [],
  showAddEtfModal: false,

  // User management state
  users: [],
  userLoading: false,
  userSearchTerm: '',
  showUserModal: false,
  editingUser: null,
  userFormData: {
    username: '',
    role: 'USER',
    password: '',
    confirmPassword: ''
  },
  userError: '',

  // Profile state
  showPasswordModal: false,
  passwordData: {
    currentPassword: '',
    newPassword: '',
    confirmPassword: ''
  },
  passwordLoading: false,
  passwordError: '',
  passwordSuccess: '',

  // Auth actions
  login: async (username, password) => {
    try {
      const userData = await authService.login(username, password);
      set({ user: userData, isAuthenticated: true });
    } catch (error) {
      throw error;
    }
  },

  register: async (username, password) => {
    try {
      const userData = await authService.register(username, password);
      set({ user: userData, isAuthenticated: true });
      return userData;
    } catch (error) {
      throw error;
    }
  },

  logout: async () => {
    await authService.logout();
    set({ 
      user: null, 
      isAuthenticated: false,
      etfs: [],
      portfolios: [],
      users: []
    });
  },

  checkAuth: async () => {
    try {
      const userData = await authService.checkAuth();
      if (userData) {
        set({ user: userData, isAuthenticated: true, authLoading: false });
      } else {
        set({ user: null, isAuthenticated: false, authLoading: false });
      }
    } catch (error) {
      console.error('Failed to check auth:', error);
      set({ user: null, isAuthenticated: false, authLoading: false });
    }
  },

  // ETF actions
  setEtfSearchTerm: (term) => set({ etfSearchTerm: term }),
  setEtfSortBy: (sortBy) => set({ etfSortBy: sortBy }),
  setShowEtfModal: (show) => set({ showEtfModal: show }),
  setEditingEtf: (etf) => set({ editingEtf: etf }),
  setEtfFormData: (data) => set({ etfFormData: data }),

  fetchEtfs: async () => {
    const { etfSearchTerm, etfSortBy } = get();
    set({ etfLoading: true });
    
    try {
      const params = new URLSearchParams();
      if (etfSearchTerm) params.append('search', etfSearchTerm);
      if (etfSortBy) params.append('sortBy', etfSortBy);
      
      const url = API_BASE_URL + '/api/etfs?' + params.toString();
      const response = await fetch(url, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        set({ etfs: data });
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Failed to fetch ETFs:', error);
    } finally {
      set({ etfLoading: false });
    }
  },

  submitEtf: async (e) => {
    e.preventDefault();
    const { editingEtf, etfFormData } = get();
    
    try {
      const url = editingEtf ? 
        API_BASE_URL + '/api/etfs/' + editingEtf.id : 
        API_BASE_URL + '/api/etfs';
      const method = editingEtf ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          ...etfFormData,
          expenseRatio: parseFloat(etfFormData.expenseRatio)
        })
      });
      
      if (response.ok) {
        get().resetEtfForm();
        set({ showEtfModal: false, editingEtf: null });
        get().fetchEtfs();
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      } else {
        const errorText = await response.text();
        console.error('Failed to save ETF:', response.status, errorText);
      }
    } catch (error) {
      console.error('Failed to save ETF:', error);
    }
  },

  editEtf: (etf) => {
    set({
      editingEtf: etf,
      etfFormData: {
        ticker: etf.ticker,
        description: etf.description,
        assetClass: etf.assetClass,
        expenseRatio: etf.expenseRatio.toString(),
        isPublic: etf.isPublic
      },
      showEtfModal: true
    });
  },

  deleteEtf: async (id) => {
    if (window.confirm('Are you sure you want to delete this ETF?')) {
      try {
        const url = API_BASE_URL + '/api/etfs/' + id;
        const response = await fetch(url, {
          method: 'DELETE',
          credentials: 'include'
        });
        
        if (response.ok) {
          get().fetchEtfs();
        } else if (response.status === 401) {
          set({ user: null, isAuthenticated: false });
        }
      } catch (error) {
        console.error('Failed to delete ETF:', error);
      }
    }
  },

  resetEtfForm: () => set({
    etfFormData: {
      ticker: '',
      description: '',
      assetClass: '',
      expenseRatio: '',
      isPublic: false
    }
  }),

  addEtf: () => {
    set({ editingEtf: null });
    get().resetEtfForm();
    set({ showEtfModal: true });
  },

  setPortfolioSearchTerm: (term) => set({ portfolioSearchTerm: term }),
  setPortfolioSortBy: (sortBy) => set({ portfolioSortBy: sortBy }),
  setShowPortfolioModal: (show) => set({ showPortfolioModal: show }),
  setEditingPortfolio: (portfolio) => set({ editingPortfolio: portfolio }),
  setPortfolioFormData: (data) => set({ portfolioFormData: data }),

  fetchPortfolios: async () => {
    const { portfolioSearchTerm, portfolioSortBy } = get();
    set({ portfolioLoading: true });
    
    try {
      const params = new URLSearchParams();
      if (portfolioSearchTerm) params.append('search', portfolioSearchTerm);
      if (portfolioSortBy) params.append('sortBy', portfolioSortBy);
      
      const url = API_BASE_URL + '/api/portfolios?' + params.toString();
      const response = await fetch(url, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        set({ portfolios: data });
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Failed to fetch portfolios:', error);
    } finally {
      set({ portfolioLoading: false });
    }
  },

  submitPortfolio: async (e) => {
    e.preventDefault();
    const { editingPortfolio, portfolioFormData } = get();
    
    try {
      const url = editingPortfolio ? 
        API_BASE_URL + '/api/portfolios/' + editingPortfolio.id : 
        API_BASE_URL + '/api/portfolios';
      const method = editingPortfolio ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(portfolioFormData)
      });
      
      if (response.ok) {
        get().resetPortfolioForm();
        set({ showPortfolioModal: false, editingPortfolio: null });
        get().fetchPortfolios();
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Failed to save portfolio:', error);
    }
  },

  editPortfolio: (portfolio) => {
    set({
      editingPortfolio: portfolio,
      portfolioFormData: {
        name: portfolio.name,
        isPublic: portfolio.isPublic
      },
      showPortfolioModal: true
    });
  },

  deletePortfolio: async (id) => {
    if (window.confirm('Are you sure you want to delete this portfolio?')) {
      try {
        const url = API_BASE_URL + '/api/portfolios/' + id;
        const response = await fetch(url, {
          method: 'DELETE',
          credentials: 'include'
        });
        
        if (response.ok) {
          get().fetchPortfolios();
        } else if (response.status === 401) {
          set({ user: null, isAuthenticated: false });
        }
      } catch (error) {
        console.error('Failed to delete portfolio:', error);
      }
    }
  },

  resetPortfolioForm: () => set({
    portfolioFormData: {
      name: '',
      isPublic: false
    }
  }),

  addPortfolio: () => {
    set({ editingPortfolio: null });
    get().resetPortfolioForm();
    set({ showPortfolioModal: true });
  },

  // Portfolio detail actions
  setShowAddEtfModal: (show) => set({ showAddEtfModal: show }),

  fetchPortfolioDetail: async (id, navigate) => {
    set({ portfolioLoading: true });
    
    try {
      const portfolioUrl = API_BASE_URL + '/api/portfolios/' + id;
      const etfsUrl = API_BASE_URL + '/api/portfolios/' + id + '/etfs';
      const availableUrl = API_BASE_URL + '/api/etfs';
      
      const [portfolioResponse, etfsResponse, availableResponse] = await Promise.all([
        fetch(portfolioUrl, { credentials: 'include' }),
        fetch(etfsUrl, { credentials: 'include' }),
        fetch(availableUrl, { credentials: 'include' })
      ]);

      if (portfolioResponse.ok) {
        const portfolioData = await portfolioResponse.json();
        set({ currentPortfolio: portfolioData });
      } else if (portfolioResponse.status === 404) {
        navigate('/portfolios');
        return;
      } else if (portfolioResponse.status === 401) {
        set({ user: null, isAuthenticated: false });
        return;
      }

      if (etfsResponse.ok) {
        const etfsData = await etfsResponse.json();
        set({ portfolioEtfs: etfsData });
      }

      if (availableResponse.ok) {
        const availableData = await availableResponse.json();
        set({ availableEtfs: availableData });
      }
    } catch (error) {
      console.error('Failed to fetch portfolio data:', error);
    } finally {
      set({ portfolioLoading: false });
    }
  },

  addEtfToPortfolio: async (portfolioId, etfId) => {
    try {
      const url = API_BASE_URL + '/api/portfolios/' + portfolioId + '/etfs/' + etfId;
      const response = await fetch(url, {
        method: 'POST',
        credentials: 'include'
      });

      if (response.ok) {
        get().fetchPortfolioDetail(portfolioId, () => {});
        set({ showAddEtfModal: false });
      } else if (response.status === 409) {
        alert('ETF is already in this portfolio');
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Failed to add ETF:', error);
    }
  },

  removeEtfFromPortfolio: async (portfolioId, etfId) => {
    if (window.confirm('Are you sure you want to remove this ETF from the portfolio?')) {
      try {
        const url = API_BASE_URL + '/api/portfolios/' + portfolioId + '/etfs/' + etfId;
        const response = await fetch(url, {
          method: 'DELETE',
          credentials: 'include'
        });

        if (response.ok) {
          get().fetchPortfolioDetail(portfolioId, () => {});
        } else if (response.status === 401) {
          set({ user: null, isAuthenticated: false });
        }
      } catch (error) {
        console.error('Failed to remove ETF:', error);
      }
    }
  },

  // User management actions 
  setUserSearchTerm: (term) => set({ userSearchTerm: term }),
  setShowUserModal: (show) => set({ showUserModal: show }),
  setEditingUser: (user) => set({ editingUser: user }),
  setUserFormData: (data) => set({ userFormData: data }),
  setUserError: (error) => set({ userError: error }),

  fetchUsers: async () => {
    const { userSearchTerm } = get();
    set({ userLoading: true });
    
    try {
      const params = new URLSearchParams();
      if (userSearchTerm) params.append('search', userSearchTerm);
      
      const url = API_BASE_URL + '/api/auth/users?' + params.toString();
      const response = await fetch(url, {
        credentials: 'include'
      });
      
      if (response.ok) {
        const data = await response.json();
        set({ users: data });
      } else if (response.status === 401) {
        set({ user: null, isAuthenticated: false });
      }
    } catch (error) {
      console.error('Failed to fetch users:', error);
    } finally {
      set({ userLoading: false });
    }
  },

  submitUser: async (e) => {
    e.preventDefault();
    const { editingUser, userFormData } = get();
    set({ userError: '' });

    if (!editingUser && userFormData.password !== userFormData.confirmPassword) {
      set({ userError: 'Passwords do not match' });
      return;
    }

    try {
      const url = editingUser ? 
        API_BASE_URL + '/api/auth/users/' + editingUser.id : 
        API_BASE_URL + '/api/auth/users';
      const method = editingUser ? 'PUT' : 'POST';
      
      const requestBody = editingUser ? {
        username: userFormData.username,
        role: userFormData.role,
        newPassword: userFormData.password || null
      } : {
        username: userFormData.username,
        role: userFormData.role,
        password: userFormData.password
      };
      
      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify(requestBody)
      });
      
      if (response.ok) {
        get().resetUserForm();
        set({ showUserModal: false, editingUser: null });
        get().fetchUsers();
      } else {
        const errorText = await response.text();
        set({ userError: errorText || 'Failed to save user' });
      }
    } catch (error) {
      set({ userError: 'Network error occurred' });
    }
  },

  editUser: (user) => {
    set({
      editingUser: user,
      userFormData: {
        username: user.username,
        role: user.role,
        password: '',
        confirmPassword: ''
      },
      userError: '',
      showUserModal: true
    });
  },

  deleteUser: async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        const url = API_BASE_URL + '/api/auth/users/' + id;
        const response = await fetch(url, {
          method: 'DELETE',
          credentials: 'include'
        });
        
        if (response.ok) {
          get().fetchUsers();
        } else {
          const errorText = await response.text();
          alert(errorText || 'Failed to delete user');
        }
      } catch (error) {
        alert('Network error occurred');
      }
    }
  },

  resetUserForm: () => set({
    userFormData: {
      username: '',
      role: 'USER',
      password: '',
      confirmPassword: ''
    },
    userError: ''
  }),

  addUser: () => {
    set({ editingUser: null });
    get().resetUserForm();
    set({ showUserModal: true });
  },

  // Profile actions 
  setShowPasswordModal: (show) => set({ showPasswordModal: show }),
  setPasswordData: (data) => set({ passwordData: data }),
  setPasswordError: (error) => set({ passwordError: error }),
  setPasswordSuccess: (success) => set({ passwordSuccess: success }),

  changePassword: async (e) => {
    e.preventDefault();
    const { passwordData } = get();
    set({ passwordLoading: true, passwordError: '', passwordSuccess: '' });

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      set({ passwordError: 'New passwords do not match', passwordLoading: false });
      return;
    }

    try {
      const url = API_BASE_URL + '/api/auth/change-password';
      const response = await fetch(url, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include',
        body: JSON.stringify({
          currentPassword: passwordData.currentPassword,
          newPassword: passwordData.newPassword
        })
      });

      if (response.ok) {
        set({ 
          passwordSuccess: 'Password changed successfully',
          passwordData: { currentPassword: '', newPassword: '', confirmPassword: '' },
          showPasswordModal: false
        });
      } else {
        const errorText = await response.text();
        set({ passwordError: errorText || 'Failed to change password' });
      }
    } catch (error) {
      set({ passwordError: 'Network error occurred' });
    } finally {
      set({ passwordLoading: false });
    }
  },

  resetPasswordForm: () => set({
    passwordData: { currentPassword: '', newPassword: '', confirmPassword: '' },
    passwordError: '',
    passwordSuccess: ''
  }),

  // Utility functions
  canEditEtf: (etf) => {
    const { user } = get();
    return user.role === 'ADMIN' || etf.userId === user.id;
  },

  canEditPortfolio: (portfolio) => {
    const { user } = get();
    return user.role === 'ADMIN' || portfolio.userId === user.id;
  },

  canManagePortfolio: () => {
    const { user, currentPortfolio } = get();
    return currentPortfolio && (user.role === 'ADMIN' || currentPortfolio.userId === user.id);
  },

  getAvailableEtfsToAdd: () => {
    const { portfolioEtfs, availableEtfs } = get();
    const portfolioEtfIds = portfolioEtfs.map(etf => etf.id);
    return availableEtfs.filter(etf => !portfolioEtfIds.includes(etf.id));
  }
}));