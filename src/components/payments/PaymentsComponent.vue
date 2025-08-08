<script setup lang="ts">

import PageHeader from '@/components/utils/PageHeader.vue'
import FilterBar from '@/components/utils/FilterBar.vue'
import DataTable from '@/components/utils/DataTable.vue'
import { computed, h, onMounted, ref } from 'vue'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { usePaymentStore } from '@/stores/payments.ts'
import type { Payment } from '@/models/payment.ts'
import type { Payout } from '@/models/payout.ts'
import DashboardShell from '@/components/utils/DashboardShell.vue'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import ManualPayoutDialog from '@/components/payments/ManualPayoutDialog.vue'
import PaymentDetailsDialog from '@/components/payments/PaymentDetailsDialog.vue'

const columns = [
  { key: "date", label: "Date" },
  { key: "user", label: "Utilisateur" },
  { key: "amount", label: "Montant" },
  {
    key: "status",
    label: "Statut",
    component : ({value})=>h(StatusBadge,{status:value})
  },
  { key: "commission", label: "Commission" },
  {
    key: "actions",
    label: "Actions",
    component: ({value})=>h(PaymentDetailsDialog,{payment:value})
  },
]

const paymentStore = usePaymentStore();

const errorMessage = ref('');
const showErrorMessage = ref(false);
const payments = ref<Payment[]>();
const payouts = ref<Payout[]>();


const getPayments = async () => {
showErrorMessage.value = false;
payments.value = await paymentStore.getPayments();
if (paymentStore.errorMessage){
  errorMessage.value = paymentStore.errorMessage;
  showErrorMessage.value = true;
}
}

const getPayouts = async () => {
showErrorMessage.value = false;
payouts.value = await paymentStore.getPayouts();
if (paymentStore.errorMessage){
  errorMessage.value = paymentStore.errorMessage;
  showErrorMessage.value = true;
}
}

const searchPayments = async (value: string) => {
showErrorMessage.value = false;
payments.value = await paymentStore.searchPayments(value);
if (paymentStore.errorMessage){
  errorMessage.value = paymentStore.errorMessage;
  showErrorMessage.value = true;
}
}

const searchPayouts = async (value: string) => {
showErrorMessage.value = false;
payouts.value = await paymentStore.searchPayouts(value);
if (paymentStore.errorMessage){
  errorMessage.value = paymentStore.errorMessage;
  showErrorMessage.value = true;
}
}

const formatDate=(dateString: string)=>{
const date = new Date(dateString);
const day = String(date.getDate()).padStart(2, '0');
const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

return `${day}/${month}/${year}`;
}

const convertPaymentType = (type: "paid"|"pending"|"failed") => {
switch (type) {
  case "paid":
    return "Terminer";
  case "pending":
    return "En cours";
    case "failed":
      return "Echoué";
}
}

const paymentsData = computed(() => {
const data = [];
if (payments.value){
  payments.value.forEach((payment)=>{
    data.push({
      actions:payment,
      date: formatDate(payment.created_at.toString()),
      user: `${payment.user.first_name} ${payment.user.last_name}`,
      amount: payment.amount+'€',
      status: convertPaymentType(payment.status),
      commission: "_",
    })
  })
  return data
}
return data
})

const payoutsData = computed(()=>{
const data = [];
if (payouts.value){
  payouts.value.forEach((payout)=>{
    data.push({
      date: formatDate(payout.created_at.toString()),
      user: payout.user?`${payout.user.first_name} ${payout.user.last_name}`:'_',
      amount: payout.amount,
      status: "Terminer",
      commission: "_",
    })
  })
  return data
}
return data
})


onMounted( async () => {
await getPayments();
await getPayouts()
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Paiements & Revenus">
      <div class="flex gap-2">
        <manual-payout-dialog/>
      </div>
    </PageHeader>

    <Tabs default-value="payments" class="space-y-4">
      <TabsList class="bg-gray-900 border-gray-800">
        <TabsTrigger
          value="payments"
          class="data-[state=active]:bg-[#FF7300] data-[state=active]:text-white text-gray-300"
        >
          Paiements
        </TabsTrigger>
        <TabsTrigger
          value="payouts"
          class="data-[state=active]:bg-[#FF7300] data-[state=active]:text-white text-gray-300"
        >
          Versements
        </TabsTrigger>
      </TabsList>

      <TabsContent value="payments" class="space-y-4">
        <FilterBar searchPlaceholder="Rechercher des clients..." :show-filter-button="true" :show-dates="false" @reset="() => getPayments()" @search="value => searchPayments(value) " />
        <DataTable :columns="columns" :data="paymentsData" />
      </TabsContent>

      <TabsContent value="payouts" class="space-y-4">
        <FilterBar searchPlaceholder="Rechercher des chauffeurs..." :show-filter-button="true" :show-dates="false"  @search="value => searchPayouts(value)" @reset="() => getPayouts()" />
        <DataTable :columns="columns" :data="payoutsData" />
      </TabsContent>
    </Tabs>
  </dashboard-shell>
</template>

<style scoped>

</style>
