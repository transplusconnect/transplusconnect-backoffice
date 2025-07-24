<script setup lang="ts">

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger
} from "@/components/ui/dialog";
import {Trash2, AlertTriangle} from "lucide-vue-next";
import {ref} from "vue";
import type {AppUser} from "@/models/appUser.ts";
import {Button} from "@/components/ui/button";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";
import {useAppUserStore} from "@/stores/appUsers.ts";
import SuccessMessageToast from "@/components/utils/SuccessMessageToast.vue";

const props = defineProps<{
  user:AppUser
}>();
const userStore = useAppUserStore();

const open = ref<boolean>();
const loading = ref(false);
const errorMessage = ref("");
const showErrorMessage = ref(false);
const showSuccessMessage = ref(false);
const successMessage = ref("");

const deleteUser = async () => {
  loading.value = true;
  showErrorMessage.value = false;
  if (await userStore.deleteUser(props.user.id)) {
    loading.value = false;
    successMessage.value = "Utilisateur supprimer avec succès"
    showSuccessMessage.value = true;
    await userStore.getUsers();
    await userStore.getDriverAccounts();
    open.value = false;
  }else{
    loading.value = false;
    errorMessage.value = "Une erreur s'est produite";
    showErrorMessage.value = true;
  }
}
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <success-message-toast :show-toast="showSuccessMessage" :message="successMessage"/>
  <Dialog :open="open">
    <DialogTrigger>
      <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Trash2 class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-md">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Trash2 class="h-5 w-5 text-red-500" />
          Supprimer le compte
        </DialogTitle>
        <DialogDescription className="text-gray-400">
          Cette action est irréversible et supprimera définitivement le compte
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-4">
        <div class="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
          <div class="flex items-center gap-2 mb-2">
            <AlertTriangle class="h-4 w-4 text-red-500" />
            <span class="text-red-500 font-medium">Danger</span>
          </div>
          <p class="text-gray-300 text-sm">
            Êtes-vous sûr de vouloir supprimer définitivement le compte de <strong>{{user.first_name}} {{user.last_name}}</strong> ?
          </p>
          <p class="text-gray-400 text-sm mt-2">
            Cette action ne peut pas être annulée. Toutes les données associées seront perdues.
          </p>
        </div>

        <div class="flex gap-3">
          <Button
            variant="outline"
            @click="open = false"
            :disabled="loading"
            class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent"
          >
          Annuler
          </Button>
          <Button
            @click="deleteUser"
            :disabled="loading"
            class="flex-1 bg-red-600 hover:bg-red-700 text-white"
          >
            <div v-if="loading" class="flex items-center gap-2">
              <div class="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
              Suppression...
            </div>
            <div v-else class="flex items-center gap-2">
              <Trash2 class="h-4 w-4 mr-2" />
              Supprimer
            </div>
          </Button>
        </div>
      </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
