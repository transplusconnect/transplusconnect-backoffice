<script setup lang="ts">
import PageHeader from '@/components/utils/PageHeader.vue'
import FilterBar from '@/components/utils/FilterBar.vue'
import DataTable from '@/components/utils/DataTable.vue'
import { computed, h, onMounted, ref, watch } from 'vue'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import {useOrderStore} from "@/stores/orders.ts";
import ErrorMessageToast from "@/components/utils/ErrorMessageToast.vue";
import type {Order} from "@/models/order.ts";
import DashboardShell from '@/components/utils/DashboardShell.vue'
import ActionButtons from '@/components/order_management/ActionButtons.vue'

const columns = [
  { key: "id", label: "ID Commande" },
  { key: "date", label: "Date" },
  { key: "client", label: "Client" },
  { key: "driver", label: "Chauffeur" },
  { key: "distance", label: "Distance" },
  {
    key: "status",
    label: "Statut",
    component:({value})=>h(StatusBadge,{status:value})
  },
  { key: "price", label: "Prix Total" },

  {
    key: "actions",
    label: "Actions",
    component:({value})=>h(ActionButtons, {order:value})
  },
]

const filters = [
{
  label: "Statut",
  options: [
    { value: "all", label: "Tous les Statuts" },
    { value: "pending", label: "En Attente" },
    { value: "processing", label: "En Cours" },
    { value: "on_delivery", label: "En chemin" },
    { value: "delivered", label: "Livré" },
  ],
  defaultValue: "all",
},
]

const orderStore = useOrderStore();

const errorMessage = ref<string>('');
const showErrorMessage = ref(false);
const orders = ref<Order[]>();
const startDate = ref<string | null>();
const endDate = ref<string | null>();
const filter = ref<string>();
const searchTerm = ref<string>();


const getOrders = async () => {
showErrorMessage.value = false;
orders.value = await orderStore.getOrders();
}

const search = async () => {
showErrorMessage.value = false;
orders.value = await orderStore.searchOrder(searchTerm.value,filter.value=="all"?undefined:filter.value,startDate.value??undefined,endDate.value??undefined);
}

const formatDate=(dateString: string, alternative?:boolean)=>{
const date = new Date(dateString);
const day = String(date.getDate()).padStart(2, '0');
const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based


if (alternative){
  const year = String(date.getFullYear());
  return `${year}-${month}-${day}`;
}else{
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits
  return `${day}-${month}-${year}`;
}

}

const convertOrderStatus = (type: "pending"|"accepted"|"on_road"|"on_delivery"|"delivered") => {
switch (type) {
  case "pending":
    return "En attente";
  case "accepted":
    return "Accepter";
  case "on_road":
    return "Récuperation";
  case "on_delivery":
    return "En chemin";
  case "delivered":
    return "Livré"
}
}

const orderData = computed(()=>{
if (orders.value){
  let data = [];
  orders.value.forEach((order)=>{
    data.push({
      id:order.code,
      date:formatDate(order.created_at.toString()),
      client:order.user ? `${order.user.first_name} ${order.user.last_name}` : '_',
      driver:order.transporter? `${order.transporter.user.first_name} ${order.transporter.user.last_name}` : '_',
      distance: order.estimated_distance+'km',
      status: convertOrderStatus(order.status),
      price:order.total_price+'€',
      actions:order
    })
  });
  return data;
}
return [];
})

onMounted(async () => {
await getOrders();
})

watch(()=>orderStore.errorMessage,(newMessage)=>{
if (newMessage) {
  errorMessage.value = newMessage;
  showErrorMessage.value = true;
}
})
</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Gestion des Commandes & Livraisons"></PageHeader>


    <FilterBar searchPlaceholder="Rechercher des commandes..." :filters=filters :showFilterButton=true :show-dates="true" @submit="search" @search="value => searchTerm=value" @filter-change="value => filter=value" @date-change="content => {startDate=content.start_date; endDate=content.end_date}" />

    <DataTable :columns="columns" :data="orderData" />
  </dashboard-shell>
</template>

<style scoped>

</style>
