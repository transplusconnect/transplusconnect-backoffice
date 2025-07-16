<script setup lang="ts">
import DashboardShell from '@/components/utils/DashboardShell.vue'
import { Button } from '@/components/ui/button'
import { useRoute, useRouter } from 'vue-router'
import { ArrowLeft, Check } from 'lucide-vue-next'
import { computed, onMounted, ref } from 'vue'
import type { Driver } from '@/models/driver.ts'
import { useDriverStore } from '@/stores/drivers.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import RejectionDialog from '@/components/Driver_validation/RejectionDialog.vue'
import SuccessMessageToast from '@/components/utils/SuccessMessageToast.vue'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import DocumentCard from '@/components/Driver_validation/DocumentCard.vue'

const router = useRouter()
const driverStore = useDriverStore()
const route = useRoute()

const driver = ref<Driver>()
const showErrorMessage = ref(false)
const errorMessage = ref('')
const showSuccessMessage = ref(false)

const documentsStats = computed(() => {
  if (driver.value) {
    return {
      driverLicence: { uploaded: driver.value.licence_file_url !== null },
      identityCardFront: { uploaded: driver.value.identity_card_back_url !== null },
      identityCardBack: { uploaded: driver.value.identity_card_back_url !== null },
      technicalControl: { uploaded: driver.value.controle_technical_url !== null },
      grayCard: { uploaded: driver.value.gray_card_file_url !== null },
      photo: { uploaded: driver.value.facial_photo_url !== null },
      rcPro: { uploaded: driver.value.professional_rc_url !== null },
      siret: { uploaded: driver.value.siret_number !== null },
      account_number: { uploaded: driver.value.account_number !== null },
    }
  } else {
    return {}
  }
})

const documents = computed(() => {
  if (driver.value) {
    return [
      { id: 'Permis de conduire', src: driver.value.licence_file_url },
      { id: "Avant Carte d'identité", src: driver.value.identity_card_front_url },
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

const acceptDriverSubmission = async () => {
  showSuccessMessage.value = false
  showErrorMessage.value = false
  if (await driverStore.acceptSubmission(String(route.params.id))) {
    showSuccessMessage.value = true
    router.back()
  } else {
    if (driverStore.errorMessage) {
      errorMessage.value = driverStore.errorMessage
    } else {
      errorMessage.value = "Echec de l'opération, veuillez réessayer"
    }
    showErrorMessage.value = true
  }
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}-${month}-${year}`;
}

onMounted(getDriver)
</script>

<template>
  <success-message-toast :show-toast="showSuccessMessage" message="Candidature acceptée" />
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage" />
  <dashboard-shell>
    <div v-if="driver" class="flex items-center justify-between">
      <div class="flex items-center gap-4">
        <Button
          variant="ghost"
          size="sm"
          @click="router.back()"
          class="text-white hover:bg-gray-800"
        >
          <ArrowLeft class="h-4 w-4 mr-2" />
          Retour
        </Button>
        <h2 class="text-2xl font-bold text-white">
          Validation Chauffeur - {{ driver.user.first_name }} {{ driver.user.last_name }}
        </h2>
      </div>
      <div class="flex gap-2">
        <RejectionDialog :id="driver.id"/>

        <Button
          class="bg-green-600 hover:bg-green-700 text-white"
          @click="acceptDriverSubmission()"
        >
          <Check class="h-4 w-4 mr-2" />
          Valider le Compte
        </Button>
      </div>
    </div>

    <div v-if="driver" class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card class="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle class="text-white">Informations Personnelles</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Nom Complet</Label>
              <p class="text-white font-medium">
                {{ driver.user.first_name }} {{ driver.user.last_name }}
              </p>
            </div>
            <div>
              <Label class="text-gray-300">Email</Label>
              <p class="text-white font-medium">{{ driver.user.email }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Téléphone</Label>
              <p class="text-white font-medium">{{ driver.user.phone_number }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Date de Naissance</Label>
              <p class="text-white font-medium">{{ driver.birthday ?? 'Nan' }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Pays</Label>
              <p class="text-white font-medium">{{ driver.country_code ?? 'Nan' }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Vile</Label>
              <p class="text-white font-medium">{{ driver.city ?? 'Nan' }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Code postal</Label>
              <p class="text-white font-medium">{{ driver.postal_code ?? 'Nan' }}</p>
            </div>
            <div>
              <Label class="text-gray-300">Adresse Ligne 1</Label>
              <p class="text-white font-medium">{{ driver.address_line_1 ?? 'Nan' }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Adresse Ligne 2</Label>
              <p class="text-white font-medium">{{ driver.address_line_2 ?? 'Nan' }}</p>
            </div>
          </div>
          <div class="grid grid-cols-2 gap-4">
            <div>
              <Label class="text-gray-300">Numéro SIRET</Label>
              <p class="text-white font-medium">{{ driver.siret_number }}</p>
            </div>
            <div>
              <Label class="text-gray-300">IBAN</Label>
              <p class="text-white font-medium">{{ driver.account_number }}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card class="bg-gray-900 border-gray-800">
        <CardHeader>
          <CardTitle class="text-white">Statut de la Candidature</CardTitle>
        </CardHeader>
        <CardContent class="space-y-4">
          <div class="flex items-center justify-between">
            <span class="text-gray-300">Statut Actuel</span>
            <StatusBadge status="En attente" />
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-300">Date de Soumission</span>
            <span class="text-white">{{formatDate(driver.created_at.toString()) }}</span>
          </div>
          <div class="flex items-center justify-between">
            <span class="text-gray-300">Documents Téléchargés</span>
            <span class="text-white">
              {{ Object.values(documentsStats).filter((doc: any) => doc.uploaded).length }}/{{
                Object.keys(documentsStats).length
              }}
            </span>
          </div>
        </CardContent>
      </Card>
    </div>

    <Card class="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle class="text-white">Documents Requis</CardTitle>
        <CardDescription className="text-gray-400">
          Examinez tous les documents soumis avant la validation
        </CardDescription>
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

<style scoped></style>
