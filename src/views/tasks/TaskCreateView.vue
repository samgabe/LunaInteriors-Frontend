<script setup>
import { useRouter } from 'vue-router'
import TaskForm from '@/components/tasks/TaskForm.vue'

const router = useRouter()

const handleSuccess = (task) => {
  // After creating a task, go to its detail page
  router.push({ name: 'TaskDetailView', params: { id: task.id } })
}
</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <h1 class="text-2xl font-semibold mb-6">Create Task</h1>

    <TaskForm @success="handleSuccess" />
  </div>
</template>
