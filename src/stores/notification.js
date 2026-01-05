import { defineStore } from 'pinia'
import api from '@/config/axios'
import { useAuthStore } from '@/stores/auth'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
    unreadCount: 0,
    loading: false,
    error: null,
    pagination: {
      skip: 0,
      limit: 20,
    }
  }),

  getters: {
    unreadNotifications: (state) =>
      state.notifications.filter(n => !n.is_read),

    readNotifications: (state) =>
      state.notifications.filter(n => n.is_read),

    hasUnreadNotifications: (state) =>
      state.unreadCount > 0,

    recentNotifications: (state) =>
      state.notifications.slice(0, 5),

    getNotificationById: (state) => (id) =>
      state.notifications.find(n => n.id === id),
  },

  actions: {
    /* =========================
       FETCH NOTIFICATIONS
    ========================== */
    async fetchNotifications(skip = 0, limit = 20) {
      this.loading = true
      this.error = null

      const authStore = useAuthStore()
      const userId = authStore.user?.user?.id

      if (!userId) {
        this.error = 'User not authenticated'
        this.loading = false
        return
      }

      try {
        const response = await api.get(`/notifications/${userId}`, {
          params: { skip, limit }
        })

        this.notifications = response.data
        this.unreadCount = response.data.filter(n => !n.is_read).length
        this.pagination.skip = skip
        this.pagination.limit = limit

        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to fetch notifications'
        throw err
      } finally {
        this.loading = false
      }
    },

    /* =========================
       MARK ONE AS READ
    ========================== */
    async markAsRead(notificationId) {
      this.loading = true
      this.error = null

      try {
        const response = await api.put(
          `/notifications/${notificationId}/read`
        )

        const index = this.notifications.findIndex(n => n.id === notificationId)
        if (index !== -1) {
          this.notifications[index].is_read = true
          this.unreadCount = Math.max(0, this.unreadCount - 1)
        }

        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to mark as read'
        throw err
      } finally {
        this.loading = false
      }
    },

    /* =========================
       MARK ALL AS READ
    ========================== */
    async markAllAsRead() {
      this.loading = true
      this.error = null

      try {
        const unread = this.unreadNotifications

        await Promise.all(
          unread.map(n =>
            api.put(`/notifications/${n.id}/read`)
          )
        )

        this.notifications = this.notifications.map(n => ({
          ...n,
          is_read: true
        }))

        this.unreadCount = 0
        return true
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to mark all as read'
        throw err
      } finally {
        this.loading = false
      }
    },

    /* =========================
       CREATE NOTIFICATION
       (admin / system usage)
    ========================== */
    async createNotification(payload) {
      this.loading = true
      this.error = null

      try {
        const response = await api.post('/notifications', payload)

        this.notifications.unshift(response.data)
        if (!response.data.is_read) {
          this.unreadCount++
        }

        return response.data
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to create notification'
        throw err
      } finally {
        this.loading = false
      }
    },

    /* =========================
       DELETE NOTIFICATION
    ========================== */
    async deleteNotification(notificationId) {
      this.loading = true
      this.error = null

      try {
        const notif = this.notifications.find(n => n.id === notificationId)

        await api.delete(`/notifications/${notificationId}`)

        this.notifications = this.notifications.filter(
          n => n.id !== notificationId
        )

        if (notif && !notif.is_read) {
          this.unreadCount = Math.max(0, this.unreadCount - 1)
        }

        return true
      } catch (err) {
        this.error = err.response?.data?.message || 'Failed to delete notification'
        throw err
      } finally {
        this.loading = false
      }
    },

    /* =========================
       REAL-TIME / LOCAL HELPERS
    ========================== */
    addNotification(notification) {
      this.notifications.unshift(notification)
      if (!notification.is_read) {
        this.unreadCount++
      }
    },

    clearNotifications() {
      this.notifications = []
      this.unreadCount = 0
    },

    clearError() {
      this.error = null
    }
  }
})
