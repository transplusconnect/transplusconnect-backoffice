<script setup lang="ts">
import { computed, onMounted } from 'vue'
import { Badge } from '@/components/ui/badge'

const props = defineProps<{
  status:string,
  variant?:"default" | "secondary" | "destructive" | "outline" ,
}>()

const badgeClasses = computed(() => {
  const baseClasses = 'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium'

  const statusColor = getStatusColor(props.status.toLowerCase())

  return `${baseClasses} ${statusColor}`
})

const getStatusColor = (status:string) => {
  switch (status) {
    case 'actif':
    case 'active':
    case 'terminé':
    case 'completed':
    case 'approuvé':
    case 'approved':
    case 'envoyé':
    case 'sent':
    case 'livré':
    case 'activation de compte':
    case 'commande livré':
      return 'bg-green-600 text-white'
    case 'en attente':
    case 'pending':
    case 'programmé':
    case 'scheduled':
    case "commande accepter":
      return 'bg-yellow-600 text-white'
    case 'en cours':
    case 'in progress':
    case 'in-progress':
    case 'en chemin':
    case 'récuperation':
    case 'commande récupérer':
    case 'commande en chemin':
    case 'campagne':
    case 'nouvelle commande':
      return 'bg-blue-600 text-white'
    case 'rejeté':
    case 'rejected':
    case 'échoué':
    case 'failed':
    case 'annulé':
    case 'cancelled':
    case "echec d'activation":
      return 'bg-red-600 text-white'
    case 'inactif':
    case 'inactive':
    case 'expiré':
    case 'expired':
      return 'bg-gray-600 text-white'
    default:
      return 'bg-gray-600 text-white'
  }
}

onMounted(()=>{
  console.log(props.status)
})
</script>

<template>
  <badge :variant="variant??'default'" :class="badgeClasses">
    {{status}}
  </badge>
</template>

<style scoped>

</style>
