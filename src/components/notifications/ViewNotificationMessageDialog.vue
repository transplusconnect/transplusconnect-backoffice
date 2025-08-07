<script setup lang="ts">

import { Dialog, DialogContent, DialogHeader,DialogTitle,DialogDescription,DialogTrigger } from '@/components/ui/dialog'
import {Label} from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { onMounted, ref, watch } from 'vue'
import {Eye, MessageSquare,User, Clock} from 'lucide-vue-next'
import type {Notification} from '@/models/notification.ts'
import { Badge } from '@/components/ui/badge'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import type { AppUser } from '@/models/appUser.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import { useAppUserStore } from '@/stores/appUsers.ts'
import {Separator} from '@/components/ui/separator'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Order } from '@/models/order.ts'
import { useOrderStore } from '@/stores/orders.ts'

const props = defineProps<{
  notification:Notification
}>()
const appUserStore = useAppUserStore();
const orderStore = useOrderStore();

const user = ref<AppUser>();
const order = ref<Order>();
const open = ref<boolean>();
const errorMessage = ref("");
const showErrorMessage = ref(false);

const getUser = async () => {
  showErrorMessage.value = false;
  user.value = await appUserStore.getUser(props.notification.user_id)
  if (appUserStore.errorMessage){
    errorMessage.value = appUserStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}/${month}/${year}`;
}

const getOrder = async () => {
  order.value = await orderStore.getOrder(props.notification.data.order_id)
}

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

const convertNotificationType = (type: string) => {
  switch (type) {
    case "activation_success":
      return "Activation de compte";
    case "order_accepted":
      return "Commande accepter";
    case "order_on_road":
      return "Commande récupérer";
    case "order_on_delivery":
      return "Commande en chemin";
    case "order_delivered":
      return "Commande livré"
    case "batch-send":
      return "Campagne"
    case "new_order":
      return "Nouvelle commande"
    case "activation_failed":
      return "Echec d'activation"
    default:
      return "Notification"
  }
}

onMounted(async () => {
  if (props.notification.type=="new_order" || props.notification.type=="order_on_delivery" || props.notification.type=="order_delivered" || props.notification.type=="order_accepted" || props.notification.type=="order_on_road") {
    await getOrder()
  }
})

watch(()=>open.value, (newValue) => {
  if (newValue) {
    getUser()
  }
})
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <Dialog :open="open" >
    <DialogTrigger as-child>
      <Button
        size="sm"
        variant="ghost"
        class="text-gray-300 hover:text-white hover:bg-gray-800"
        @click="open = true"
      >
      <Eye class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-2xl">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Eye class="h-5 w-5" />
          Détails de la Notification
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Informations complètes de la notification envoyée
        </DialogDescription>
      </DialogHeader>
      <ScrollArea class="max-h-[70vh] pr-4">
        <div class="space-y-6">
          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <MessageSquare class="h-4 w-4" />
              Contenu de la Notification
            </h3>
            <div class="space-y-3">
              <div>
                <Label class="text-gray-300">Titre</Label>
                <p class="text-white font-medium text-lg">{{ notification.title }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Message</Label>
                <p class="text-white bg-gray-800 p-3 rounded-lg border border-gray-700">{{ notification.message }}</p>
              </div>
              <div class="flex items-center gap-4">
                <div>
                  <Label class="text-gray-300">Type</Label>
                  <div class="mt-1">
                    <StatusBadge :status="convertNotificationType(notification.type)" variant="default" class="text-white"/>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div v-if="user">
            <Separator class="bg-gray-700" />

            <h3 class="text-white font-medium m-3 flex items-center gap-2">
              <User class="h-4 w-4" />
              Informations du Destinataire
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <Label class="text-gray-300">Nom Complet</Label>
                <p class="text-white font-medium">{{ user.first_name}} {{user.last_name}}</p>
              </div>
              <div>
                <Label class="text-gray-300">Rôle</Label>
                <div class="mt-1">
                  <Badge
                    variant="outline"
                    :class=' user.role === "Driver" ? "border-blue-500 text-blue-400" : "border-green-500 text-green-400"'
                  >
                    {{user.role =="Driver" ? "Chauffeur":"Client"}}
                  </Badge>
                </div>
              </div>
            </div>
          </div>

          <div v-if="order">
            <Separator class="bg-gray-700" />

            <h3 class="text-white font-medium m-3 flex items-center gap-2">
              <User class="h-4 w-4" />
              Informations de la commande
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <Label class="text-gray-300">Code Commande</Label>
                <p class="text-white font-medium">{{order.code}}</p>
              </div>
              <div>
                <Label class="text-gray-300">Status actuel</Label>
                <div class="mt-1">
                  <StatusBadge :status="convertOrderStatus(order.status)"/>
                </div>
              </div>
            </div>
          </div>

          <Separator class="bg-gray-700" />

          <div>
            <h3 class="text-white font-medium mb-3 flex items-center gap-2">
              <Clock class="h-4 w-4" />
              Informations Temporelles
            </h3>
            <div class="grid grid-cols-2 gap-4">
              <div>
                <Label class="text-gray-300">Créé le</Label>
                <p class="text-white font-medium">{{ formatDate(notification.created_at.toString()) }}</p>
              </div>
              <div>
                <Label class="text-gray-300">Lu le</Label>
                <p class="text-white font-medium">
                  <span v-if="notification.read_at">{{ formatDate(notification.read_at.toString()) }}</span>
                  <span v-else class="text-gray-400 italic">Non lu</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </ScrollArea>
      <div class="flex justify-end pt-4">
        <Button @click="open= false" class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
        Fermer
        </Button>
      </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
