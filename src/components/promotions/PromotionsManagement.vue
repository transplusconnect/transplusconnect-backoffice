<script setup lang="ts">
import PageHeader from '@/components/utils/PageHeader.vue'
import DashboardShell from '@/components/utils/DashboardShell.vue'
import DataTable from '@/components/utils/DataTable.vue'
import CreatePromotionDialog from '@/components/promotions/CreatePromotionDialog.vue'
import {computed, h, onMounted, ref, watch} from 'vue'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import type {Promotion} from "@/models/promotion.ts";
import {usePromotionStore} from "@/stores/promotions.ts";
import ActionButtons from '@/components/promotions/ActionButtons.vue'

const columns = [
  { key: "code", label: "Code" },
  { key: "discount", label: "Remise" },
  { key: "target", label: "Groupe Cible" },
  { key: "uses", label: "Utilisations" },
  { key: "expiration", label: "Expiration" },
  {
    key: "status",
    label: "Statut",
    component:({value})=>h(StatusBadge,{status:value})
  },
  {
    key: "actions",
    label: "Actions",
    component:({value})=>h(ActionButtons, {promotion:value})
  },
]
const promotionStore = usePromotionStore();

const errorMessage= ref('');
const showErrorMessage = ref(false);
const promotions = ref<Promotion[]>();


const getPromotions = async () => {
showErrorMessage.value = false;
await promotionStore.getPromotions();
}

const formatDate=(dateString: string)=>{
const date = new Date(dateString);
const day = String(date.getDate()).padStart(2, '0');
const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

return `${day}/${month}/${year}`;
}

const convertPromotionType = (type: "active"|"inactive") => {
switch (type) {
  case "active":
    return "Actif";
  case "inactive":
    return "Inactif";
}
}

const promotionData = computed(()=>{
if (promotions.value){
  const data = [];
  promotions.value.forEach((promotion) => {
    data.push({
      code: promotion.code,
      discount: promotion.discount+'%',
      target: "Clients",
      uses: promotion.available_usage?(promotion.usage??'0'+'/'+promotion.available_usage??'_'):'_',
      expiration: promotion.end_date?formatDate(promotion.end_date.toString()):'_',
      status:convertPromotionType(promotion.status),
      actions:promotion,
    })
  })
  return data
}
return []
})

onMounted(async ()=>{
await getPromotions();
})

watch(()=>promotionStore.promotions,(newPromotions)=>{
if (newPromotions){
  promotions.value = newPromotions;
}
})

watch(()=>promotionStore.errorMessage, (newMessage)=>{
if (newMessage){
  errorMessage.value = newMessage;
  showErrorMessage.value = true;
}
})

</script>

<template>
  <dashboard-shell>
    <PageHeader title="Gestionnaire de Codes Promo">
      <create-promotion-dialog/>
    </PageHeader>

    <DataTable :columns="columns" :data="promotionData"/>
  </dashboard-shell>
</template>

<style scoped>

</style>
