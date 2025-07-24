<script setup lang="ts">
  import type { AppUser } from '@/models/appUser.ts'
  import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogDescription,
    DialogTrigger
  } from '@/components/ui/dialog'
  import {onMounted, ref} from 'vue'
  import {Eye,UserCheck, Shield, MapPin} from 'lucide-vue-next'
  import {Badge} from "@/components/ui/badge";
  import type {Driver} from "@/models/driver.ts";
  import StatusBadge from "@/components/utils/StatusBadge.vue";
  import {Button} from "@/components/ui/button";
  import {Separator} from "@/components/ui/separator";

  const props = defineProps<{
    user: AppUser;
    driver?:Driver;
  }>();

  const isDriver = ref<boolean>();
  const open = ref<boolean>();


  onMounted(async () => {
    isDriver.value = props.user.role==="Driver";
  })

</script>

<template>
  <Dialog :open="open" >
    <DialogTrigger>
      <Button size="sm" variant="ghost" class="text-gray-300 hover:text-white hover:bg-gray-800">
        <Eye class="h-4 w-4" />
      </Button>
    </DialogTrigger>
    <DialogContent class="bg-gray-900 border-gray-800 max-w-2xl">
      <DialogHeader>
        <DialogTitle class="text-white flex items-center gap-2">
          <Eye class="h-5 w-5" />
          Détails de l'utilisateur - {{user.first_name}} {{user.last_name}}
        </DialogTitle>
        <DialogDescription class="text-gray-400">
          Informations complètes du {{user.role=="Client"?"client":"chauffeur"}}
        </DialogDescription>
      </DialogHeader>

      <div class="space-y-6">
        <div>
          <h3 class="text-white font-medium mb-3 flex items-center gap-2">
            <UserCheck class="h-4 w-4" />
            Informations Personnelles
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Prénom</Label>
              <p class="text-white font-medium">{{ user.first_name }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Nom</Label>
              <p class="text-white font-medium">{{ user.last_name }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Email</Label>
              <p class="text-white font-medium">{{ user.email }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Téléphone</Label>
              <p class="text-white font-medium">{{ user.phone_number}}</p>
            </div>
          </div>
        </div>

        <Separator class="bg-gray-700" />

        <div class="mb-3">
          <h3 class="text-white font-medium mb-3 flex items-center gap-2">
            <Shield className="h-4 w-4" />
            Informations du Compte
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Vérification Email</Label>
              <div class="flex items-center gap-2">
                <Badge
                  :variant="user.verified ? 'default' : 'destructive'"
                :class="user.verified ? 'bg-green-600' : 'bg-red-600'"
                >
                  {{ user.verified ? "Vérifié" : "Non vérifié" }}
                </Badge>
              </div>
            </div>
          </div>
        </div>


      <div v-if="isDriver && driver">
        <Separator class="bg-gray-700" />

        <div>
          <h3 class="text-white font-medium mb-3 flex items-center gap-2">
            <UserCheck class="h-4 w-4" />
            Statut du Chauffeur
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Statut de validation</Label>
              <StatusBadge
                :status='driver.is_account_validated ? "Approuvé": "En Attente"'
              />
            </div>
            <div>
              <Label class="text-gray-300">Solde</Label>
              <p class="text-white font-medium">{{ driver.balance }}</p>
            </div>
          </div>
        </div>

        <Separator class="bg-gray-700" />
        <div>
          <h3 class="text-white font-medium mb-3 flex items-center gap-2">
            <MapPin class="h-4 w-4" />
            Adresse
          </h3>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Adresse ligne 1</Label>
              <p class="text-white font-medium">{{  driver.address_line_1 ?? "Non spécifié" }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Adresse ligne 2</Label>
              <p class="text-white font-medium">{{ driver.address_line_2 ?? "Non spécifié" }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Ville</Label>
              <p class="text-white font-medium">{{ driver.city }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Code postal</Label>
              <p class="text-white font-medium">{{ driver.postal_code }}</p>
            </div>
          </div>
        </div>
      </div>

    </div>

    <div class="flex justify-end pt-4">
      <Button @click="open=false" class="bg-[#FF7300] hover:bg-[#e6670a] text-white">
      Fermer
      </Button>
    </div>
    </DialogContent>
  </Dialog>
</template>

<style scoped>

</style>
