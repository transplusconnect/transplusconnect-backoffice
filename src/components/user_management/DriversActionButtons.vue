<script setup lang="ts">
import {ExternalLink} from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'
import DeleteUserDialog from '@/components/user_management/DeleteUserDialog.vue'
import type { Driver } from '@/models/driver.ts'

const props = defineProps<{
  driver:Driver
}>()
const router = useRouter();
</script>

<template>
  <div class="flex gap-2">
    <Button
      size="sm"
      variant="ghost"
      class="text-gray-300 hover:text-white hover:bg-gray-800"
      @click="router.push(`/users/${props.driver.id}`)"
    >
      <ExternalLink class="h-4 w-4" />
    </Button>
    <delete-user-dialog :user="driver.user"/>
  </div>
</template>

<style scoped>

</style>
