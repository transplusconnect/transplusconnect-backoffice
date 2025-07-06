<script setup lang="ts">

import { Button } from '@/components/ui/button'
import {Eye, Ban, RotateCcw} from 'lucide-vue-next'

const props = defineProps<{
  id: string
}>();
</script>

<template>
  <div class="flex gap-2">
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <Eye class="h-4 w-4" />
    </Button>
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <Ban class="h-4 w-4" />
    </Button>
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <RotateCcw class="h-4 w-4" />
    </Button>
  </div>
</template>

<style scoped>

</style>
