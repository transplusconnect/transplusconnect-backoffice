<script setup lang="ts">

import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription,DialogTrigger } from '@/components/ui/dialog'
import { CircleCheckBig, CircleX, Edit } from 'lucide-vue-next'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import { Input } from '@/components/ui/input'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { ref, watch } from 'vue'
import { usePromotionStore } from '@/stores/promotions.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'
import { Select,SelectValue,SelectTrigger,SelectContent,SelectItem } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import type { Promotion } from '@/models/promotion.ts'

const props = defineProps<{
  promotion:Promotion
}>()

const formSchema = toTypedSchema(z.object({
  code:z.string().min(3, "Le code doit contenir au moins 5 caratères").optional(),
  discount:z.number().min(1, "La réduction doit être au moins de 1%").max(100, "La réduction ne doit pas dépassé 100%").optional(),
  start:z.string().optional().nullable(),
  end:z.string().optional().nullable(),
  available_usage:z.number().min(1,"La promotion doit avoir au moins une utilisation de disponible").optional().nullable(),
  status:z.string({message:"Veuillez fournir une status pour le promotion"}).optional()
}))

const {handleSubmit, values} = useForm({
  validationSchema: formSchema,
})
const promotionStore = usePromotionStore();

const errorMessage= ref('');
const showErrorMessage = ref(false);
const successMessage= ref('');
const showSuccessMessage = ref(false);
const loading = ref(false);
const isCodeAvailable = ref<boolean>()
const open = ref<boolean>();

const updatePromotion = handleSubmit(async (values)=>{
  loading.value = true
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (await promotionStore.updatePromotion(props.promotion.id,values.code,values.discount,values.status,values.available_usage??undefined,values.start?formatDate(values.start):undefined,values.end?formatDate(values.end):undefined)){
    loading.value = false;
    successMessage.value = "Promotion mis à jour avec success";
    showSuccessMessage.value = true;
    open.value = false;
    await promotionStore.getPromotions();
  }else{
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    loading.value = false;
    showErrorMessage.value = true;
  }
})

const checkCode = async (code: string) => {
  showErrorMessage.value = false;
  loading.value = true;
  if (await promotionStore.checkAvailablePromotionCode(code)){
    isCodeAvailable.value = true;
  }else {
    isCodeAvailable.value = values.code == props.promotion.code;
  }
  loading.value = false;
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()); // Get last 2 digits

  return `${year}-${month}-${day}`;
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
  <Dialog :open="open">
    <DialogTrigger as-child>
      <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Edit class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-md">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Edit class="h-5 w-5" />
          Modifier la Promotion
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Modifiez les détails de la promotion {promotion.code}
        </DialogDescription>
      </DialogHeader>

      <form @submit="updatePromotion" class="space-y-4">
        <FormField v-slot="{componentField}" name="code" >
          <FormItem>
            <FormLabel>Code Promo</FormLabel>
            <Input
              :default-value="promotion.code"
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

        <FormField v-slot="{ componentField }" name="status">
          <FormItem>
            <FormLabel>Statut *</FormLabel>
            <Select v-bind="componentField" :default-value="promotion.status" :disabled="loading">
              <FormControl>
                <SelectTrigger class="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Sélectionner le statut" />
                </SelectTrigger>
              </FormControl>
              <SelectContent class="bg-gray-900 border-gray-700">
                <SelectItem value="active" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Actif
                </SelectItem>
                <SelectItem value="inactive" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Inactif
                </SelectItem>
              </SelectContent>
            </Select>
            <FormMessage/>
          </FormItem>
        </FormField>

        <FormField v-slot="{componentField}" name="discount" >
          <FormItem>
            <FormLabel>Remise (%)</FormLabel>
            <Input
              :default-value="promotion.discount"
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
              :default-value="promotion.available_usage??''"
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
              :default-value="promotion.start_date.toString()"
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
              :default-value="promotion.end_date.toString()"
              v-bind="componentField"
              type="date"
              class="bg-gray-800 border-gray-700 text-white"
            />
          </FormItem>
          <FormMessage/>
        </FormField>

        <div class="flex gap-3 pt-4">
          <Button
            @click="open=false"
            type="button"
            variant="outline"
            :disabled="loading"
          class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
          Annuler
          </Button>
          <Button
            type="submit"
            :disabled="loading"
            class="flex-1 bg-[#FF7300] hover:bg-[#e6670a] text-white"
          >
            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Mise à jour...
            </div>
           <div v-else class="flex items-center gap-2">
             <Edit class="h-4 w-4 mr-2" />
             Mettre à Jour
           </div>
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
