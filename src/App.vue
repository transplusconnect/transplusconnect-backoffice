<script setup lang="ts">
import { RouterView, useRouter } from 'vue-router'
import { useUserStore } from '@/stores/user.ts'
import { onMounted } from 'vue'
import { Toaster } from '@/components/ui/sonner'
import 'vue-sonner/style.css'
import { SidebarProvider } from '@/components/ui/sidebar'

const userStore = useUserStore();
const router = useRouter();

const getCurrentUser = async () => {
  if (!await userStore.getCurrentUser()){
    await router.push('/login');
  }
}

onMounted(()=>{
  getCurrentUser();
});
</script>

<template>
  <RouterView />
  <Toaster/>
</template>

<style scoped>

</style>
