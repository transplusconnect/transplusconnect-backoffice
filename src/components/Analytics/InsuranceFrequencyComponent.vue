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

ChartJS.register(Title, Tooltip, Legend, ArcElement)

const props = defineProps<{
  title?: string
  data: { label: string; value: number; color: string }[]
}>()


const chartData = computed(() => ({
  labels: props.data.map((d) => d.label),
  datasets: [
    {
      data: props.data.map((d) => d.value),
      backgroundColor: props.data.map((d) => d.color),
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
