<script setup>
import { computed, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import { storeToRefs } from 'pinia'
import ProjectCard from '@/components/projects/ProjectCard.vue'
import TaskCard from '@/components/tasks/TaskCard.vue'
import NotificationItem from '@/components/notifications/NotificationItem.vue'
import { useProjectStore } from '@/stores/project'
import { useTaskStore } from '@/stores/task'
import { useNotificationStore } from '@/stores/notification'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import InvoiceStatsWidget from '@/components/financial/InvoiceStatsWidget.vue'

const { user } = storeToRefs(useAuthStore());
console.log(user.value)
// Stores
const auth = useAuthStore()
const projectStore = useProjectStore()
const taskStore = useTaskStore()
const notificationStore = useNotificationStore()

// Fetch data on mount
onMounted(() => {
  projectStore.fetchProjects()
  taskStore.fetchTasks()
  notificationStore.fetchNotifications()
})

const projects = computed(() => projectStore.projects)
const tasks = computed(() => taskStore.tasks)
const notifications = computed(() => notificationStore.notifications)

const projectsLoading = computed(() => projectStore.loading)
const tasksLoading = computed(() => taskStore.loading)
const notificationsLoading = computed(() => notificationStore.loading)

</script>

<template>
  <div class="p-6">
    <h1 class="text-2xl font-semibold mb-6">Welcome back,{{ user.user.first_name }}!</h1>

    <!-- Quick Stats -->
    <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-lg font-medium">Projects</h2>
        <p class="text-2xl font-bold">{{ projects.length }}</p>
      </div>
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-lg font-medium">Tasks</h2>
        <p class="text-2xl font-bold">{{ tasks.length }}</p>
      </div>
      <div class="bg-white p-4 rounded shadow">
        <h2 class="text-lg font-medium">Notifications</h2>
        <p class="text-2xl font-bold">{{ notifications.length }}</p>
      </div>
    </div>

    <!-- Recent Projects -->
    <div class="mb-6">
      <h2 class="text-xl font-semibold mb-2">Recent Projects</h2>
      <div v-if="projectsLoading" class="flex justify-center py-4">
        <LoadingSpinner />
      </div>
      <div v-else-if="projects.length === 0" class="text-gray-500">
        No projects available.
      </div>
      <div v-else class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <ProjectCard v-for="project in projects.slice(0, 3)" :key="project.id" :project="project" />
      </div>
      <div class="mt-2 text-right">
        <router-link to="/projectView" class="text-blue-600 hover:underline">
          View All Projects
        </router-link>
      </div>
    </div>

    <!-- Recent Tasks -->
    <div class="mb-6">
      <h2 class="text-xl font-semibold mb-2">Recent Tasks</h2>
      <div v-if="tasksLoading" class="flex justify-center py-4">
        <LoadingSpinner />
      </div>
      <div v-else-if="tasks.length === 0" class="text-gray-500">
        No tasks available.
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <TaskCard v-for="task in tasks" :key="task.id" :task="task" />
      </div>
    </div>

    <!-- Recent Notifications -->
    <div>
      <h2 class="text-xl font-semibold mb-2">Recent Notifications</h2>
      <div v-if="notificationsLoading" class="flex justify-center py-4">
        <LoadingSpinner />
      </div>
      <div v-else-if="notifications.length === 0" class="text-gray-500">
        No notifications.
      </div>
      <div v-else class="space-y-2">
        <NotificationItem v-for="notif in notifications.slice(0, 5)" :key="notif.id" :notification="notif" />
      </div>
    </div>

    <!--InvoiceStats Widgets-->
    <div class="mt-6">
      <InvoiceStatsWidget />
    </div>
  </div>
</template>
