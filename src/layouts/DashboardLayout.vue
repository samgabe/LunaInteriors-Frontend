<template>
  <div class="min-h-screen flex bg-gray-50">
    <!-- Sidebar -->
    <AppSidebar />

    <div class="flex-1 flex flex-col">
      <!-- Header -->
      <AppHeader />

      <!-- Main content -->
      <main class="p-6 flex-1 overflow-auto">

        <router-view />

      </main>

      <!-- Footer -->
      <AppFooter />
    </div>
  </div>
</template>

<script setup>
import AppSidebar from '@/components/common/AppSidebar.vue'
import AppHeader from '@/components/common/AppHeader.vue'
import AppFooter from '@/components/common/AppFooter.vue'
</script>