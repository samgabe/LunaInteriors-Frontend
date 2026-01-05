import { defineStore } from 'pinia'
import api from '@/config/axios'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    selectedUser: null,
    loading: false,
    error: null,
    pagination: {
      skip: 0,
      limit: 10,
      total: 0
    }
  }),

  getters: {
    // Get all active users
    activeUsers: (state) => {
      return state.users.filter(user => user.is_active)
    },
    
    // Get users by role
    designers: (state) => {
      return state.users.filter(user => user.role === 'designer')
    },
    
    clients: (state) => {
      return state.users.filter(user => user.role === 'client')
    },
    
    admins: (state) => {
      return state.users.filter(user => user.role === 'admin')
    },
  },

  actions: {
    // Fetch all users with pagination
      async fetchUsers(skip = 0, limit = 10) {
        this.loading = true
        this.error = null

        try {
          const response = await api.get('/users', {
            params: { skip, limit }
          })

          // ✅ FIX IS HERE
          this.users = response.data.users
          this.pagination.total = response.data.count

          return this.users

        } catch (error) {
          this.error = error.response?.data?.message || 'Failed to fetch users'
          throw error

        } finally {
          this.loading = false
        }
      },
    // Fetch a single user by ID
    async fetchUserById(userId) {
      this.loading = true
      this.error = null
      
      try {
        const response = await api.get(`/users/${userId}`)
        this.selectedUser = response.data
        
        return response.data
        
      } catch (error) {
        this.error = error.response?.data?.message || 'Failed to fetch user'
        throw error
        
      } finally {
        this.loading = false
      }
    },

    // Clear selected user
    clearSelectedUser() {
      this.selectedUser = null
    },

    // Clear error
    clearError() {
      this.error = null
    },
  },
})