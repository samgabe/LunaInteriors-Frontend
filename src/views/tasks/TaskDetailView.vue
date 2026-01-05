<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useTaskStore } from '@/stores/task'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import { watch } from 'vue'

const route = useRoute()
const router = useRouter()
const taskStore = useTaskStore()

const taskId = route.params.id

// Computed task: prefer selectedTask if it matches
const task = computed(() => {
  if (taskStore.selectedTask?.id === taskId) return taskStore.selectedTask
  return taskStore.getTaskById(taskId)
})

watch(() => route.params.id, (newId, oldId) => {
  if (newId !== oldId) fetchTask()
})

const loading = computed(() => taskStore.loading)
const error = computed(() => taskStore.error)

const fetchTask = async () => {
  if (!task.value) {
    try {
      await taskStore.fetchTaskById(taskId)
    } catch {
      // handled by store
    }
  }
}

onMounted(fetchTask)

// Actions


const goBack = () => router.push({ name: 'TaskView' })
</script>

<template>
  <div class="p-6">
    <!-- Back -->
    <button class="text-sm text-gray-500 hover:text-gray-700 mb-4" @click="goBack">
      ← Back to Tasks
    </button>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-12">
      <LoadingSpinner />
    </div>

    <!-- Error -->
    <ErrorAlert v-else-if="error" :message="error" @close="taskStore.clearError()" />

    <!-- Task Content -->
    <div v-else-if="task" class="space-y-6">
      <div class="bg-white rounded shadow p-6">
        <div class="flex justify-between items-start">
          <div>
            <h1 class="text-2xl font-semibold">{{ task.title || task.name }}</h1>
            <p class="text-sm text-gray-500 mt-1">
              Task ID: {{ task.id }}
            </p>
          </div>

          <div class="flex space-x-2">
            <!-- <button
              class="px-3 py-1 text-sm rounded bg-gray-100 hover:bg-gray-200"
              @click="toggleEdit"
            >
              {{ isEditing ? 'Cancel' : 'Edit' }}
            </button> -->

            <!-- <button
              class="px-3 py-1 text-sm rounded bg-red-100 text-red-700 hover:bg-red-200"
              @click="deleteTask"
            >
              Delete
            </button> -->
          </div>
        </div>

        <div class="mt-3 flex space-x-2">
          <span
            class="px-3 py-1 text-sm font-medium rounded-full"
            :class="{
              'bg-yellow-100 text-yellow-700': task.status === 'todo',
              'bg-blue-100 text-blue-700': task.status === 'in_progress',
              'bg-gray-200 text-gray-700': task.status === 'completed'
            }"
          >
            {{ task.status }}
          </span>

          <span
            class="px-3 py-1 text-sm font-medium rounded-full"
            :class="{
              'bg-red-100 text-red-700': task.priority === 'high',
              'bg-orange-100 text-orange-700': task.priority === 'medium',
              'bg-green-100 text-green-700': task.priority === 'low'
            }"
          >
            {{ task.priority}}
          </span>
        </div>

        <p class="mt-4 text-gray-700">
          {{ task.description || 'No description provided.' }}
        </p>

        <p class="mt-2 text-sm text-gray-500">
          Assigned to: {{ task.assigned_to || 'Unassigned' }}
        </p>

        <p v-if="task.project_name" class="mt-1 text-sm text-gray-500">
          Project: {{ task.project_name }}
        </p>
      </div>

      <!-- Optional: Inline Edit Form -->
      <div v-if="isEditing" class="bg-white rounded shadow p-6">
        <!-- You can reuse ProjectForm-like component or make TaskForm here -->
      </div>
    </div>

    <!-- Not Found -->
    <div v-else class="text-center text-gray-500 py-12">
      Task not found.
    </div>
  </div>
</template>
