<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Search, Filter } from "lucide-vue-next"
import { ref } from 'vue'
import { Button } from '@/components/ui/button'

  const props = defineProps<{
    searchPlaceholder?: string;
    filters?:{
      label:string;
      options:{
        value: string;
        label: string;
      }[];
      defaultValue:string;
    }[]
    showFilterButton?:boolean;
  }>()

  const searchTerm = ref<string>();

const emit = defineEmits(['search', 'filter-change'])

const handleSearch = (value:string) => {
  emit('search', value)
}

const handleFilterChange = (filterId:string, value:string) => {
  emit('filter-change', filterId, value)
}
</script>

<template>
  <div class="flex gap-4 mb-6">
    <div v-if="filters">
      <Select
        v-for="(filter,index) in filters"
        :key="index"
        :default-value="filter.defaultValue"
        @change="handleFilterChange(filter.label.toLowerCase(), $event.target.value)"
      >
        <SelectTrigger class="w-40 bg-gray-900 border-gray-700 text-white">
          <SelectValue :placeholder="filter.label"  class="text-white"/>
        </SelectTrigger>
        <SelectContent class="bg-gray-900 border-gray-700">
          <SelectItem
            v-for="option in filter.options"
            :key="option.value"
            :value="option.value"
            class="text-white hover:bg-gray-800 focus:bg-gray-800"
          >
            {{option.label}}
          </SelectItem>
        </SelectContent>
      </Select>
    </div>


    <div class="relative flex-1">
      <Search class="absolute left-3 top-3 h-4 w-4 text-gray-400" />
      <Input
        :placeholder="searchPlaceholder??'Search...'"
        class="pl-10 bg-gray-900 border-gray-700 text-white placeholder:text-gray-400"
        v-model="searchTerm"
        @change="onSearch && searchTerm ? onSearch(searchTerm):''"
      />
    </div>

    <Button v-if="showFilterButton" variant="outline" class="border-gray-700 text-white hover:bg-gray-800 bg-transparent">
      <Filter class="h-4 w-4 mr-2" />
      Filter
    </Button>

  </div>
</template>

<style scoped>

</style>
