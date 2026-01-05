<script setup>
import { ref, computed } from 'vue'
import { useNotificationStore } from '@/stores/notification'
import NotificationItem from './NotificationItem.vue'

const notificationStore = useNotificationStore()
const isOpen = ref(false)

// Fetch notifications if not already loaded
if (!notificationStore.notifications.length) {
  notificationStore.fetchNotifications()
}

const notifications = computed(() => notificationStore.notifications)
const toggleDropdown = () => {
  isOpen.value = !isOpen.value
}
</script>

<template>
  <div class="relative">
    <!-- Bell Icon -->
    <button
      @click="toggleDropdown"
      class="relative p-2 rounded hover:bg-stone-800 transition"
    >
      <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white hover:text-amber-400 transition" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14V11a6 6 0 10-12 0v3c0 .386-.145.735-.405 1.005L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" />
      </svg>

      <!-- Notification Count -->
      <span
        v-if="notifications.length"
        class="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white bg-amber-400 rounded-full"
      >
        {{ notifications.length }}
      </span>
    </button>

    <!-- Dropdown -->
    <div
      v-show="isOpen"
      class="absolute right-0 mt-2 w-80 bg-stone-900 text-white shadow-lg rounded-md overflow-hidden z-50"
    >
      <div class="p-2">
        <div v-if="notifications.length === 0" class="text-stone-400 text-center py-4">
          No notifications
        </div>
        <NotificationItem
          v-for="notif in notifications.slice(0, 5)"
          :key="notif.id"
          :notification="notif"
          class="hover:bg-stone-800 transition"
        />
      </div>
    </div>
  </div>
</template>
