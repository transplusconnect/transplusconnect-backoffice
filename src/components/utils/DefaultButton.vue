<script setup lang="ts">
import {Button} from "@/components/ui/button";
import DefaultSpinner from "@/components/utils/DefaultSpinner.vue";
import type { Component, HTMLAttributes } from 'vue'
import { cn } from '@/lib/utils.ts'

const props = defineProps<{
  state:'double'|'unique',
  type:'submit'|'button',
  text :string,
  loading?:boolean,
  value? : string,
  icon?:{
    'name':Component // Lucide icon
    'class'?:HTMLAttributes['class']
  },
}>()
const emit = defineEmits<{
  (event:'clicked'):void;
}>();

</script>

<template>
  <Button :disabled="loading" :type="type" @click="emit('clicked')" :value="value?value:null" :class="state=='double'?'bg-neutral-800 border-[1px] border-main hover:bg-main hover:text-white custom-shadow':'bg-main text-white custom-shadow hover:bg-main'" class="font-heading font-bold text-heading8 rounded-3xl p-5">
    <default-spinner :loading="loading"/>
    <div v-if="!loading" class="flex justify-between">
      <component v-if="icon" :is="icon.name" :class="cn('mx-1',icon.class)"/>
      <div class="mx-2">{{text}}</div>
    </div>
  </Button>
</template>

<style scoped>

.custom-shadow:hover {
  box-shadow: 0 4px 20px #FF730040;
}

</style>
