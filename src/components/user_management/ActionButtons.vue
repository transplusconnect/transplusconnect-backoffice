<script setup lang="ts">

import type {AppUser} from "@/models/appUser.ts";
import UserDetailsDialog from '@/components/user_management/UserDetailsDialog.vue'
import DeleteUserDialog from '@/components/user_management/DeleteUserDialog.vue'
import type { Driver } from '@/models/driver.ts'

const props = defineProps<{
  user:AppUser,
  driver?:Driver;
}>();
</script>

<template>
  <div class="flex gap-2">
   <user-details-dialog :user="user" :driver="driver" />
    <!-- TODO: Implement user suspension
    <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
      <Ban class="h-4 w-4" />
    </Button>-->
    <delete-user-dialog :user="user"/>
  </div>
</template>

<style scoped>

</style>
