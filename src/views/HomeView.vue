<script setup lang="ts">
import { SidebarProvider } from '@/components/ui/sidebar'
import SidebarComponent from '@/components/SidebarComponent.vue'
</script>

<template>
  <SidebarProvider>
    <SidebarComponent/>
    <main>
      <RouterView/>
    </main>
  </SidebarProvider>

</template>
