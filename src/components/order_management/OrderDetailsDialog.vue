<script setup lang="ts">
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogClose, DialogFooter} from '@/components/ui/dialog'
import { Eye, Package, Weight, CheckCircle, XCircle, Ruler, MapPin, Calendar , Clock, User, Truck, RefreshCw} from 'lucide-vue-next'
import type { Order } from '@/models/order.ts'
import { ScrollArea } from '@/components/ui/scroll-area'
import { Button } from '@/components/ui/button'
import {Label} from '@/components/ui/label'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import { Badge } from '@/components/ui/badge'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogDescription,
  AlertDialogTitle,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger
} from '@/components/ui/alert-dialog'
import { ref } from 'vue'
import { usePaymentStore } from '@/stores/payments.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'

const props = defineProps<{
  order: Order
}>();
const paymentStore = usePaymentStore();

const loading = ref<boolean>(false);
const showErrorMessage = ref<boolean>(false);
const errorMessage = ref<string>('');
const showSuccessMessage = ref<boolean>(false);
const successMessage = ref<string>('');

const convertOrderStatus = (type: "pending"|"accepted"|"on_road"|"on_delivery"|"delivered") => {
  switch (type) {
    case "pending":
      return "En attente";
    case "accepted":
      return "Accepter";
    case "on_road":
      return "Récuperation";
    case "on_delivery":
      return "En chemin";
    case "delivered":
      return "Livré"
  }
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits
    return `${day}-${month}-${year}`;

}

const formatTime = (dateString: string)=>{
  const date = new Date(dateString);
  const hour = String(date.getHours()).padStart(2, '0');
  const minute = String(date.getMinutes()).padStart(2, '0');
  return `${hour}:${minute}`;
}

