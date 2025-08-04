<script setup lang="ts">
import {Eye} from 'lucide-vue-next'
import { DropdownMenu, DropdownMenuTrigger,DropdownMenuContent,DropdownMenuItem } from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
import OrderDetailsDialog from '@/components/order_management/OrderDetailsDialog.vue'
import type { Order } from '@/models/order.ts'

const props = defineProps<{
  order:Order
}>()
</script>

<template>
  <order-details-dialog :order="order"/>
  <!--<DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="sm" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye class="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent class="bg-gray-900 border-gray-700">
      <DropdownMenuItem class="text-white hover:bg-gray-800 focus:bg-gray-800">Voir Détails</DropdownMenuItem>
      <DropdownMenuItem class="text-white hover:bg-gray-800 focus:bg-gray-800">Réassigner</DropdownMenuItem>
      <DropdownMenuItem class="text-white hover:bg-gray-800 focus:bg-gray-800">Rembourser</DropdownMenuItem>
      <DropdownMenuItem class="text-white hover:bg-gray-800 focus:bg-gray-800">Annuler</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>-->
</template>

<style scoped>

</style>
