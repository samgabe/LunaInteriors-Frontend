import { defineStore } from 'pinia'
import api from '@/config/axios'
import { useAuthStore } from './auth'

export const useQuoteStore = defineStore('quote', {
  state: () => ({
    quotes: [],
    currentQuote: null,
    quoteItems: [],
    products: [],
    loading: false,
    error: null,
    pagination: {
      total: 0,
      page: 1,
      limit: 10
    }
  }),

  getters: {
    getCurrentUserId: () => {
      const authStore = useAuthStore()
      return authStore.user?.user?.id || authStore.user?.id
    },

    activeQuotes: (state) => {
      return state.quotes.filter(q => q.status !== 'cancelled')
    },

    draftQuotes: (state) => {
      return state.quotes.filter(q => q.status === 'draft')
    },

    sentQuotes: (state) => {
      return state.quotes.filter(q => q.status === 'sent')
    },

    approvedQuotes: (state) => {
      return state.quotes.filter(q => q.status === 'approved')
    }
  },

  actions: {
    // Fetch all quotes with pagination
    async fetchQuotes(page = 1, limit = 10) {
      this.loading = true
      this.error = null

      try {
        const response = await api.get('/quotes', {
          params: { page, limit }
        })

        this.quotes = response.data.quotes || []
        this.pagination = {
          total: response.data.total || 0,
          page: response.data.page || page,
          limit: response.data.limit || limit
        }

        return this.quotes
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to fetch quotes'
        console.error('Fetch quotes error:', err)
        return []
      } finally {
        this.loading = false
      }
    },

    // Fetch single quote with items
    async fetchQuote(quoteId) {
      this.loading = true
      this.error = null

      try {
        const response = await api.get(`/quotes/${quoteId}`)

        this.currentQuote = response.data.quote
        this.quoteItems = response.data.items || []

        return { quote: this.currentQuote, items: this.quoteItems }
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to fetch quote'
        console.error('Fetch quote error:', err)
        return null
      } finally {
        this.loading = false
      }
    },

    // Fetch quotes by project
    async fetchQuotesByProject(projectId) {
      this.loading = true
      this.error = null

      try {
        const response = await api.get(`/quotes/project/${projectId}`)

        this.quotes = response.data.quotes || []

        return this.quotes
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to fetch project quotes'
        console.error('Fetch project quotes error:', err)
        return []
      } finally {
        this.loading = false
      }
    },

    // Create new quote
    async createQuote(quoteData) {
      this.loading = true
      this.error = null

      try {
        const response = await api.post('/quotes', quoteData)

        const newQuote = response.data.quote
        const items = response.data.items

        this.quotes.unshift(newQuote)
        this.currentQuote = newQuote
        this.quoteItems = items

        return { quote: newQuote, items }
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to create quote'
        console.error('Create quote error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Update quote
    async updateQuote(quoteId, quoteData) {
      this.loading = true
      this.error = null

      try {
        const response = await api.put(`/quotes/${quoteId}`, quoteData)

        const updatedQuote = response.data

        // Update in list
        const index = this.quotes.findIndex(q => q.id === quoteId)
        if (index !== -1) {
          this.quotes[index] = updatedQuote
        }

        // Update current quote if it's the same
        if (this.currentQuote?.id === quoteId) {
          this.currentQuote = updatedQuote
        }

        return updatedQuote
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to update quote'
        console.error('Update quote error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Delete quote
    async deleteQuote(quoteId) {
      this.loading = true
      this.error = null

      try {
        await api.delete(`/quotes/${quoteId}`)

        // Remove from list
        this.quotes = this.quotes.filter(q => q.id !== quoteId)

        // Clear current quote if it's the deleted one
        if (this.currentQuote?.id === quoteId) {
          this.currentQuote = null
          this.quoteItems = []
        }

        return true
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to delete quote'
        console.error('Delete quote error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Add item to quote
    async addQuoteItem(quoteId, itemData) {
      this.loading = true
      this.error = null

      try {
        const response = await api.post(`/quotes/${quoteId}/items`, itemData)

        const newItem = response.data

        this.quoteItems.push(newItem)

        // Refresh the quote to get updated totals
        await this.fetchQuote(quoteId)

        return newItem
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to add item'
        console.error('Add quote item error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Update quote item
    async updateQuoteItem(quoteId, itemId, itemData) {
      this.loading = true
      this.error = null

      try {
        const response = await api.put(`/quotes/${quoteId}/items/${itemId}`, itemData)

        const updatedItem = response.data

        // Update in list
        const index = this.quoteItems.findIndex(item => item.id === itemId)
        if (index !== -1) {
          this.quoteItems[index] = updatedItem
        }

        // Refresh the quote to get updated totals
        await this.fetchQuote(quoteId)

        return updatedItem
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to update item'
        console.error('Update quote item error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Delete quote item
    async deleteQuoteItem(quoteId, itemId) {
      this.loading = true
      this.error = null

      try {
        await api.delete(`/quotes/${quoteId}/items/${itemId}`)

        // Remove from list
        this.quoteItems = this.quoteItems.filter(item => item.id !== itemId)

        // Refresh the quote to get updated totals
        await this.fetchQuote(quoteId)

        return true
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to delete item'
        console.error('Delete quote item error:', err)
        throw err
      } finally {
        this.loading = false
      }
    },

    // Fetch products
    async fetchProducts() {
      this.loading = true
      this.error = null

      try {
        const response = await api.get('/products')

        this.products = response.data.products || []

        return this.products
      } catch (err) {
        this.error = err.response?.data?.error || 'Failed to fetch products'
        console.error('Fetch products error:', err)
        return []
      } finally {
        this.loading = false
      }
    },

    // Search products
    async searchProducts(query) {
      try {
        const response = await api.get('/products/search', {
          params: { q: query }
        })

        return response.data.products || []
      } catch (err) {
        console.error('Search products error:', err)
        return []
      }
    },

    clearError() {
      this.error = null
    },

    resetStore() {
      this.quotes = []
      this.currentQuote = null
      this.quoteItems = []
      this.products = []
      this.loading = false
      this.error = null
      this.pagination = {
        total: 0,
        page: 1,
        limit: 10
      }
    }
  }
})