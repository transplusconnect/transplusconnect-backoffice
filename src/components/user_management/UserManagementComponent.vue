<script setup lang="ts">

import PageHeader from '@/components/utils/PageHeader.vue'
import { Tabs, TabsList, TabsContent, TabsTrigger } from '@/components/ui/tabs'
import FilterBar from '@/components/utils/FilterBar.vue'
import DataTable from '@/components/utils/DataTable.vue'
import {computed, h, onMounted, ref, watch} from 'vue'
import type { AppUser } from '@/models/appUser.ts'
import { useAppUserStore } from '@/stores/appUsers.ts'
import { useDriverStore } from '@/stores/drivers.ts'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import DashboardShell from '@/components/utils/DashboardShell.vue'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import CreateUserDialog from "@/components/user_management/CreateUserDialog.vue";
import ActionButtons from '@/components/user_management/ActionButtons.vue'
import DriversActionButtons from '@/components/user_management/DriversActionButtons.vue'

const clientColumns = [
  { key: "name", label: "Nom" },
  { key: "email", label: "Email" },
  { key: "phone", label: "Téléphone" },
  { key: "orders", label: "Total Commandes" },
  { key: "lastOrder", label: "Dernière Commande" },
  { key: "actions",
    label: "Actions",
    component:({value})=>h(ActionButtons,{user:value})
  },

]
const driverColumns = [
  { key: "name", label: "Nom" },
  { key: "email", label: "Email" },
  {
    key: "status",
    label: "Statut",
    component : ({value})=>h(StatusBadge,{status:value})
  },
  { key: "documents", label: "Documents" },
  { key: "earnings", label: "Revenus" },
  {
    key: "actions",
    label: "Actions",
    component:({value})=>h(DriversActionButtons,{driver:value.driver,user:value.user}),
  },


]
const appUserStore = useAppUserStore();
const driverStore = useDriverStore();

const users = ref<AppUser[]>();
const drivers = ref<AppUser[]>();
const errorMessage = ref<string>("");
const  showErrorMessage =ref(false);
const clientsData = ref<any[]>([]);
const tab = ref("clients");


const getUsers = async () => {
  showErrorMessage.value = false;
  await appUserStore.getUsers();
  if (appUserStore.errorMessage) {
    errorMessage.value = appUserStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const getDrivers = async () => {
  showErrorMessage.value = false;
  await appUserStore.getDriverAccounts();
  if (driverStore.errorMessage) {
    errorMessage.value = driverStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const getUserOrders = async (id:string) => {
  const data = await appUserStore.getUserOrders(id);
  if (appUserStore.errorMessage) {
    errorMessage.value = appUserStore.errorMessage;
    showErrorMessage.value = true;
    return []
  }
  return data;
}

const getClientData = async () => {
  clientsData.value=[];
  if (users.value){
    for (const user of users.value) {
      const orders = await getUserOrders(user.id);
      clientsData.value.push({
        actions:user,
        name: `${user.first_name} ${user.last_name}`,
        email: user.email,
        phone: user.phone_number,
        orders:orders.length ,
        lastOrder: orders.length>0? formatDate(orders[orders.length - 1].created_at.toString()):'_',
      })
    }
  }
}

const driverData = computed(()=>{
  if (drivers.value){
    const data = [];
    drivers.value.forEach((driver) => {
      data.push({
        actions:{driver:driver.transporter, user:driver},
        name: `${driver.first_name} ${driver.last_name}`,
        email: driver.email,
        status: driver.transporter ? driver.transporter.is_account_validated? "Approuvé":"Rejeté":"Non-soumis",
        documents: driver.transporter?"Complet":"Non-soumis",
        earnings: driver.transporter? driver.transporter.balance??"O€":"_",
      })
    })
    return data
  }
  return []
})

const searchUser = async (term:string) => {
  users.value = await appUserStore.searchUser(term);
  if (appUserStore.errorMessage) {
    await getUsers();
    errorMessage.value = appUserStore.errorMessage;
    showErrorMessage.value = true;
  }else {
    await getClientData();
  }

}

const searchDriver = async (term:string) => {
  drivers.value = await  appUserStore.searchUser(term);
  if (driverStore.errorMessage) {
    await getDrivers();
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

onMounted(async () => {
  await getUsers();
  await getDrivers();
})

watch(()=>appUserStore.users,(newUsers)=>{
  if (newUsers){
    users.value=newUsers;
    getClientData();
  }
})

watch(()=>appUserStore.drivers,(newDrivers)=>{
  if (newDrivers) drivers.value = newDrivers;
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <DashboardShell>
    <PageHeader title="Gestion des Utilisateurs">
     <CreateUserDialog/>
    </PageHeader>

    <Tabs default-value="clients" v-model="tab" class="space-y-4">
      <TabsList class="bg-gray-900 border-gray-800">
        <TabsTrigger
          value="clients"
          class="data-[state=active]:bg-[#FF7300] data-[state=active]:text-white text-gray-300"
        >
          Clients
        </TabsTrigger>
        <TabsTrigger
          value="drivers"
          class="data-[state=active]:bg-[#FF7300] data-[state=active]:text-white text-gray-300"
        >
          Chauffeurs
        </TabsTrigger>
      </TabsList>

      <TabsContent value="clients" class="space-y-4">
        <FilterBar searchPlaceholder="Rechercher des clients..." :show-filter-button="true" :show-dates="false" @reset="() => getUsers()" @search="value => searchUser(value) " />
        <DataTable :columns="clientColumns" :data="clientsData" />
      </TabsContent>

      <TabsContent value="drivers" class="space-y-4">
        <FilterBar searchPlaceholder="Rechercher des chauffeurs..." :show-filter-button="true" :show-dates="false"  @search="value => searchDriver(value)" @reset="() => getDrivers()" />
        <DataTable :columns="driverColumns" :data="driverData" />
      </TabsContent>
    </Tabs>
  </DashboardShell>
</template>

<style scoped>

</style>
