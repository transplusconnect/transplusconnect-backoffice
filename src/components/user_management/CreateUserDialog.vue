<script setup lang="ts">

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger
} from '@/components/ui/dialog'
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select'
import { Button } from '@/components/ui/button'
import { Eye, EyeOff, Plus } from 'lucide-vue-next'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import { ref } from 'vue'
import DefaultFormInput from '@/components/utils/DefaultFormInput.vue'
import { FormItem, FormField, FormLabel, FormControl, FormMessage } from '@/components/ui/form'
import { useAppUserStore } from '@/stores/appUsers.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'


const formSchema = toTypedSchema(z.object({
  firstName:z.string({required_error:"Requis"}),
  lastName:z.string({required_error:"Requis"}),
  email:z.string({required_error:"Requis"}).email({message:"Veuillez fournir un email valide"}),
  password:z.string({required_error:"Requis"}).min(6,"Le mot de passe doit contenir au moins 6 caractères"),
  phone:z.string({required_error:"Requis"}),
  role:z.string({required_error:"Requis"}),
}))

const {handleSubmit, resetForm }  = useForm({
  validationSchema: formSchema,
})

const userStore = useAppUserStore();

const loading = ref<boolean>(false);
const errorMessage = ref<string>('');
const successMessage = ref<string>('');
const showSuccessMessage = ref<boolean>(false);
const showErrorMessage = ref<boolean>(false);
const open = ref<boolean>();

const createUser = (handleSubmit (  async (values) =>{
  loading.value = true;
  showErrorMessage.value = false;
  showSuccessMessage.value = false;
  if ( await userStore.create(values.firstName,values.lastName,values.email,values.password,values.phone,values.role)){
    loading.value = false;
    successMessage.value = "Utilisateur crée avec succès";
    showSuccessMessage.value = true;
    await userStore.getUsers();
    await userStore.getDriverAccounts();
  }else{
    loading.value = false;
    errorMessage.value = "Une erreur s'est produite, veuillez réessayer";
    showErrorMessage.value = true;
  }
  resetForm();
} ))
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog :open="open" >
    <DialogTrigger as-child>
      <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
        <Plus class="h-4 w-4 mr-2" />
        Ajouter utilisateur
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-md">
      <DialogHeader>
        <DialogTitle class="text-white">Ajouter Nouvel Utilisateur</DialogTitle>
        <DialogDescription class="text-gray-400">
          Créer un nouveau compte utilisateur
        </DialogDescription>
      </DialogHeader>

      <form @submit="createUser"  class="space-y-4">
        <div class="grid grid-cols-2 gap-4">
          <div>
            <default-form-input
              name="firstName"
              label="Prénom"
              placeholder="John"
            />
          </div>
          <div>
            <default-form-input name="lastName" label="Nom" placeholder="Doe"/>
          </div>
        </div>

        <div>
          <default-form-input name="email" label="Email" placeholder="johndoze@mail.com"/>
        </div>

        <div>
          <default-form-input
            name="password"
            label="Mot de passe"
            placeholder="••••••••••••••••"
            :icon="{
              name:Eye
            }"
            :password="{
              hiddenPasswordIcon:{
                name:EyeOff
              }
            }"
          />
        </div>

        <div>
          <default-form-input name="phone" label="Numéro de téléphone" placeholder="0300000"/>
        </div>

        <div>
          <FormField v-slot={componentField} name="role">
            <FormItem>
              <FormLabel class="text-gray-300" >Rôle</FormLabel>
              <Select v-bind="componentField">
                <FormControl>
                  <SelectTrigger class="bg-gray-800 border-gray-700 text-white">
                    <SelectValue placeholder="Sélectionner le rôle" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent class="bg-gray-900 border-gray-700">
                  <SelectItem value="Client" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                    Client
                  </SelectItem>
                  <SelectItem value="Driver" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                    Chauffeur
                  </SelectItem>
                </SelectContent>
              </Select>
              <FormMessage/>
            </FormItem>
          </FormField>
        </div>

        <div class="flex gap-3 pt-4">
          <Button
            type="button"
            variant="outline"
            @click="open = false"
            :disabled="loading"
            class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
          Annuler
          </Button>
          <Button type="submit" :disabled="loading" class="flex-1 bg-[#FF7300] hover:bg-[#e6670a] text-white">

            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Création...
            </div>

            <div v-else class="flex items-center gap-2">
              <Plus className="h-4 w-4 mr-2" />
              Créer Utilisateur
            </div>
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
