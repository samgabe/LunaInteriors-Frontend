<script setup>
import { reactive, computed, onMounted } from 'vue'
import { useTaskStore } from '@/stores/task'
import { useProjectStore } from '@/stores/project'
import { useUserStore } from '@/stores/user'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'

const emit = defineEmits(['success'])

const taskStore = useTaskStore()
const projectStore = useProjectStore()
const userStore = useUserStore()

onMounted(async () => {
  if (projectStore.projects.length === 0) {
    await projectStore.fetchProjects()
  }

  if (userStore.users.length === 0) {
    await userStore.fetchUsers()
  }
})

const projects = computed(() => projectStore.projects)

// Choose who can be assigned tasks (example: designers + clients)
const designers = computed(() => userStore.designers)


const form = reactive({
  title: '',
  description: '',
  status: 'todo',
  priority: 'medium',
  assigned_to: '',
  project_id: '',
  due_date: '',
})

const loading = computed(() => taskStore.loading)
const error = computed(() => taskStore.error)

const submit = async () => {
  try {
    const payload = {
      ...form,
      due_date: form.due_date 
        ? new Date(form.due_date).toISOString()  // converts "YYYY-MM-DD" to ISO
        : null,
    }

    const result = await taskStore.createTask(payload)
    emit('success', result)
  } catch {
    // handled by store
  }
}

</script>

<template>
  <form @submit.prevent="submit" class="bg-white p-6 rounded shadow space-y-4">
    <ErrorAlert
      v-if="error"
      :message="error"
      @close="taskStore.clearError()"
    />

    <div>
      <label class="block text-sm font-medium mb-1">Title</label>
      <input v-model="form.title" type="text" class="w-full border rounded px-3 py-2" required />
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Description</label>
      <textarea v-model="form.description" rows="4" class="w-full border rounded px-3 py-2" />
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Status</label>
      <select v-model="form.status" class="w-full border rounded px-3 py-2">
        <option value="todo">To Do</option>
        <option value="in_progress">In Progress</option>
        <option value="completed">Completed</option>
      </select>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Priority</label>
      <select v-model="form.priority" class="w-full border rounded px-3 py-2">
        <option value="high">High</option>
        <option value="medium">Medium</option>
        <option value="low">Low</option>
      </select>
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">Due Date</label>
        <input
          v-model="form.due_date"
          type="date"
          :min="new Date().toISOString().split('T')[0]"
          class="w-full border rounded px-3 py-2"
        />
    </div>

    <div>
      <label class="block text-sm font-medium mb-1">
        Project
      </label>

      <select
        v-model="form.project_id"
        class="w-full border rounded px-3 py-2"
        required
      >
        <option value="" disabled>
          Select a project
        </option>

        <option
          v-for="project in projects"
          :key="project.id"
          :value="project.id"
        >
          {{ project.name }}
        </option>
      </select>
    </div>


    <div>
      <label class="block text-sm font-medium mb-1">
        Assign To (Designer)
      </label>

      <select
        v-model="form.assigned_to"
        class="w-full border rounded px-3 py-2"
      >
        <option value="">
          Unassigned
        </option>

        <option
          v-for="designer in designers"
          :key="designer.id"
          :value="designer.id"
        >
          {{ designer.first_name }} {{ designer.last_name }}
        </option>
      </select>
    </div>

    <div class="flex justify-end">
      <button
        type="submit"
        class="bg-amber-500 text-white px-4 py-2 rounded hover:bg-amber-600 flex items-center"
        :disabled="loading"
      >
        <LoadingSpinner v-if="loading" class="mr-2" />
        Create Task
      </button>
    </div>
  </form>
</template>
