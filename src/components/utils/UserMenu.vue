<script setup lang="ts">

import {DropdownMenu,DropdownMenuTrigger,DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {type HTMLAttributes, ref} from "vue";
import {cn} from "@/lib/utils.ts";
import { Shield, LogOut, Lock } from 'lucide-vue-next'
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction
} from "@/components/ui/alert-dialog";
import {useRouter} from "vue-router";
import {useUserStore} from "@/stores/user.ts";
import type {User} from "@/models/user.ts";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import DefaultFormInput from '@/components/utils/DefaultFormInput.vue'
import { toTypedSchema } from '@vee-validate/zod'
import * as z from 'zod'
import { useForm } from 'vee-validate'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'

const props = defineProps<{
  user?:User,
  initials?:string,
  class?:HTMLAttributes['class'],
}>()
const router = useRouter();
const userStore = useUserStore();

const loading = ref(false);
const showErrorMessage = ref(false);
const errorMessage = ref("");
const successMessage = ref('');
const showSuccessMessage = ref<boolean>(false);
const showUserDetails = ref(false);
const openModal = ref<boolean>(false);

const formSchema =toTypedSchema(z.object({
  oldPassword:z.string({message: "Veuillez entrer votre ancien mot de passe"}).min(6,"Le mot de passe doit contenir au moins 6 charatères"),
  newPassword:z.string({message: "Veuillez entrer votre ancien mot de passe"}).min(6,"Le mot de passe doit contenir au moins 6 charatères"),
  newPasswordConfirmation:z.string({message: "Veuillez entrer votre ancien mot de passe"}).min(6,"Le mot de passe doit contenir au moins 6 charatères")
}).refine(
  (data)=> data.newPassword === data.newPasswordConfirmation,
  {
    message:"Mots de passes différents",
    path:["newPasswordConfirmation"]
  }
))

const {handleSubmit,resetForm} = useForm({
  validationSchema: formSchema,
})

const changePassword = handleSubmit(async (values) => {
  loading.value = true;
  showSuccessMessage.value = false;
  showErrorMessage.value = false;
  if (await userStore.changePassword(values.oldPassword,values.newPassword,values.newPasswordConfirmation)){
    loading.value = false;
    resetForm();
    successMessage.value="Changement de mot de passe éffectué";
    showSuccessMessage.value = true;
  }else{
    loading.value = false;
    resetForm();
    errorMessage.value="Une erreur est survenue, veuillez réesayer";
    showErrorMessage.value = true;
  }
})

const convertUserRole = (type: "super-admin"|"manager"|"admin") => {
  switch (type) {
    case "super-admin":
      return "Super Admin";
    case "manager":
      return "Manager";
    case "admin":
      return "Admin";
  }
}

const logout = async () => {
  showErrorMessage.value = false;
  loading.value = true;
  if ( await userStore.logout()){
    router.push("/login");
  }else {
    errorMessage.value = "Une erreur s'est produite"
    showErrorMessage.value = true;
  }
}
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog>
    <DropdownMenu >
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          :class="cn('relative h-10 w-10 rounded-full hover:bg-gray-800 transition-colors',props.class)"
          @click="showUserDetails=true"
        >
          <div class="bg-[#FF7300] rounded-full backdrop-blur-lg">
            <div class="text-white font-medium m-2">{{initials}}</div>
          </div>
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent  class="w-64 bg-gray-900 border-gray-700" align="end">
        <DropdownMenuLabel v-if="user" class="font-normal">
          <div class="flex flex-col space-y-1">
            <p class="text-sm font-medium leading-none text-white">{{ user.username }} </p>
            <p class="text-xs leading-none text-gray-400">{{user.email}}</p>
            <div class="mt-2">
                <span class="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-[#FF7300] text-white">
                  <Shield class="h-3 w-3 mr-1" />
                  {{ convertUserRole(user.access_level)}}
                </span>
            </div>
          </div>
        </DropdownMenuLabel>

        <DropdownMenuSeparator class="bg-gray-700" />

        <DialogTrigger as-child>
          <DropdownMenuItem class="cursor-pointer" >
            <div class="w-full flex">
              <Lock class="mr-2 h-4 w-4" />
              <span>Changer le Mot de Passe</span>
            </div>
          </DropdownMenuItem>
        </DialogTrigger>

        <DropdownMenuItem
          @click="openModal=true"
          class=" w-full text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer"
        >
          <LogOut class="mr-2 h-4 w-4" />
          <span>Se Déconnecter</span>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>

    <DialogContent class="bg-gray-900 border-gray-800 max-w-md">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Lock class="h-5 w-5" />
          Changer le Mot de Passe
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Saisissez votre mot de passe actuel et choisissez un nouveau mot de passe sécurisé
        </DialogDescription>
      </DialogHeader>

      <form @submit.prevent="changePassword" class="space-y-4">
        <DefaultFormInput
          name="oldPassword"
          label="Mot de passe actuel *"
          placeholder="Saisissez votre mot de passe actuel"
        />

        <DefaultFormInput
          name="newPassword"
          label="Nouveau mot de passe *"
          placeholder="Saisissez votre nouveau mot de passe"
        />

        <DefaultFormInput
          name="newPasswordConfirmation"
          label="Confirmer le nouveau mot de passe *"
          placeholder="Confirmez votre nouveau mot de passe"
        />

        <div class="flex gap-3 pt-4">
          <Button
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
              Changement...
            </div>
            <div v-else class="flex items-center gap-2">
              <Lock class="h-4 w-4 mr-2" />
              Changer le Mot de Passe
            </div>
          </Button>
        </div>
      </form>
    </DialogContent>
  </Dialog>

  <AlertDialog :open="openModal" :default-open="openModal">
    <AlertDialogContent class="bg-gray-900 border-gray-800">
      <AlertDialogHeader>
        <AlertDialogTitle class="text-white flex items-center gap-2">
          <LogOut class="h-5 w-5 text-red-400" />
          Confirmer la Déconnexion
        </AlertDialogTitle>
        <AlertDialogDescription class="text-gray-400">
          Êtes-vous sûr de vouloir vous déconnecter ? Vous devrez vous reconnecter pour accéder au tableau de bord.
        </AlertDialogDescription>
      </AlertDialogHeader>
      <AlertDialogFooter>
        <AlertDialogCancel
          @click="openModal = false"
          class="border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          :disabled="loading"
        >
          Annuler
        </AlertDialogCancel>
        <AlertDialogAction
          @click="logout"
          :disabled="loading"
          class="bg-red-600 hover:bg-red-700 text-white"
        >
          <div v-if="loading" class="flex items-center gap-2">
            <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
            Déconnexion...
          </div>
          <div v-else class="flex items-center gap-2">
            <LogOut class="h-4 w-4 mr-2" />
            Se Déconnecter
          </div>
        </AlertDialogAction>
      </AlertDialogFooter>
    </AlertDialogContent>
  </AlertDialog>
</template>

<style scoped>

</style>
