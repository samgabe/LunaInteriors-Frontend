<template>
  <footer class="bg-white border-t mt-auto p-3 text-center text-stone-700 text-sm">
    <div class="flex flex-col md:flex-row items-center justify-center gap-2">
      <span>© {{ new Date().getFullYear() }} LunaInteriors</span>
      <span class="hidden md:inline">• All rights reserved</span>
    </div>
  </footer>
</template>

<script setup>
// No script logic needed for static footer
</script>

<style scoped>
footer {
  box-shadow: 0 -1px 4px rgba(0, 0, 0, 0.05);
}
</style>
