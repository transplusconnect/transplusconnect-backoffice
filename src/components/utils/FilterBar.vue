<script setup lang="ts">
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Search, Filter } from "lucide-vue-next"
import { ref, watch } from 'vue'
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
    showDates:boolean;
  }>()

  const searchTerm = ref<string>();
  const startDate = ref<string>();
  const endDate = ref<string>();
  const currentFilter = ref<string>();

const emit = defineEmits<{
  (event: "search",value:string):string;
  (event:'submit'): void;
  (event:"reset"): void;
  (event:"filter-change",value:string):string;
  (event:"date-change",content:{start_date:string|null,end_date:string|null}):{start_date:string|null,end_date:string|null};
}>()

const onSubmit = ()=>{
  if(!searchTerm.value && !startDate.value && !endDate.value && !currentFilter.value) {
    emit("reset")
  }else{
    emit('submit')
  }
}
const handleSearchTermChange = (value:string) => {
  emit('search', value)
  emit('submit');
}

const resetSearch = () => {
  emit('reset')
}

const handleFilterChange = () => {
  if (currentFilter.value) {
    emit('filter-change', currentFilter.value)
  }
}

const handleDateChange = () => {
  emit('date-change',{start_date:startDate.value??null,end_date:endDate.value??null});
}

watch(()=>searchTerm.value,(newValue) => {
  if(newValue!.trim() ==='') onSubmit();
})

</script>

<template>
  <div class="flex gap-4" :class="showDates ? 'mb-4':'mb-6'">
    <div v-if="filters">
      <Select
        v-for="(filter,index) in filters"
        :key="index"
        :default-value="filter.defaultValue"
        v-model="currentFilter"
        @update:model-value="handleFilterChange()"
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
        @change="searchTerm && searchTerm!==''?handleSearchTermChange(searchTerm):resetSearch()"
      />
    </div>

    <Button v-if="showFilterButton" @click="onSubmit" variant="outline" class="border-gray-700 text-white hover:bg-gray-800 bg-transparent">
      <Filter class="h-4 w-4 mr-2" />
      Filter
    </Button>
  </div>
  <div v-if="showDates" class="grid grid-cols-2 gap-6 items-center mb-6">
    <div class="flex gap-4 col-span-1">
      <div>
        <p class="text-white ml-2">Début</p>
        <Input
          type="date"
          class="bg-gray-900 border-gray-700 text-white"
          v-model="startDate"
          @change="handleDateChange"
        />
      </div>
      <div>
        <p class="text-white ml-2">Fin</p>
        <Input
          type="date"
          class="bg-gray-900 border-gray-700 text-white"
          v-model="endDate"
          @change="handleDateChange"
        />
      </div>
    </div>
  </div>

</template>

<style scoped>

</style>
