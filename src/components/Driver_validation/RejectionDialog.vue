<script setup lang="ts">

import {
  DialogContent,
  DialogTitle,
  DialogHeader,
  DialogDescription,
  DialogClose, Dialog, DialogTrigger
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { useDriverStore } from '@/stores/drivers.ts'
import { ref, watch } from 'vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import DefaultSpinner from '@/components/utils/DefaultSpinner.vue'
import { Ban } from 'lucide-vue-next'


const props = defineProps<{
  id: string
}>()
const driverStore = useDriverStore();

const errorMessage= ref("");
const showErrorMessage= ref(false);
const showSuccessMessage= ref(false);
const loading = ref(false);


const rejectDriverSubmission = async () => {
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  const dialog = document.getElementById('dialog-close') as HTMLDivElement
  if (await driverStore.rejectSubmission(props.id)){
    showSuccessMessage.value = true;
    if (dialog){
      dialog.click();
    }else{
      errorMessage.value = "Une erreur est survenue";
      showErrorMessage.value = true;
    }
  }else{
    if (driverStore.errorMessage){
      errorMessage.value=driverStore.errorMessage;
    }else{
      errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    }
    showErrorMessage.value = true;
  }
}

watch(()=>driverStore.loading,(newLoading)=>{
  loading.value=newLoading;
})
</script>

<template>
  <success-message-toast :show-toast="showSuccessMessage" message="Candidature rejetée avec success"/>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <Dialog>
    <DialogTrigger>
      <Button
        variant="outline"
        class="border-red-600 text-red-400 hover:bg-red-600 hover:text-white bg-transparent"
      >
        <Ban class="h-4 w-4 mr-2" />
        Rejeter
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800">
      <DialogHeader>
        <DialogTitle class="text-white">Rejeter la candidature du Chauffeur</DialogTitle>
        <DialogDescription class="text-gray-400">
          Êtes-vous sûr de vouloir rejeter cette candidature ?
        </DialogDescription>
      </DialogHeader>
      <div class="space-y-4">
        <div class="flex gap-2 justify-center">
          <DialogClose  id="dialog-close">
            <Button
              variant="outline"
              class="border-gray-700 text-white hover:bg-gray-800"
              :disabled="loading"
            >
              Annuler
            </Button>
          </DialogClose>
          <div>
            <Button
              variant="destructive"
              @click="rejectDriverSubmission"
              class="bg-red-600 hover:bg-red-700 text-white"
            >
              <default-spinner v-if="loading"/>
              <span v-else>Rejeter la candidature</span>
            </Button>
          </div>

        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
