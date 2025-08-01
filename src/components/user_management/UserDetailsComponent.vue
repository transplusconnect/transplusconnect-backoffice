<script setup lang="ts">
import PageHeader from '@/components/utils/PageHeader.vue'
import { Button } from '@/components/ui/button'
import { ArrowLeft,User, Shield, MapPin, FileText} from 'lucide-vue-next'
import { useRoute, useRouter } from 'vue-router'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import DocumentCard from '@/components/Driver_validation/DocumentCard.vue'
import { computed, onMounted, ref } from 'vue'
import { useDriverStore } from '@/stores/drivers.ts'
import type { Driver } from '@/models/driver.ts'
import DashboardShell from '@/components/utils/DashboardShell.vue'

const router = useRouter()
const driverStore = useDriverStore()
const route = useRoute()

const driver = ref<Driver>()
const showErrorMessage = ref(false)
const errorMessage = ref('')
const showSuccessMessage = ref(false)

const documents = computed(() => {
  if (driver.value) {
    return [
      { id: 'Permis de conduire', src: driver.value.licence_file_url },
      { id: "Avant Carte d'identité", src:driver.value.identity_card_front_url },
      {id:"Arrière Carte d'identité", src: driver.value.identity_card_front_url },
      { id: "Photo d'identité", src: driver.value.facial_photo_url },
      { id: 'Carte grise', src: driver.value.gray_card_file_url },
      { id: 'RC Professionnelle ', src: driver.value.professional_rc_url },
      { id: 'Contrôle technique', src: driver.value.controle_technical_url },
    ]
  } else {
    return []
  }
})

const getDriver = async () => {
  showErrorMessage.value = false
  showSuccessMessage.value = false
  errorMessage.value = ''
  driver.value = await driverStore.getDriver(String(route.params.id))
  if (driverStore.errorMessage) {
    errorMessage.value = driverStore.errorMessage
    showErrorMessage.value = true
  }
}

onMounted(getDriver)
</script>

<template>
  <dashboard-shell>
    <div class="flex gap-5">
      <Button
        variant="ghost"
        size="sm"
        @click="router.back()"
        class="text-white hover:bg-gray-800"
      >
        <ArrowLeft class="h-4 w-4 mr-2" />
        Retour
      </Button>
      <PageHeader v-if="driver && driver.user" :title="`Détails du Chauffeur - ${driver.user.first_name} ${driver.user.last_name}`"></PageHeader>
    </div>


    <div v-if="driver && driver.user" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card class="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle class="text-white flex items-center gap-2">
            <User class="h-5 w-5" />
            Informations Personnelles
          </CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Prénom</Label>
              <p class="text-white font-medium">{{driver.user.first_name}}</p>
            </div>
            <div>
              <Label class="text-gray-300">Nom</Label>
              <p class="text-white font-medium">{{driver.user.last_name}}</p>
            </div>
            <div>
              <Label class="text-gray-300">Email</Label>
              <p class="text-white font-medium">{{driver.user.email}}</p>
            </div>
            <div>
              <Label class="text-gray-300">Téléphone</Label>
              <p class="text-white font-medium">{{driver.user.phone_number}}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card class="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle class="text-white flex items-center gap-2">
            <Shield class="h-5 w-5" />
            Informations du Compte
          </CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Vérification Email</Label>
              <div class="flex items-center gap-2 mt-1">
                <Badge
                  :variant="driver.user.verified ? 'default' : 'destructive'"
                  :class='driver.user.verified ? "bg-green-600" : "bg-red-600"'
                >
                  {{ driver.user.verified ? "Vérifié" : "Non vérifié" }}
                </Badge>
              </div>
            </div>
          </div>
          <div>
            <Label class="text-gray-300">Statut de validation</Label>
            <div class="mt-1">
              <StatusBadge
                :status='
                driver.is_account_validated === 1
              ? "Approuvé"
              : "Rejeté" '
              />
            </div>
          </div>
          <div>
            <Label class="text-gray-300">Solde</Label>
            <p class="text-white font-medium">{{ driver.balance ?? 'O€' }}</p>
          </div>

        </CardContent>
      </Card>
    </div>

    <Card v-if="driver" class="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle class="text-white flex items-center gap-2">
          <MapPin class="h-5 w-5" />
          Adresse
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <Label class="text-gray-300">Adresse ligne 1</Label>
            <p class="text-white font-medium">{{ driver.address_line_1 ?? '_' }}</p>
          </div>
          <div>
            <Label class="text-gray-300">Adresse ligne 2</Label>
            <p class="text-white font-medium">{{ driver.address_line_2 ?? '_' }}</p>
          </div>
          <div>
            <Label class="text-gray-300">Ville</Label>
            <p class="text-white font-medium">{{ driver.city ?? '_' }}</p>
          </div>
          <div>
            <Label class="text-gray-300">Code postal</Label>
            <p class="text-white font-medium">{{ driver.postal_code ?? '_' }}</p>
          </div>
        </div>
      </CardContent>
    </Card>

    <Card class="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle class="text-white flex items-center gap-2">
          <FileText class="h-5 w-5" />
          Documents Téléchargés
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          <DocumentCard
            v-for="doc in documents"
            :key="doc.id"
            :document-url="doc.src"
            :label="doc.id"
          />
        </div>
      </CardContent>
    </Card>
  </dashboard-shell>
</template>

<style scoped>

</style>
