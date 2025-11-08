<template>
  <NuxtPage />
  <!-- Global UI can go here if needed -->
</template>

<script setup>
// No-op: global head and styles configured in nuxt.config.ts
</script>

<style>
/* Additional global styles can be added here */

.no-scrollbar {
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
}
.no-scrollbar::-webkit-scrollbar {
  display: none; /* Chrome, Safari, Opera */
}
</style>
