<script setup>
import { useRouter } from 'vue-router'
import ProjectForm from '@/components/projects/ProjectForm.vue'

const router = useRouter()

const handleSuccess = async (project) => {
  // fetch and set selectedProject in store
  await projectStore.fetchProjectById(project.id)
  router.push({ name: 'ProjectDetailView', params: { id: project.id } })
}

</script>

<template>
  <div class="p-6 max-w-3xl mx-auto">
    <h1 class="text-2xl font-semibold mb-6">Create Project</h1>

    <ProjectForm @success="handleSuccess" />
  </div>
</template>
