<script setup lang="ts">
  import {Star} from 'lucide-vue-next'

  const props = defineProps<{
    rating:number,
  }>()
</script>

<template>
  <div class="flex items-center gap-1">
    <Star v-for="i in 5" :key="i" class="h-4 w-4" :class="i<=rating? 'fill-yellow-400 text-yellow-400' : 'text-gray-400'"/>
  </div>
</template>

<style scoped>

</style>
