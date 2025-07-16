<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import { Badge } from '@/components/ui/badge'
import { useDriverStore } from '@/stores/drivers.ts'
import {computed, h, onMounted, ref} from 'vue'
import type { Driver } from '@/models/driver.ts'
import DocumentUploadProgressBar from "@/components/Driver_validation/DocumentUploadProgressBar.vue";
import StatusBadge from "@/components/utils/StatusBadge.vue";
import ReviewButton from "@/components/Driver_validation/ReviewButton.vue";
import DataTable from "@/components/utils/DataTable.vue";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";

const driverStore = useDriverStore();
const errorMessage = ref<string>('');
const showErrorMessage = ref<boolean>(false);
const pendingRequests = ref<Driver[]>();
const filters = [
    {
      label: "Status",
      options: [
        { value: "pending", label: "En attente" },
        { value: "approved", label: "Approuvé" },
        { value: "rejected", label: "Rejeté" },
      ],
      defaultValue: "pending",
    },
]

const columns = [
  { key: "name", label: "Nom du Chauffeur" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Téléphone" },
  { key: "submittedDate", label: "Date de Soumission" },
  {
    key: "documentsStatus",
    label: "Status des documents",
    component:DocumentUploadProgressBar
  },
  {
    key: "status",
    label: "Statut",
    component:({value})=>h(StatusBadge,{status:value}),
  },
  {
    key:'actions',
    label:'Actions',
    component: ({value})=>h(ReviewButton,{id:value}),
  }
]


const getValidationRequests = async () => {
  showErrorMessage.value = false;
  errorMessage.value = '';
  pendingRequests.value = await driverStore.getValidationRequest();
  if (driverStore.errorMessage){
    errorMessage.value = driverStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}-${month}-${year}`;
}

const tableData = computed( ()=>{
  if (pendingRequests.value && pendingRequests.value.length > 0) {
    const data = [];
    pendingRequests.value.forEach(item => {
      data.push({
        "actions":item.id,
        "name":`${item.user.first_name} ${item.user.last_name}`,
        "email":item.user.email,
        "phone":item.user.phone_number,
        "submittedDate":formatDate(item.created_at.toString()),
        "status":"En attente",
        "documents":{
          "driverLicence":{uploaded:item.licence_file_url!==null},
          "identityCardFront":{uploaded:item.identity_card_front_url!==null},
          "identityCardBack":{uploaded:item.identity_card_back_url!==null},
          "technicalControl":{uploaded:item.controle_technical_url!==null},
          "gray-card":{uploaded:item.gray_card_file_url!==null},
          "photo":{uploaded:item.facial_photo_url!==null},
          "rc-pro":{uploaded:item.professional_rc_url!==null},
          "siret":{uploaded:item.siret_number!==null},
          "account_number":{uploaded:item.account_number!==null},
        }
      })
    })
    return data
  }
  return []
})

onMounted(async () => {
  await getValidationRequests();
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Validation des transporteurs">
      <Badge variant="outline" class="border-yellow-500 text-yellow-400" >
        {{pendingRequests?.length ?? 0}} Requêtes en attente
      </Badge>
    </PageHeader>
    <!--- TODO:Implement search drivers and activate filters -->
    <!--<filter-bar search-placeholder="Search drivers..." :filters="filters" :show-filter-button="true"/>-->
    <div v-if="pendingRequests && pendingRequests.length>0">
      <data-table  :columns="columns" :data="tableData"/>
    </div>
    <p v-else>Aucune requête en attente </p>

  </dashboard-shell>
</template>

<style scoped>

</style>
