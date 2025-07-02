<script setup lang="ts">
import { ref, watch } from 'vue'
import { toast } from 'vue-sonner'

const props = defineProps<{
  showToast: boolean
  title?: string
  message: string
  dismiss?: boolean
}>()

const toastId = ref<string | number | null>()

const showToast = () => {
  toastId.value = toast.error(props.title ? props.title : 'An error occurred', {
    description: props.message,
    richColors:true,
  })
}

const dismissToast = () => {
  if (toastId.value) {
    toast.dismiss(toastId.value)
  }
}

watch(
  () => props.showToast,
  (newToast) => {
    if (newToast) {
      showToast()
    }
  },
)

watch(
  () => props.dismiss,
  (newDismiss) => {
    if (newDismiss) {
      dismissToast()
    }
  },
)
</script>

<template>

</template>

<style scoped></style>
