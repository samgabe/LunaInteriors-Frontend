import { defineStore } from 'pinia'
import api from '@/config/axios'

export const useProjectStore = defineStore('project', {
  state: () => ({
    projects: [],
    selectedProject: null,
    loading: false,
    error: null,
  }),

  getters: {
    activeProjects: (state) =>
      state.projects.filter(project => project.status === 'active'),

    completedProjects: (state) =>
      state.projects.filter(project => project.status === 'completed'),

    pendingProjects: (state) =>
      state.projects.filter(project => project.status === 'pending'),

    totalProjects: (state) =>
      state.projects.length,

    getProjectById: (state) => (projectId) =>
      state.projects.find(project => project.id === projectId),
  },

  actions: {
    // Fetch all projects
    async fetchProjects() {
      this.loading = true
      this.error = null

      try {
        const response = await api.get('/projects')
        this.projects = response.data
        return response.data

      } catch (error) {
        this.error = error.response?.data?.error || 'Failed to fetch projects'
        throw error

      } finally {
        this.loading = false
      }
    },

    // Fetch single project
    async fetchProjectById(projectId) {
      this.loading = true
      this.error = null

      try {
        const response = await api.get(`/projects/${projectId}`)
        this.selectedProject = response.data

        const index = this.projects.findIndex(p => p.id === projectId)
        if (index !== -1) {
          this.projects[index] = response.data
        }

        return response.data

      } catch (error) {
        this.error = error.response?.data?.error || 'Failed to fetch project'
        throw error

      } finally {
        this.loading = false
      }
    },

    // Create project
    async createProject(projectData) {
      this.loading = true
      this.error = null

      try {
        // IMPORTANT: keep trailing slash
        const response = await api.post('/projects/', projectData)

        this.projects.unshift(response.data)
        return response.data

      } catch (error) {
        this.error = error.response?.data?.error || 'Failed to create project'
        throw error

      } finally {
        this.loading = false
      }
    },

    // Update project
    async updateProject(projectId, projectData) {
      this.loading = true
      this.error = null

      try {
        const response = await api.put(`/projects/${projectId}`, projectData)

        const index = this.projects.findIndex(p => p.id === projectId)
        if (index !== -1) {
          this.projects[index] = response.data
        }

        if (this.selectedProject?.id === projectId) {
          this.selectedProject = response.data
        }

        return response.data

      } catch (error) {
        this.error = error.response?.data?.error || 'Failed to update project'
        throw error

      } finally {
        this.loading = false
      }
    },

    clearSelectedProject() {
      this.selectedProject = null
    },

    clearProjects() {
      this.projects = []
      this.selectedProject = null
    },

    clearError() {
      this.error = null
    },
  },
})
