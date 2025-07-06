<script setup lang="ts">
  import { Progress } from '@/components/ui/progress'

  const props = defineProps<{
    value:any,
    row: any,
  }>()

  const totalDocs = Object.keys(props.row.documents).length
  const uploadedDocuments = Object.values(props.row.documents).filter((doc:any)=>doc.uploaded).length
</script>

<template>
  <div class="flex items-center gap-2">
    <div class="text-sm text-gray-300">
      {{totalDocs}}/{{uploadedDocuments}} téléchargés
    </div>
    <Progress class="w-16" :model-value="(uploadedDocuments/totalDocs)*100"/>
  </div>
</template>

<style scoped>

</style>
