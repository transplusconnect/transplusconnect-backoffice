<script setup lang="ts">
  import { Button } from '@/components/ui/button'
import {Eye} from 'lucide-vue-next'
  import { useRouter } from 'vue-router'
  const props = defineProps<{
    id:string,
  }>()
  const router = useRouter();
</script>

<template>
  <Button
    size="sm"
    variant="outline"
    @click="router.push(`/driver-validation/${props.id}`)"
    class="border-gray-700 text-white hover:bg-gray-800 bg-transparent"
  >
    <Eye class="h-4 w-4"/>
    Examiner
  </Button>
</template>

<style scoped>

</style>
