<script setup lang="ts">

const props = defineProps<{
    title:string,
  }>()
</script>

<template>
  <div class="flex justify-between items-center mb-6">
    <h2 class="text-2xl font-bold text-white">{{props.title}}</h2>
    <slot/>
  </div>
</template>

<style scoped>

</style>
