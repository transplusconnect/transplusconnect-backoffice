<script setup lang="ts">
  const props = defineProps<{
    comment: string
  }>()
</script>

<template>
  <span class="max-w-xs truncate text-gray-300">{{ comment }}</span>,
</template>

<style scoped>

</style>
