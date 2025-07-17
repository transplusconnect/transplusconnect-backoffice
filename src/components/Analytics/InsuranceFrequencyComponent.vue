<script setup lang="ts">
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  ArcElement,
} from 'chart.js'
import { Pie } from 'vue-chartjs'
import { computed, defineProps } from 'vue'
import type {ChartOptions} from 'chart.js'
import type { PercentageStats } from '@/models/statistics.ts'

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const props = defineProps<{
  title?: string
  data: PercentageStats
}>()


const chartData = computed(() => ({
  labels: [
    'Assurance Prémium',
    'Assurance de Base'
  ],
  datasets: [
    {
      data: [
        props.data.insurance_percentage,
        props.data.non_insurance_percentage
      ],
      backgroundColor: ["#FF7300","#FFA500"],
      borderWidth: 1,
    },
  ],
}))

// Options du graphique
const chartOptions: ChartOptions<'pie'> = {
  responsive: true,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: '#fff',
        padding: 20,
        boxWidth: 12,
      },
    },
    title: {
      display: false,
    },
  },
}
</script>

<template>
  <div class="rounded-lg border border-gray-700 bg-card  p-4 w-full">
    <h1 class="text-2xl font-bold tracking-tight">User Statistics</h1>
    <p class="text-sm text-gray-400 mb-4">Breakdown by user activity</p>

    <div  class="mb-4 h-[320px]" >
      <Pie :data="chartData" :options="chartOptions" />
    </div>
  </div>
</template>

<style scoped>
canvas {
  max-height: 250px;
}
</style>
