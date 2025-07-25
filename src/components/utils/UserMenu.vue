<script setup lang="ts">

import {DropdownMenu,DropdownMenuTrigger,DropdownMenuContent, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuItem} from "@/components/ui/dropdown-menu";
import {Button} from "@/components/ui/button";
import {type HTMLAttributes, ref} from "vue";
import {cn} from "@/lib/utils.ts";
import {Shield,LogOut} from "lucide-vue-next";
import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogCancel,
  AlertDialogAction,
  AlertDialogTrigger
} from "@/components/ui/alert-dialog";
import {useRouter} from "vue-router";
import {useUserStore} from "@/stores/user.ts";
import type {User} from "@/models/user.ts";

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
const showUserDetails = ref(false);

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


        <AlertDialog>
          <AlertDialogTrigger>
            <DropdownMenuItem
              class=" w-full text-red-400 hover:bg-red-500/10 focus:bg-red-500/10 cursor-pointer"
            >
            <LogOut class="mr-2 h-4 w-4" />
            <span>Se Déconnecter</span>
            </DropdownMenuItem>
          </AlertDialogTrigger>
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
    </DropdownMenuContent>
  </DropdownMenu>

</template>

<style scoped>

</style>
