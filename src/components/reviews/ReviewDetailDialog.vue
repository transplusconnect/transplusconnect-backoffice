<script setup lang="ts">

import { Dialog, DialogContent,DialogHeader, DialogTitle,DialogDescription, DialogClose,DialogTrigger} from '@/components/ui/dialog'
import { MessageSquare, User, Package, MapPin, Clock, Eye } from 'lucide-vue-next'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Review } from '@/models/review.ts'
import RatingsComponent from '@/components/reviews/RatingsComponent.vue'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'

const props = defineProps<{
  review:Review
}>()

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}-${month}-${year}`;
}
</script>

<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-2xl">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <MessageSquare class="h-5 w-5" />
          Détails de l'Évaluation
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Informations complètes de l'évaluation et de la commande associée
        </DialogDescription>
      </DialogHeader>

      <ScrollArea class="max-h-[70vh] pr-4">
        <div class="space-y-6">
          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <MessageSquare class="h-4 w-4" />
              Contenu de l'Évaluation
            </h3>
            <div class="p-4 bg-gray-800 rounded-lg space-y-3">
              <div>
                <Label class="text-gray-300">Note</Label>
                <div class="mt-1">
                  <RatingsComponent :rating="review.rating"/>
                </div>
              </div>
              <div>
                <Label class="text-gray-300">Commentaire</Label>
                <p class="text-white bg-gray-700 p-3 rounded-lg border border-gray-600 mt-1">
                  {{review.content}}
                </p>
              </div>
              <div class="flex items-center justify-between">
                <div>
                  <Label class="text-gray-300">Date de l'évaluation</Label>
                  <p class="text-white font-medium">{{ formatDate(review.created_at.toString()) }}</p>
                </div>
              </div>
            </div>
          </div>

          <Separator class="bg-gray-700" />

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <User class="h-4 w-4" />
              Informations de l'Utilisateur
            </h3>
            <div class="p-4 bg-gray-800 rounded-lg">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <Label class="text-gray-300">Nom Complet</Label>
                  <p class="text-white font-medium">{{ review.user?.first_name }} {{ review.user?.last_name }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Email</Label>
                  <p class="text-white font-medium">{{ review.user?.email }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Rôle</Label>
                  <div class="mt-1">
                    <Badge
                      variant="outline"
                      :class="review.user?.role === 'Transporteur'? 'border-blue-500 text-blue-400': 'border-green-500 text-green-400'"
                    >
                      {{ review.user?.role }}
                    </Badge>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Separator class="bg-gray-700" />

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Package class="h-4 w-4" />
              Détails de la Commande
            </h3>
            <div class="p-4 bg-gray-800 rounded-lg">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <Label class="text-gray-300">Code Commande</Label>
                  <p class="text-white font-medium font-mono">{{ review.order?.code }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Montant</Label>
                  <p class="text-white font-medium text-lg">{{ review.order?.total_price }} €</p>
                </div>
                <div>
                  <Label class="text-gray-300 flex items-center gap-1">
                    <MapPin class="h-3 w-3" />
                    Distance
                  </Label>
                  <p class="text-white font-medium">{{ review.order?.estimated_distance }} km</p>
                </div>
                <div>
                  <Label class="text-gray-300 flex items-center gap-1">
                    <Clock class="h-3 w-3" />
                    Durée Estimée
                  </Label>
                  <p class="text-white font-medium">{{
                      review.order?.estimated_time ? Math.round((review.order.estimated_time / 3600) * Math.pow(10, 2)) / Math.pow(10, 2)
                        :'_'
                    }} min</p>
                </div>
                <div class="col-span-2">
                  <Label class="text-gray-300">Nature de la Commande</Label>
                  <p class="text-white font-medium">{{ review.order?.nature.name }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
      <DialogClose as-child>
        <div class="flex justify-end pt-4 border-t border-gray-700">
          <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
          Fermer
          </Button>
        </div>
      </DialogClose>

    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
