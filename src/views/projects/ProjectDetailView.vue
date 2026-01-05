<script setup>
import { computed, onMounted } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useProjectStore } from '@/stores/project'
import LoadingSpinner from '@/components/common/LoadingSpinner.vue'
import ErrorAlert from '@/components/common/ErrorAlert.vue'
import ProjectForm from '@/components/projects/ProjectEditForm.vue'
import { ref } from 'vue'

const isEditing = ref(false)

const handleUpdateSuccess = (updatedProject) => {
  isEditing.value = false
}

const deleteProject = async () => {
  if (!confirm('Are you sure you want to delete this project?')) return

  try {
    await projectStore.deleteProject(projectId)
    router.push({ name: 'projects' })
  } catch {
    // handled by store
  }
}

const route = useRoute()
const router = useRouter()
const projectStore = useProjectStore()

const projectId = route.params.id

const project = computed(() => {
  // always prefer selectedProject if it matches
  if (projectStore.selectedProject?.id === projectId) return projectStore.selectedProject
  return projectStore.getProjectById(projectId)
})

const loading = computed(() => projectStore.loading)
const error = computed(() => projectStore.error)

onMounted(async () => {
  if (!project.value) {
    try {
      await projectStore.fetchProjectById(projectId)
    } catch (e) {
      // handled by store error
    }
  }
})

const goBack = () => {
  router.push({ name: 'ProjectView' })
}
</script>

<template>
  <div class="p-6">
    <!-- Back -->
    <button
      class="text-sm text-gray-500 hover:text-gray-700 mb-4"
      @click="goBack"
    >
      ← Back to Projects
    </button>

    <!-- Loading -->
    <div v-if="loading" class="flex justify-center py-12">
      <LoadingSpinner />
    </div>

    <!-- Error -->
    <ErrorAlert
      v-else-if="error"
      :message="error"
      @close="projectStore.clearError()"
    />

    <!-- Project Content -->
    <div v-else-if="project" class="space-y-6">
      <!-- Header -->
      <div class="bg-white rounded shadow p-6">
        <div class="flex items-start justify-between">
          <div>
            <h1 class="text-2xl font-semibold">{{ project.name }}</h1>
            <p class="text-sm text-gray-500 mt-1">
              Project ID: {{ project.id }}
            </p>
          </div>

          <div class="flex space-x-2">
            <button
              class="px-3 py-1 text-sm rounded bg-gray-100 hover:bg-gray-200"
              @click="isEditing = !isEditing"
            >
              {{ isEditing ? 'Cancel' : 'Edit' }}
            </button>

            <button
              class="px-3 py-1 text-sm rounded bg-red-100 text-red-700 hover:bg-red-200"
              @click="deleteProject"
            >
              Delete
            </button>
          </div>
        </div>

        <span
          class="inline-block mt-3 px-3 py-1 text-sm font-medium rounded-full"
          :class="{
            'bg-green-100 text-green-700': project.status === 'active',
            'bg-yellow-100 text-yellow-700': project.status === 'pending',
            'bg-gray-200 text-gray-700': project.status === 'completed'
          }"
        >
          {{ project.status }}
        </span>

        <p class="mt-4 text-gray-700">
          {{ project.description || 'No description provided.' }}
        </p>
      </div>

      <!-- Edit Form -->
      <ProjectForm
        v-if="isEditing"
        :project="project"
        @success="handleUpdateSuccess"
      />
    </div>


    <!-- Not Found -->
    <div
      v-else
      class="text-center text-gray-500 py-12"
    >
      Project not found.
    </div>
  </div>
</template>
