<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Send } from 'lucide-vue-next'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import { FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form'
import DefaultFormInput from '@/components/utils/DefaultFormInput.vue'
import { ref, watch } from 'vue'
import { useNotificationStore } from '@/stores/notifications.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'

const formSchema = toTypedSchema(z.object({
  userType:z.string(),
  title:z.string(),
  message:z.string(),
}))

const {handleSubmit,values} = useForm({
  validationSchema: formSchema,
})

const notificationStore = useNotificationStore();

const loading = ref<boolean>(false);
const showErrorMessage = ref<boolean>(false);
const errorMessage = ref<string>('');
const successMessage = ref<string>('');
const showSuccessMessage = ref<boolean>(false);

const createNotification = handleSubmit(async (values) => {
  loading.value = true;
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (await notificationStore.createNotification(values.title,values.message,values.userType=='all'?undefined:values.userType)){
    loading.value = false;
    successMessage.value = "Notification crée avec success";
    showSuccessMessage.value = true;
  }else {
    loading.value = false;
    errorMessage.value = "Une erreur est survenue, veuillez réessayer";
    showErrorMessage.value = true;
  }
});

watch(()=>values,(values)=>{
  console.log(values)
})
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <dashboard-shell>
    <PageHeader title="Notifications Push" />

    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card class="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle class="text-white">Envoyer Nouvelle Notification</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <form @submit="createNotification">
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

        </CardContent>
      </Card>
    </div>
  </dashboard-shell>
</template>

<style scoped>

</style>
