<script setup lang="ts">
import {Eye} from 'lucide-vue-next'
import { DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
  DropdownMenuItem
} from '@/components/ui/dropdown-menu'
import { Button } from '@/components/ui/button'
</script>

<template>
  <DropdownMenu>
    <DropdownMenuTrigger asChild>
      <Button variant="ghost" size="sm" className="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye className="h-4 w-4" />
      </Button>
    </DropdownMenuTrigger>
    <DropdownMenuContent className="bg-gray-900 border-gray-700">
      <DropdownMenuItem className="text-white hover:bg-gray-800 focus:bg-gray-800">Voir Détails</DropdownMenuItem>
      <DropdownMenuItem className="text-white hover:bg-gray-800 focus:bg-gray-800">
        Bloquer Paiement
      </DropdownMenuItem>
      <DropdownMenuItem className="text-white hover:bg-gray-800 focus:bg-gray-800">Rembourser</DropdownMenuItem>
    </DropdownMenuContent>
  </DropdownMenu>
</template>

<style scoped>

</style>
