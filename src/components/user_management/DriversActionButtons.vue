<script setup lang="ts">
import {ExternalLink} from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import { useRouter } from 'vue-router'
import DeleteUserDialog from '@/components/user_management/DeleteUserDialog.vue'
import type { Driver } from '@/models/driver.ts'
import type { AppUser } from '@/models/appUser.ts'

const props = defineProps<{
  driver:Driver|null,
  user: AppUser;
}>()
const router = useRouter();
</script>

<template>
  <div class="flex gap-2">
    <Button
      v-if="props.driver"
      size="sm"
      variant="ghost"
      class="text-gray-300 hover:text-white hover:bg-gray-800"
      @click="router.push(`/users/${props.driver.id}`)"
    >
      <ExternalLink class="h-4 w-4" />
    </Button>
    <delete-user-dialog :user="user"/>
  </div>
</template>

<style scoped>

</style>
