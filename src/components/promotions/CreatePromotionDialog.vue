<script setup lang="ts">
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import { Plus } from 'lucide-vue-next'
import { usePromotionStore } from '@/stores/promotions.ts'
import { ref, watch } from 'vue'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'
import { FormItem, FormField, FormLabel, FormMessage } from '@/components/ui/form'
import {CircleCheckBig, CircleX} from 'lucide-vue-next'

const promotionStore = usePromotionStore();

const errorMessage= ref('');
const showErrorMessage = ref(false);
const successMessage= ref('');
const showSuccessMessage = ref(false);
const loading = ref(false);
const isCodeAvailable = ref<boolean>();

const formSchema = toTypedSchema(z.object({
  code:z.string().min(3, "Le code doit contenir au moins 5 caratères"),
  discount:z.number().min(1, "La réduction doit être au moins de 1%").max(100, "La réduction ne doit pas dépassé 100%"),
  start:z.string().optional().nullable(),
  end:z.string().optional().nullable(),
  available_usage:z.number().min(1,"La promotion doit avoir au moins une utilisation de disponible").optional().nullable()
}))

const {handleSubmit, values} = useForm({
  validationSchema: formSchema,
})

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()); // Get last 2 digits

  return `${year}-${month}-${day}`;
}

const createPromotion = handleSubmit( async  (values)=>{
  showErrorMessage.value = false;
  showSuccessMessage.value = false;
  loading.value = true;
  if (await promotionStore.createPromotion(values.code,values.discount,values.available_usage??undefined,values.start?formatDate(values.start):undefined,values.end?formatDate(values.end):undefined) ){
    loading.value = false;
    successMessage.value = "Promotion crée avec success";
    showSuccessMessage.value = true;
    await promotionStore.getPromotions();
  }else{
    if (promotionStore.errorMessage){
      errorMessage.value = promotionStore.errorMessage;
    }else {
      errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    }
    loading.value = false;
    showErrorMessage.value = true;
  }
})

const checkCode = async (code: string) => {
  showErrorMessage.value = false;
  loading.value = true;
  isCodeAvailable.value = await promotionStore.checkAvailablePromotionCode(code);
  loading.value = false;
}

watch(()=>values.code,(newCode)=>{
  if(newCode){
    checkCode(newCode);
  }
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog>
    <DialogTrigger asChild>
      <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
        <Plus class="h-4 w-4 mr-2" />
        Créer Code Promo
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800">
      <DialogHeader>
        <DialogTitle class="text-white">Créer Nouveau Code Promo</DialogTitle>
        <DialogDescription class="text-gray-400">
          Configurer un nouveau code promotionnel pour les utilisateurs
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-4" @submit="createPromotion">
        <FormField v-slot="{componentField}" name="code" >
          <FormItem>
            <FormLabel>Code Promo</FormLabel>
            <Input
              v-bind="componentField"
              placeholder="ECONOMIE20"
              class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </FormItem>
          <div v-if="isCodeAvailable!==undefined">
            <div v-if="isCodeAvailable" class="flex gap-2 items-center text-green-500">
              <CircleCheckBig class="w-4 h-4 "></CircleCheckBig>
              <p>Le code est utilisable</p>
            </div>
            <div v-else class="flex gap-2 text-red-500 items-center">
              <CircleX class="w-4 h-4 "></CircleX>
              <p>Le code est déjà utilisé</p>
            </div>
          </div>
          <FormMessage/>
        </FormField>

        <FormField v-slot="{componentField}" name="discount" >
          <FormItem>
            <FormLabel>Remise (%)</FormLabel>
            <Input
              v-bind="componentField"
              type="number"
              placeholder="20"
              class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </FormItem>
          <FormMessage/>
        </FormField>

        <FormField v-slot="{componentField}" name="available_usage" >
          <FormItem>
            <FormLabel>Nombre d'utilisation disponible (laisser ce champ vide pour un usage illimitée )</FormLabel>
            <Input
              v-bind="componentField"
              type="number"
              placeholder="20"
              class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
            />
          </FormItem>
          <FormMessage/>
        </FormField>

        <FormField v-slot="{componentField}" name="start" >
          <FormItem>
            <FormLabel>Date de début </FormLabel>
            <Input
              v-bind="componentField"
              type="date"
              class="bg-gray-800 border-gray-700 text-white"
            />
          </FormItem>
          <FormMessage/>
        </FormField>

        <FormField v-slot="{componentField}" name="end" >
          <FormItem>
            <FormLabel>Date d'Expiration </FormLabel>
            <Input
              v-bind="componentField"
              type="date"
              class="bg-gray-800 border-gray-700 text-white"
            />
          </FormItem>
          <FormMessage/>
        </FormField>
        <div class="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            :disabled="loading"
            class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
            Annuler
          </Button>
          <Button :disabled="loading || !isCodeAvailable" class=" flex-1 bg-[#FF7300] hover:bg-[#e6670a] text-white">
            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Traitement...
            </div>
            <p v-else>Créer Code Promo</p>
          </Button>
        </div>

      </form>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
