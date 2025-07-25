<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import { onMounted, ref } from 'vue'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import type { FrequencyStats, PercentageStats, Statistics } from '@/models/statistics.ts'
import { useStatsStore } from '@/stores/statistics.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import KPICard from '@/components/utils/KPICard.vue'
import { Clock, DollarSign, Package, TrendingUp, Truck, Users } from 'lucide-vue-next'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import OrderFrequencyComponent from '@/components/Analytics/OrderFrequencyComponent.vue'
import InsuranceFrequencyComponent from '@/components/Analytics/InsuranceFrequencyComponent.vue'

const statsStore = useStatsStore();

const frequency = ref<'monthly'|'weekly'|'today'>('monthly');
const stats = ref<Statistics>();
const orderFrequency = ref<FrequencyStats[]>();
const insuranceFrequency = ref<PercentageStats>();
const showErrorMessage = ref<boolean>(false);
const errorMessage = ref<string>('');


const getPlatformStats =async () => {
  showErrorMessage.value = false;
  errorMessage.value = '';
  stats.value = await statsStore.getStats();
  if (statsStore.errorMessage ){
    errorMessage.value = statsStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const getOrderFrequency =async () => {
  showErrorMessage.value = false;
  errorMessage.value = '';
  orderFrequency.value = await statsStore.getOrderFrequency(frequency.value);
  if (statsStore.errorMessage ){
    errorMessage.value = statsStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const getInsuranceFrequency =async () => {
  showErrorMessage.value = false;
  errorMessage.value = '';
  insuranceFrequency.value = await statsStore.getInsuranceUsagePercentage(frequency.value);
  if (statsStore.errorMessage ){
    errorMessage.value = statsStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const handleFilterChange = async ()=>{
  await getPlatformStats();
  await getOrderFrequency();
  await getInsuranceFrequency();
}

onMounted(async () => {
  await getPlatformStats();
  await getOrderFrequency();
  await getInsuranceFrequency();
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <DashboardShell>

      <PageHeader title="Vue d'ensemble des statistiques">
        <Select defaultValue="monthly" v-model="frequency" @update:model-value="handleFilterChange">
          <SelectTrigger class="w-40 bg-gray-900 border-gray-700 text-white">
            <SelectValue placeholder="Select a frequency" class="text-white" />
          </SelectTrigger>
          <SelectContent class="bg-gray-900 border-gray-700">
            <SelectItem value="today" class="text-white hover:bg-gray-800 focus:bg-gray-800">
              Aujourd'hui
            </SelectItem>
            <SelectItem value="weekly" class="text-white hover:bg-gray-800 focus:bg-gray-800">
              Cette semaine
            </SelectItem>
            <SelectItem value="monthly" class="text-white hover:bg-gray-800 focus:bg-gray-800">
              Ce mois
            </SelectItem>
          </SelectContent>
        </Select>
      </PageHeader>

      <div v-if="stats" class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <KPICard title="Total Clients" :value="stats.clients_count"  :icon="Users" />
          <KPICard title="Total Chauffeurs" :value="stats.drivers_count" :icon="Truck" />
          <KPICard title="Total Commandes" :value="stats.orders_count" :icon="Package" />
          <KPICard title="Livraisons actives" :value="stats.orders_in_delivery_count" :icon="TrendingUp" />
          <KPICard title="Temps moyen de livraison" :value="stats.average_delivery_time" :icon="Clock" />
          <KPICard title="Revenue mensuelle" :value="stats.monthly_revenue??'0€'" :icon="DollarSign"/>
          <KPICard title="Commissions Plateforme" :value="stats.platform_commission??'0€'" :icon="TrendingUp"/>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card class="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle clas="text-white">Commande par Jour</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="h-64">
              <div v-if="orderFrequency" class="w-full h-full">
                <OrderFrequencyComponent :data="orderFrequency"/>
              </div>
            </div>
          </CardContent>
        </Card>
        <!--
        TODO : Should be unlocked in future versions
        <Card class="bg-gray-900 border-gray-800">
          <CardHeader>
            <CardTitle clas="text-white">Utilisations des Assurances</CardTitle>
          </CardHeader>
          <CardContent>
            <div class="h-64">
              <div v-if="insuranceFrequency" class="w-full h-full">
                <InsuranceFrequencyComponent :data="insuranceFrequency"/>
              </div>
            </div>
          </CardContent>
        </Card>-->
      </div>
  </DashboardShell>
</template>

<style scoped>

</style>
