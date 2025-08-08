<script setup lang="ts">

import { Dialog,DialogTrigger,DialogClose,DialogContent,DialogHeader,DialogTitle,DialogDescription } from '@/components/ui/dialog'
import { CreditCard, User, Package, MapPin, Clock, RefreshCw, Eye } from 'lucide-vue-next'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Payment } from '@/models/payment.ts'
import { onMounted, ref } from 'vue'
import { useOrderStore } from '@/stores/orders.ts'
import type { Order } from '@/models/order.ts'
import { Badge } from '@/components/ui/badge'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import { Button } from '@/components/ui/button'
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent, AlertDialogDescription, AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle, AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { usePaymentStore } from '@/stores/payments.ts'

const props = defineProps<{
  payment:Payment,
}>()
const orderStore = useOrderStore();
const paymentStore = usePaymentStore();

const loading = ref<boolean>(false)
const errorMessage = ref('');
const successMessage = ref('');
const showErrorMessage = ref(false);
const showSuccessMessage = ref(false);
const order = ref<Order>();

const getOrder = async () => {
  loading.value = true;
  showErrorMessage.value = false;
  showSuccessMessage.value = false;
  order.value = await orderStore.getOrder(props.payment.order_id)
  loading.value = false;
  if (orderStore.errorMessage){
    errorMessage.value = orderStore.errorMessage;
    showErrorMessage.value = false;
  }
}

const convertPaymentType = (type: "paid"|"pending"|"failed") => {
  switch (type) {
    case "paid":
      return "Terminer";
    case "pending":
      return "En cours";
    case "failed":
      return "Echoué";
  }
}

const refund= async ()=>{
  loading.value = true;
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (order.value) {
    if ( await paymentStore.refund(props.payment.id)){
      successMessage.value = "Remboursement effectué"
      showSuccessMessage.value = true;
    }else{
      errorMessage.value = "Une erreur est survenue, veuillez réessayer";
      showErrorMessage.value = true;
    }
  }else{
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    showErrorMessage.value = true;
  }

}

onMounted(()=>{
  getOrder();
})

</script>

<template>
  <Dialog>
    <DialogTrigger as-child>
      <Button variant="ghost" size="sm" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-2xl">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <CreditCard class="h-5 w-5" />
          Détails du Paiement
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Informations complètes du paiement et de la commande associée
        </DialogDescription>
      </DialogHeader>

      <ScrollArea class="max-h-[70vh] pr-4">
        <div class="space-y-6">
          <div v-if="order">
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <CreditCard class="h-4 w-4" />
              Informations de Paiement
            </h3>
            <div class="p-4 bg-gray-800 rounded-lg">
              <div class="grid grid-cols-2 gap-4">
                <div>
                  <Label class="text-gray-300">Code Commande</Label>
                  <p class="text-white font-medium font-mono">{{ order.code }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Montant</Label>
                  <p class="text-white font-medium text-lg">{{ order.total_price }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Statut du Paiement</Label>
                  <div class="mt-1">
                   <StatusBadge :status="convertPaymentType(payment.status)"/>
                  </div>
                </div>
                <div>
                  <Label className="text-gray-300">Fournisseur de Paiement</Label>
                  <div class="mt-1">
                    <Badge class="bg-purple-600 text-white">Stripe</Badge>
                  </div>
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
                  <p class="text-white font-medium">{{ payment.user.first_name }} {{payment.user.last_name}}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Email</Label>
                  <p class="text-white font-medium">{{ payment.user.email }}</p>
                </div>
                <div>
                  <Label class="text-gray-300">Rôle</Label>
                  <div class="mt-1">
                    <Badge
                      variant="outline"
                      :class="payment.user.role === 'Transporteur'? 'border-blue-500 text-blue-400': 'border-green-500 text-green-400'"
                    >
                      {{ payment.user.role }}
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
                  <Label class="text-gray-300">Montant de la Commande</Label>
                  <p class="text-white font-medium text-lg">{{ order?.total_price }} €</p>
                </div>
                <div>
                  <Label class="text-gray-300 flex items-center gap-1">
                    <MapPin class="h-3 w-3" />
                    Distance
                  </Label>
                  <p class="text-white font-medium">{{ order?.estimated_distance }} km</p>
                </div>
                <div>
                  <Label class="text-gray-300 flex items-center gap-1">
                    <Clock class="h-3 w-3" />
                    Durée Estimée
                  </Label>
                  <p class="text-white font-medium">{{
                      order ? Math.round((order.estimated_time / 3600) * Math.pow(10, 2)) / Math.pow(10, 2)
                        :'_'
                    }} min</p>
                </div>
                <div>
                  <Label class="text-gray-300">Nature de la Commande</Label>
                  <p class="text-white font-medium">{{ order?.nature.name }}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <div class="flex  gap-4 justify-end pt-4 border-t border-gray-700">
        <DialogClose>
          <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
            Fermer
          </Button>
        </DialogClose>

        <AlertDialog v-if=" order">
          <AlertDialogTrigger>
            <Button
              variant="destructive"
              class="bg-red-600 hover:bg-red-700 text-white"
            >
              <RefreshCw className="h-4 w-4 mr-2" />
              Initier un Remboursement
            </Button>
          </AlertDialogTrigger>
          <AlertDialogContent class="bg-gray-900 border-gray-800">
            <AlertDialogHeader>
              <AlertDialogTitle class="text-white flex items-center gap-2">
                <RefreshCw class="h-5 w-5 text-red-400" />
                Confirmer le Remboursement
              </AlertDialogTitle>
              <AlertDialogDescription class="text-gray-400">
                Êtes-vous sûr de vouloir initier un remboursement pour la commande <strong>{{ order?.code }}</strong> ?
                <br />
                <br />
                Montant à rembourser: <strong class="text-white">{{ order?.total_price }}€</strong>
                <br />
                Cette action ne peut pas être annulée.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel
                class="border-gray-700 text-white hover:bg-gray-800 bg-transparent"
                :disabled="loading"
              >
                Annuler
              </AlertDialogCancel>
              <AlertDialogAction
                @click="refund"
                :disabled="loading"
                class="bg-red-600 hover:bg-red-700 text-white"
              >
                <div v-if="loading" class="flex items-center gap-2">
                  <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Traitement...
                </div>
                <div v-else class="flex items-center gap-2">
                  <RefreshCw class="h-4 w-4 mr-2" />
                  Confirmer le Remboursement
                </div>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

      </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
