<script setup lang="ts">
import type { Promotion } from '@/models/promotion.ts'
import UpdatePromotionDialog from '@/components/promotions/UpdatePromotionDialog.vue'
import DeletePromotionDialog from '@/components/promotions/DeletePromotionDialog.vue'

const props = defineProps<{
  promotion:Promotion
}>()
</script>

<template>
  <div class="flex gap-2">
    <UpdatePromotionDialog :promotion="promotion"/>
    <DeletePromotionDialog :promotion="promotion"/>
  </div>
</template>

<style scoped>

</style>
