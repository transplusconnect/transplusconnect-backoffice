<script setup lang="ts">
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale
} from 'chart.js'
import { Bar } from 'vue-chartjs'
import { ref, computed } from 'vue'
import type { FrequencyStats } from '@/models/statistics.ts'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

interface Props {
  data: FrequencyStats[]
  title?: string
}

const props = defineProps<Props>()

// Préparer les données pour Chart.js
const chartData = computed(() => ({
  labels: props.data.map(item => item.x),
  datasets: [
    {
      label: 'Commandes',
      data: props.data.map(item => item.y),
      backgroundColor: '#FF7300'
    }
  ]
}))

const chartOptions = ref({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: { display: false },
    title: {
      display: !!props.title,
      text: props.title ?? ''
    }
  },
  scales: {
    y: {
      beginAtZero: true
    }
  }
})
</script>

<template>
    <div class="h-64">
      <Bar :data="chartData" :options="chartOptions" />
    </div>
</template>
