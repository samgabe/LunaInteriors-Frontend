<template>
  <header class="h-16 bg-gray-900 border-b border-stone-700 flex items-center justify-between px-6">
    <!-- Page title -->
    <div class="text-lg text-white font-medium">
      {{ pageTitle }}
    </div>

    <!-- Actions -->
    <div class="flex items-center space-x-4">
      <NotificationBell class="text-white hover:text-amber-400" />

      <button
        class="text-lg text-white hover:text-amber-400 transition"
        @click="logout"
      >
        Logout
      </button>
    </div>
  </header>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import NotificationBell from '@/components/notifications/NotificationBell.vue'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()

const pageTitle = computed(() => route.name ?? 'Dashboard')

const logout = async () => {
  await authStore.logout()
  router.push('/')
}
</script>
