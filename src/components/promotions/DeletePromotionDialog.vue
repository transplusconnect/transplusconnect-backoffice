<script setup lang="ts">

import {AlertDialog, AlertDialogContent, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,AlertDialogDescription, AlertDialogFooter, AlertDialogAction,AlertDialogCancel} from "@/components/ui/alert-dialog";
import {Edit, Trash2} from "lucide-vue-next";
import type {Promotion} from "@/models/promotion.ts";
import {ref} from "vue";
import {usePromotionStore} from "@/stores/promotions.ts";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";
import SuccessMessageToast from "@/components/utils/SuccessMessageToast.vue";
import {Button} from "@/components/ui/button";

const props = defineProps<{
  promotion:Promotion
}>()

const promotionStore = usePromotionStore();

const errorMessage= ref('');
const showErrorMessage = ref(false);
const successMessage= ref('');
const showSuccessMessage = ref(false);
const loading = ref(false);
const open = ref<boolean>(false);

const deletePromotion = async () => {
  loading.value = true
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (await promotionStore.delete(props.promotion.id)){
    loading.value = false;
    successMessage.value = "Promotion supprimer avec success";
    showSuccessMessage.value = true;
    await promotionStore.getPromotions();
    open.value = false;
  }else{
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    loading.value = false;
    showErrorMessage.value = true;
  }
}
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <AlertDialog :open="open" :default-open="open">
    <AlertDialogTrigger as-child>
      <Button @click="open=true" size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Trash2 class="h-4 w-4" />
      </Button>
    </AlertDialogTrigger>
    <AlertDialogContent class="bg-gray-900 border-gray-800">
      <AlertDialogHeader>
        <AlertDialogTitle class="text-white flex items-center gap-2">
          <Trash2 class="h-5 w-5 text-red-500" />
          Supprimer la Promotion
        </AlertDialogTitle>
        <AlertDialogDescription class="text-gray-400">
          Êtes-vous sûr de vouloir supprimer définitivement la promotion <strong>{{ promotion.code }}</strong> ?
          <br />
          <br />
          Cette action ne peut pas être annulée. La promotion sera supprimée et ne pourra plus être utilisée.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel
          @click="open = false"
          class="border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          :disabled="loading"
        >
          Annuler
        </AlertDialogCancel>
        <AlertDialogAction
          @click="deletePromotion"
          :disabled="loading"
          class="bg-red-600 hover:bg-red-700 text-white"
        >
          <div v-if="loading" class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Suppression...
          </div>
          <div v-else class="flex items-center gap-2">
            <Trash2 class="h-4 w-4 mr-2" />
            Supprimer
          </div>
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

<style scoped>

</style>
