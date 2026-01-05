<script setup>
import { reactive, watch } from 'vue'
import { useProjectStore } from '@/stores/project'

const props = defineProps({
  project: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['success'])

const projectStore = useProjectStore()

const form = reactive({
  name: '',
  description: '',
  status: ''
})

watch(
  () => props.project,
  (project) => {
    if (project) {
      form.name = project.name
      form.description = project.description
      form.status = project.status
    }
  },
  { immediate: true }
)

const submitForm = async () => {
  try {
    const updatedProject = await projectStore.updateProject(
      props.project.id,
      {
        name: form.name,
        description: form.description,
        status: form.status
      }
    )

    emit('success', updatedProject)
  } catch (error) {
    // store handles error
  }
}
</script>


<template>
  <form
    @submit.prevent="submitForm"
    class="bg-white rounded shadow p-6 space-y-4"
  >
    <h2 class="text-lg font-semibold">Edit Project</h2>

    <!-- Name -->
    <div>
      <label class="block text-sm font-medium text-gray-700">
        Project Name
      </label>
      <input
        v-model="form.name"
        type="text"
        class="mt-1 block w-full rounded border-gray-300"
        required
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
        <option value="active">Active</option>
        <option value="pending">Pending</option>
        <option value="completed">Completed</option>
      </select>
    </div>

    <!-- Actions -->
    <div class="flex justify-end space-x-2">
      <button
        type="submit"
        class="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
      >
        Save Changes
      </button>
    </div>
  </form>
</template>
