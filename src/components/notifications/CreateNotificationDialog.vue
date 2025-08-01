<script setup lang="ts">

import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import DefaultFormInput from '@/components/utils/DefaultFormInput.vue'
import { Send,Plus } from 'lucide-vue-next'
import { Textarea } from '@/components/ui/textarea'
import { ref } from 'vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import { useNotificationStore } from '@/stores/notifications.ts'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import { Dialog,DialogHeader,DialogContent, DialogTitle,DialogDescription, DialogTrigger } from '@/components/ui/dialog'

const notificationStore = useNotificationStore();

const formSchema = toTypedSchema(z.object({
  userType:z.string(),
  title:z.string(),
  message:z.string(),
}))

const {handleSubmit, resetForm} = useForm({
  validationSchema: formSchema,
})

const loading = ref<boolean>(false);
const showErrorMessage = ref<boolean>(false);
const errorMessage = ref<string>('');
const successMessage = ref<string>('');
const showSuccessMessage = ref<boolean>(false);
const  open = ref<boolean>()

const createNotification = handleSubmit(async (values) => {
  loading.value = true;
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (await notificationStore.createNotification(values.title,values.message,values.userType=='all'?undefined:values.userType)){
    loading.value = false;
    successMessage.value = "Notification crée avec success";
    showSuccessMessage.value = true;
    await notificationStore.fetchNotifications();
    open.value = false;
  }else {
    loading.value = false;
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    showErrorMessage.value = true;
  }
  resetForm();
});

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog :open="open" >
    <DialogTrigger as-child>
      <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white" >
      <Plus class="h-4 w-4 mr-2" />
      Envoyer Notification
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-lg">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Send class="h-5 w-5" />
          Envoyer Nouvelle Notification
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Créer et envoyer une notification push aux utilisateurs
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-3" @submit="createNotification">
        <FormField v-slot="{componentField}" name="userType">
          <FormItem>
            <FormLabel class="text-gray-300" >Public Cible</FormLabel>
            <Select v-bind="componentField">
              <FormControl>
                <SelectTrigger class="bg-gray-800 border-gray-700 text-white">
                  <SelectValue placeholder="Sélectionner le public" />
                </SelectTrigger>
              </FormControl>
              <SelectContent class="bg-gray-900 border-gray-700">
                <SelectItem value="all" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Tous les Utilisateurs
                </SelectItem>
                <SelectItem value="Client" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Clients Seulement
                </SelectItem>
                <SelectItem value="Driver" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Transporters Seulement
                </SelectItem>
              </SelectContent>
            </Select>
            <FormMessage/>
          </FormItem>
        </FormField>

        <default-form-input
          name="title"
          label="Titre"
          placeholder="Titre de la notification"
        />

        <FormField v-slot="{componentField}" name="message">
          <FormItem>
            <FormLabel class="text-gray-300" >Message</FormLabel>
            <FormControl>
                   <Textarea
                     v-bind="componentField"
                     placeholder="Message de la notification"
                     class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400"
                   />
            </FormControl>
          </FormItem>
          <FormMessage/>
        </FormField>

        <div class="flex gap-2 my-4">
          <Button
            type="button"
            variant="outline"
            @click="open=false"
            :disabled="loading"
            class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
          Annuler
          </Button>
          <Button
            :disabled="loading"
            type="submit"
            class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Traitement...
            </div>
            <div v-else class="flex items-center gap-2">
              <Send class="h-4 w-4 mr-2" />
              Envoyer Maintenant
            </div>
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
