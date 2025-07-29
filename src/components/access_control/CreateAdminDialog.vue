<script setup lang="ts">
import { FormItem, FormField, FormLabel, FormMessage } from '@/components/ui/form'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import {Eye, EyeOff, Plus} from 'lucide-vue-next'
import { Button } from '@/components/ui/button'
import {toTypedSchema} from "@vee-validate/zod";
import * as z from 'zod'
import {ref} from "vue";
import {useUserStore} from "@/stores/user.ts";
import {useForm} from "vee-validate";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";
import SuccessMessageToast from "@/components/utils/SuccessMessageToast.vue";
import DefaultFormInput from "@/components/utils/DefaultFormInput.vue";

const userStore = useUserStore()

const errorMessage = ref<string>('')
const showErrorMessage = ref(false)
const showSuccessMessage = ref(false)
const successMessage = ref<string>('')
const loading = ref<boolean>(false);

const formSchema = toTypedSchema(z.object({
  username: z.string(),
  password: z.string().min(6,"Le mot de passe doit contenir au moins 6 caratères"),
  type: z.string(),
  email: z.string().email(),
}))

const { handleSubmit, resetForm } = useForm({
  validationSchema: formSchema,
})

const createAdmin = handleSubmit(async (values) =>{
  showSuccessMessage.value = false;
  showSuccessMessage.value = false;
  loading.value = true;

  if (values.type == 'manager'){
    if (await userStore.createManager(values.username, values.email,values.password)){
      loading.value = false
      successMessage.value = "Manager crée avec success";
      showSuccessMessage.value = true;
      await userStore.getUsers();
    }else{
      loading.value = false
      errorMessage.value = "Une errreur est survenue, veuillez réessayer";
      showErrorMessage.value = true;
    }
  }else{
    if (await userStore.createAdmin(values.username, values.email,values.password)){
      loading.value = false
      successMessage.value = "Administrateur crée avec success";
      showSuccessMessage.value = true;
      await userStore.getUsers();
    }else{
      loading.value = false
      errorMessage.value = "Une errreur est survenue, veuillez réessayer";
      showErrorMessage.value = true;
    }
  }
  resetForm();
})
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog>
    <DialogTrigger asChild>
      <Button class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
        <Plus class="h-4 w-4 mr-2" />
        Ajouter Admin
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800">
      <DialogHeader>
        <DialogTitle class="text-white">Ajouter Nouvel Admin</DialogTitle>
        <DialogDescription class="text-gray-400">
          Créer un nouveau compte admin avec des permissions spécifiques
        </DialogDescription>
      </DialogHeader>
      <form class="space-y-4" @submit="createAdmin">
        <default-form-input
          name="username"
          label="Pseudo"
          placeholder="ZozorTatouine"
        />
         <default-form-input
           name="email"
           label="Addresse mail"
           placeholder="zozortat27@mail.com"
         />

        <default-form-input
          name="password"
          label="Password"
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
        <FormField v-slot="{componentField}" name="type">
          <FormItem>
            <FormLabel>Rôle</FormLabel>
            <Select v-bind="componentField">
              <SelectTrigger class="bg-gray-800 border-gray-700 text-white">
                <SelectValue placeholder="Sélectionner le rôle" />
              </SelectTrigger>
              <SelectContent class="bg-gray-900 border-gray-700">
                <SelectItem value="admin" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Administrateur
                </SelectItem>
                <SelectItem value="manager" class="text-white hover:bg-gray-800 focus:bg-gray-800">
                  Manager
                </SelectItem>
              </SelectContent>
            </Select>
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
          <Button :disabled="loading" class=" flex-1 bg-[#FF7300] hover:bg-[#e6670a] text-white">
            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Traitement...
            </div>
            <p v-else>Créer administrateur</p>
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
