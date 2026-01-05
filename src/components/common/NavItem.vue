<template>
  <router-link
    :to="to"
    class="flex items-center px-3 py-2 rounded-md text-sm font-medium transition"
    :class="isActive
      ? 'bg-stone-800 text-amber-400'
      : 'text-white hover:bg-stone-700 hover:text-amber-400'"
  >
    <!-- Icon slot -->
    <component :is="icon" class="w-5 h-5" />
    <span class="ml-2">{{ label }}</span>
  </router-link>
</template>

<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

const props = defineProps({
  to: { type: String, required: true },
  label: { type: String, required: true },
  icon: { type: Object, type: Function, required: true } // Heroicon component
})

const route = useRoute()
const isActive = computed(() =>
  route.path === props.to || route.path.startsWith(props.to + '/')
)
</script>
