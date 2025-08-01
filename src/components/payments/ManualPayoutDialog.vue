<script setup lang="ts">
import {Label} from '@/components/ui/label'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-vue-next'
import UserSelector from '@/components/payments/UserSelector.vue'
import {type Driver} from '@/models/driver.ts'
import { ref } from 'vue'
import { usePaymentStore } from '@/stores/payments.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'


const paymentStore = usePaymentStore()

const loading = ref(false);
const errorMessage = ref('');
const showErrorMessage = ref(false);
const successMessage = ref('');
const showSuccessMessage = ref(false);
const selectedDriver = ref<Driver>();
const amount = ref<number>();


const payout = async ()=>{
  loading.value = true
  showErrorMessage.value = false
  if (!selectedDriver.value || !amount.value) {
    errorMessage.value = "Veuillez choisir un transporteur et un montatn pour ce versement"
  }else{
    if (await paymentStore.payout(selectedDriver.value.id,amount.value)){
      loading.value = false
      successMessage.value = `Versement de ${amount.value}€ initié avec succès pour ${selectedDriver.value.user?.first_name} ${selectedDriver.value.user?.last_name}`
      showSuccessMessage.value = true
    }else {
      loading.value = false
      if (paymentStore.errorMessage){
        errorMessage.value = paymentStore.errorMessage
      }else {
        errorMessage.value = "Echec de l'opération de versement"
      }
      showErrorMessage.value = true
    }
  }

}

const getInitials = (firstName: string, lastName: string) => {
  return `${firstName[0].toUpperCase()}${lastName[0].toUpperCase()}`;
}
const handleDialogStateChange = (open :boolean )=>{
  if (!open) {
    selectedDriver.value = undefined;
    amount.value = undefined;
  }
}

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog @update:open="value => handleDialogStateChange(value)">
    <DialogTrigger>
        <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">Déclencher Versement Manuel</Button>
    </DialogTrigger>
  <DialogContent class="bg-gray-900 border-gray-800 max-w-md">
    <DialogHeader>
      <DialogTitle class="text-white">Déclencher Versement Manuel</DialogTitle>
      <DialogDescription class="text-gray-400">
        Initier un versement manuel vers un utilisateur spécifique
      </DialogDescription>
    </DialogHeader>

    <form @submit.prevent="payout" class="space-y-6">
      <div class="space-y-2">
        <Label htmlFor="user-select" class="text-gray-300">
          Utilisateur *
        </Label>
        <UserSelector :selected-user="selectedDriver" @driver-selected="value => selectedDriver=value" @clear="selectedDriver=undefined" :disabled="loading"/>
        <div v-if="selectedDriver && selectedDriver.user" class="mt-3 p-4 bg-gray-800 rounded-lg border border-gray-700">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 bg-[#FF7300] rounded-full flex items-center justify-center text-white font-medium">
                {{getInitials(selectedDriver.user.first_name,selectedDriver.user.last_name)}}
              </div>
              <div>
                <p class="text-white font-medium">{{ selectedDriver.user.first_name}} {{selectedDriver.user.last_name}}</p>
                <p class="text-gray-400 text-sm">{{ selectedDriver.user.email }}</p>
              </div>
            </div>
            <div class="text-right">
              <p class="text-white font-medium">{{ selectedDriver.balance?? '0€' }}</p>
              <p class="text-gray-400 text-xs">Solde actuel</p>
            </div>
          </div>
        </div>
      </div>

      <div class="space-y-2">
        <Label  class="text-gray-300">
          Montant (€) *
        </Label>
        <div class="relative">
          <Input
            id="amount"
            type="number"
            step="0.01"
            min="0.01"
            placeholder="0.00"
            v-model="amount"
            class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400 pr-8"
            :disabled="loading"
            required
          />
          <span class="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 text-sm">€</span>
        </div>
        <p v-if="amount && !isNaN(Number.parseFloat(String(amount))) && Number.parseFloat(String(amount)) > 0" class="text-sm text-gray-400">
          Montant à verser:
          <span class="text-white font-medium">{{ Number.parseFloat(String(amount)).toFixed(2) }}€</span>
        </p>

      </div>

      <div class="flex gap-3 pt-4">
        <DialogClose as-child>
          <Button
            type="button"
            variant="outline"
            :disabled="loading"
            class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
            Annuler
          </Button>
        </DialogClose>

        <Button
          type="submit"
          :disabled="!selectedDriver || !amount || loading"
          class="flex-1 bg-[#FF7300] hover:bg-[#e6670a] text-white disabled:opacity-50 disabled:cursor-not-allowed"
        >

          <div v-if="loading" class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Traitement...
          </div>
          <div v-else class="flex flex-inline">
            <Plus class="h-4 w-4 mr-2" />
            Déclencher Versement
          </div>
        </Button>
      </div>
    </form>
  </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
