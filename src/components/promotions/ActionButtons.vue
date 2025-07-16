<script setup lang="ts">
import {Edit,Trash2} from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
</script>

<template>
  <div class="flex gap-2">
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <Edit className="h-4 w-4" />
    </Button>
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <Trash2 class="h-4 w-4" />
    </Button>
  </div>
</template>

<style scoped>

</style>