const refund= async ()=>{
  loading.value = true;
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if ( await paymentStore.refund(props.order.id)){
    successMessage.value = "Remboursement effectué"
    showSuccessMessage.value = true;
  }else{
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    showErrorMessage.value = true;
  }
}
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog >
    <DialogTrigger as-child>
      <Button variant="ghost" size="sm" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-4xl max-h-[90vh]">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Package class="h-5 w-5" />
          Détails de la Commande
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Informations complètes de la commande {{ order.code }}
        </DialogDescription>
      </DialogHeader>

      <ScrollArea class="max-h-[70vh] pr-4">
        <div class="space-y-6">
          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Package class="h-4 w-4" />
              Informations de la Commande
            </h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4 p-4 bg-gray-800 rounded-lg">
              <div>
                <Label class="text-gray-300">Code Commande</Label>
                <p class="text-white font-medium font-mono">{{ order.code }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Statut Actuel</Label>
                <div class="mt-1">
                  <StatusBadge :status=convertOrderStatus(order.status) />
                </div>
              </div>
              <div>
                <Label class="text-gray-300">Prix Total</Label>
                <p class="text-white font-medium text-lg">{{ order.total_price }} €</p>
              </div>
              <div>
                <Label class="text-gray-300">Créé le</Label>
                <p class="text-white font-medium">{{formatDate(order.created_at.toString()) }} à {{formatTime(order.created_at.toString())}}</p>
              </div>
              <div>
                <Label class="text-gray-300">Distance Estimée</Label>
                <p class="text-white font-medium">{{ order.estimated_distance }} Km</p>
              </div>
              <div>
                <Label class="text-gray-300">Durée Estimée</Label>
                <p class="text-white font-medium">{{ Math.round( (order.estimated_time/3600)*Math.pow(10,2))/Math.pow(10,2) }} min</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Weight class="h-4 w-4" />
              Détails du Colis
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 bg-gray-800 rounded-lg">
              <div>
                <Label class="text-gray-300">Poids</Label>
                <p class="text-white font-medium">
                  {{ order.weight }} {{ order.weight_unit }}
                </p>
              </div>
              <div>
                <Label class="text-gray-300">Volume</Label>
                <p class="text-white font-medium">{{ order.volume }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Étage</Label>
                <p class="text-white font-medium">{{ order.floor_number }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Aide au Chargement</Label>
                <div class="flex items-center gap-2 mt-1">
                  <Badge v-if="order.help_loading" class="bg-green-600 text-white">
                    <CheckCircle class="h-3 w-3 mr-1" />
                    Oui
                  </Badge>
                  <Badge v-else class="bg-red-600 text-white">
                    <XCircle class="h-3 w-3 mr-1" />
                    Non
                  </Badge>
                </div>
              </div>
              <div class="md:col-span-2">
                <Label class="text-gray-300">Description</Label>
                <p class="text-white font-medium">{{ order.description }}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Ruler class="h-4 w-4" />
              Nature et Constituants
            </h3>
            <div class="p-4 bg-gray-800 rounded-lg space-y-3">
              <div>
                <Label class="text-gray-300">Nature du Colis</Label>
                <p class="text-white font-medium">{{ order.nature.name }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Constituants</Label>
                <ul class="text-white space-y-1 mt-2">
                  <li v-for="constituent in order.constituants" :key="constituent.id"  class="flex items-center gap-2">
                    <div class="w-2 h-2 bg-[#FF7300] rounded-full flex-shrink-0" />
                    {{ constituent.name }}
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div>
            <h3 v-if="order.photo_1_url && order.photo_2_url" class="text-white font-medium mb-3 flex items-center gap-2">
              <Eye class="h-4 w-4" />
              Photos du Colis
            </h3>
            <div class="grid grid-cols-2 md:grid-cols-3 gap-4">
                <img
                  v-if="order.photo_1_url"
                  :src="order.photo_1_url"
                  alt="order-photo-1"
                  class="w-full h-32 object-cover rounded-lg border border-gray-700"
                />
                <img
                  v-if="order.photo_2_url"
                  :src="order.photo_2_url"
                  alt="order-photo-1"
                  class="w-full h-32 object-cover rounded-lg border border-gray-700"
                />
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <MapPin class="h-4 w-4" />
              Lieux de Départ et Destination
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 bg-gray-800 rounded-lg">
                <Label class="text-gray-300">Départ</Label>
                <p class="text-white font-medium mt-1">{{ order.locations[0].departure }}</p>
                <p class="text-gray-400 text-sm mt-1">Coordonnées: {{ order.locations[0].departure_longitude }},{{order.locations[0].departure_latitude}}</p>
              </div>
              <div class="p-4 bg-gray-800 rounded-lg">
                <Label class="text-gray-300">Destination</Label>
                <p class="text-white font-medium mt-1">{{order.locations[0].destination}}</p>
                <p class="text-gray-400 text-sm mt-1">Coordonnées: {{ order.locations[0].destination_longitude }},{{order.locations[0].destination_latitude}}</p>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Calendar class="h-4 w-4" />
              Chronologie
            </h3>
            <div class="space-y-3 p-4 bg-gray-800 rounded-lg">
              <div class="flex items-center justify-between">
                <span class="text-gray-300">Accepté le</span>
                <span class="text-white font-medium">
                  <span v-if="order.accepted_at">{{ formatDate(order.accepted_at?.toString()) }} à {{formatTime(order.accepted_at?.toString())}}</span>
                  <span v-else class="text-gray-500 italic">En attente</span>
                </span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-300">Récupéré le</span>
                <span class="text-white font-medium">
                  <span v-if="order.retrieved_at">{{ formatDate(order.retrieved_at?.toString()) }} à {{ formatTime(order.retrieved_at?.toString()) }}</span>
                  <span v-else class="text-gray-500 italic">En attente</span>
                </span>
              </div>
              <div class="flex items-center justify-between">
                <span class="text-gray-300">Livré le</span>
                <span class="text-white font-medium">
                  <span v-if="order.delivered_at">{{ formatDate(order.delivered_at?.toString()) }} à {{ formatTime(order.delivered_at?.toString()) }}</span>
                  <span v-else class="text-gray-500 italic">En attente</span>
                </span>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Clock class="h-4 w-4" />
              Statuts
            </h3>
            <div class="grid grid-cols-2 gap-4 p-4 bg-gray-800 rounded-lg">
              <div>
                <Label class="text-gray-300">Réservation</Label>
                <div class="flex items-center gap-2 mt-1">

                  <Badge v-if="order.is_reserved" class="bg-green-600 text-white">
                    <CheckCircle class="h-3 w-3 mr-1" />
                    Oui
                  </Badge>
                  <Badge v-else class="bg-red-600 text-white">
                    <XCircle class="h-3 w-3 mr-1" />
                    Non
                  </Badge>
                </div>
              </div>
              <div>
                <Label class="text-gray-300">Paiement</Label>
                <div class="flex items-center gap-2 mt-1">
                  <Badge v-if="order.is_paid" class="bg-green-600 text-white">
                    <CheckCircle class="h-3 w-3 mr-1" />
                    Payé
                  </Badge>

                  <Badge v-else class="bg-yellow-600 text-white">
                    <Clock class="h-3 w-3 mr-1" />
                    En attente
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <User class="h-4 w-4" />
              Détails des Utilisateurs
            </h3>
            <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div class="p-4 bg-gray-800 rounded-lg">
                <Label class="text-gray-300 flex items-center gap-2 mb-3">
                  <User class="h-4 w-4" />
                  Client
                </Label>
                <div class="space-y-2">
                  <div>
                    <span class="text-gray-400 text-sm">Nom:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.user?.first_name }} {{ order.user?.last_name }}</p>
                  </div>
                  <div>
                    <span class="text-gray-400 text-sm">Email:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.user?.email }}</p>
                  </div>
                  <div>
                    <span class="text-gray-400 text-sm">Téléphone:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.user?.phone_number }}</p>
                  </div>
                </div>
              </div>
              <div class="p-4 bg-gray-800 rounded-lg">
                <Label class="text-gray-300 flex items-center gap-2 mb-3">
                  <Truck class="h-4 w-4" />
                  Transporteur
                </Label>
                <div class="space-y-2">
                  <div>
                    <span class="text-gray-400 text-sm">Nom:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.transporter?.user?.first_name }}
                      {{ order.transporter?.user?.last_name }}</p>
                  </div>
                  <div>
                    <span class="text-gray-400 text-sm">Email:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.transporter?.user?.email }}</p>
                  </div>
                  <div>
                    <span class="text-gray-400 text-sm">Téléphone:</span>
                    <p class="text-white font-medium break-words whitespace-normal">{{ order.transporter?.user?.phone_number }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>

      <DialogFooter class="pt-2 border-t border-gray-700">
        <AlertDialog >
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
                Êtes-vous sûr de vouloir initier un remboursement pour la commande <strong>{{ order.id }}</strong> ?
                <br />
                <br />
                Montant à rembourser: <strong class="text-white">{{ order.total_price }}</strong>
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
                <div v-else>
                  <RefreshCw class="h-4 w-4 mr-2" />
                  Confirmer le Remboursement
                </div>
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
        <DialogClose as-child>
          <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
            Fermer
          </Button>
        </DialogClose>

      </DialogFooter>
    </DialogContent>
  </Dialog>

</template>

<style scoped>

</style>
