<script setup>
import { reactive } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useProjectStore } from '@/stores/project'

const authStore = useAuthStore()

const projectStore = useProjectStore()
const router = useRouter()

const form = reactive({
  name: '',
  description: '',
  status: 'pending'
})

const submitForm = async () => {
  try {
    const payload = {
      name: form.name,
      description: form.description,
      status: form.status,
      client_id: authStore.user.user.id
    }

    await projectStore.createProject(payload)

    router.push({ name: 'ProjectView' })
  } catch (error) {
    // handled by store
  }
}

</script>

<template>
  <form
    @submit.prevent="submitForm"
    class="max-w-xl mx-auto bg-white p-6 rounded shadow space-y-4"
  >
    <h1 class="text-xl font-semibold">Create Project</h1>

    <!-- Name -->
    <div>
      <label class="block text-sm font-medium text-gray-700">
        Project Name
      </label>
      <input
        v-model="form.name"
        type="text"
        required
        class="mt-1 block w-full rounded border-gray-300"
      />
    </div>

    <!-- Description -->
    <div>
      <label class="block text-sm font-medium text-gray-700">
        Description
      </label>
      <textarea
        v-model="form.description"
        rows="4"
        class="mt-1 block w-full rounded border-gray-300"
      />
    </div>

    <!-- Status -->
    <div>
      <label class="block text-sm font-medium text-gray-700">
        Status
      </label>
      <select
        v-model="form.status"
        class="mt-1 block w-full rounded border-gray-300"
      >
        <option value="pending">Pending</option>
        <option value="active">Active</option>
        <option value="completed">Completed</option>
      </select>
    </div>

    <!-- Actions -->
    <div class="flex justify-end">
      <button
        type="submit"
        class="px-4 py-2 bg-amber-500 text-white rounded hover:bg-amber-600"
      >
        Create Project
      </button>
    </div>
  </form>
</template>

