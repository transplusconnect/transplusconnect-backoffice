<script setup lang="ts">
import {FormControl, FormField, FormItem, FormLabel, FormMessage} from "@/components/ui/form";
import {Input} from "@/components/ui/input";
import { type Component, type HTMLAttributes, onMounted, ref } from 'vue'
import { cn } from '@/lib/utils.ts'


const props = defineProps<{
  'name': string;
  'label': string;//Input label
  'type'?: string; //Input type
  'placeholder': string; //Input placeholder
  'icon'?: {
    'name':Component // Lucide icon
    'class'?:HTMLAttributes['class']
  };
  'password'?:{
    'hiddenPasswordIcon':{ //Icon to shown, when the user's input is hidden
      'name':Component // Lucide icon
      'class'?:HTMLAttributes['class']
    }
  };
}>();

const showPassword = ref<boolean>()


const initPassword = ()=>{
  if(props.password){
    showPassword.value = false
  }
}

onMounted(initPassword)
</script>

<template>
  <FormField v-slot="{ componentField }" :name="name" >
    <FormItem class="w-full">
      <FormLabel class="text-gray-300">
        <div > {{label}}</div>
      </FormLabel>
      <FormControl>
        <div class="relative">
          <Input v-if="!password" :type="type??'text'" :placeholder="placeholder" v-bind="componentField" class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400" :class="icon?'pr-10':''" />
          <Input v-if="password" :type="showPassword?'text':'password'" :placeholder="placeholder" v-bind="componentField" class="bg-gray-800 border-gray-700 text-white placeholder:text-gray-400" :class="icon?'pr-10':''"  />
          <button v-if="password && icon" type="button" @click="showPassword=!showPassword" class="absolute end-0 inset-y-0 flex items-center justify-center px-2">
            <component v-if="showPassword " :is="password.hiddenPasswordIcon.name" :class="cn(password.hiddenPasswordIcon.class)" />
            <component v-if="!showPassword" :is="icon.name" :class="cn(icon.class)"/>
          </button>
          <span v-if="!password && icon" class="absolute end-0 inset-y-0 flex items-center justify-center px-2">
            <component :is="icon.name" :class="cn(icon.class)"/>
          </span>
        </div>
      </FormControl>
      <FormMessage />
    </FormItem>
  </FormField>
</template>

<style scoped>

</style>
