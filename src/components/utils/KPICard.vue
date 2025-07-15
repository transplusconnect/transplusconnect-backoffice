<script setup lang="ts">
  import type { LucideIcon } from 'lucide-vue-next'
  import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

  const props = defineProps<{
    title:string,
    value:string | number,
    icon: LucideIcon,
  }>()
</script>

<template>
  <Card class="bg-gray-900 border-gray-800">
    <CardHeader class="flex flex-row items-center justify-between space-y-0 pb-2">
      <CardTitle class="text-sm font-medium text-gray-300">{{title}}</CardTitle>
      <component :is="props.icon" className="h-4 w-4 text-black" />
    </CardHeader>
    <CardContent>
      <div class="text-2xl font-bold text-white">{{value}}</div>
    </CardContent>
  </Card>
</template>

<style scoped>

</style>
