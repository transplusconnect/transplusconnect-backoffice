<script setup lang="ts">

import { cn } from '@/lib/utils.ts'
import { onMounted, ref, watch } from 'vue'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { X,User, ChevronsUpDown, Check , Search} from 'lucide-vue-next'
import { ScrollArea } from '@/components/ui/scroll-area'
import type { Driver } from '@/models/driver.ts'
import { useDriverStore } from '@/stores/drivers.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'

const props = defineProps<{
  selectedUser?: Driver
  disabled: boolean
}>()
const emit = defineEmits<{
  (event:'driver-selected',value:Driver):Driver;
  (event:'clear'):void;
}>()
const driverStore = useDriverStore();

const isOpen = ref(false);
const searchQuery = ref('');
const isSearchActive = ref(false);
const inputRef = ref<HTMLInputElement|null>(null);
const dropdownRef = ref<HTMLDivElement|null>(null);
const drivers = ref<Driver[]>();
const showErrorMessage = ref(false);
const errorMessage = ref('');


const searchDrivers= async () => {
  showErrorMessage.value = false;
 drivers.value = await driverStore.search(searchQuery.value);
 console.log(drivers.value)
 if (driverStore.errorMessage){
   errorMessage.value = driverStore.errorMessage;
   showErrorMessage.value = true;
 }
}

const getDrivers = async () => {
  showErrorMessage.value = false;
  drivers.value = await driverStore.getDrivers();
  if (driverStore.errorMessage) {
    errorMessage.value = driverStore.errorMessage;
    showErrorMessage.value = true;
  }
}

const getInitials = (firstName?: string, lastName?: string) => {
  if (firstName && lastName){
    return `${firstName[0].toUpperCase()}${lastName[0].toUpperCase()}`;
  }else{
    return "NN"
  }
}

const handleClickOutside = (event: MouseEvent) => {
  if (
    dropdownRef.value &&
    !dropdownRef.value.contains(event.target as Node) &&
    inputRef.value &&
    !inputRef.value.contains(event.target as Node)
  ) {
    isOpen.value = false;
    isSearchActive.value = false;
    searchQuery.value = '';
  }
}

const handleFieldClick = () => {
  if (props.disabled) return
  isOpen.value = true;
  isSearchActive.value = true;
}

const handleUserSelect = (driver: Driver) => {
  emit('driver-selected', driver)
  isOpen.value = false;
  isSearchActive.value = false;
  searchQuery.value = '';
}

const handleClearSelection = (event: MouseEvent) => {
  event.stopPropagation()
  emit('clear')
  searchQuery.value = '';
}

const handleInputChange = () => {
  searchDrivers();
  if (!isOpen.value) {
    isOpen.value = true
  }
}

onMounted(()=>{
  if (isSearchActive.value && inputRef.value) {
    inputRef.value.focus()
  }
  document.addEventListener('mousedown', handleClickOutside)
})

watch(isSearchActive, (newValue) => {
  if (newValue && inputRef.value) {
    inputRef.value.focus()
  }
})

watch(()=>searchQuery.value, (newValue) => {
  if (newValue.trim() ==='') {
    isOpen.value = false;
    isSearchActive.value = false;
  }else {
    searchDrivers();
  }
})

onMounted(getDrivers)

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage" />
  <div class="relative">
    <div
      :class="cn(
      'relative flex items-center min-h-[40px] w-full rounded-md border border-gray-700 bg-gray-800 px-3 py-2 text-sm transition-colors cursor-pointer',
      'hover:bg-gray-700 focus-within:ring-2 focus-within:ring-[#FF7300] focus-within:ring-offset-2 focus-within:ring-offset-gray-900',
      disabled? 'opacity-50 cursor-not-allowed':'',
      isOpen ? 'ring-2 ring-[#FF7300] ring-offset-2 ring-offset-gray-900':'',
      )"
      @click="handleFieldClick"
    >
        <div v-if="selectedUser &&!isSearchActive" class="flex items-center gap-3 flex-1 min-w-0">
          <div class="flex-shrink-0 w-8 h-8 bg-[#FF7300] rounded-full flex items-center justify-center text-white text-sm font-medium">
            {{getInitials(selectedUser.user?.first_name, selectedUser.user?.last_name)}}
          </div>
          <div class="flex-1 min-w-0">
            <p class="text-white font-medium truncate">{{selectedUser.user?.first_name}} {{selectedUser.user?.last_name}}</p>
            <p class="text-gray-400 text-xs truncate">{{selectedUser.user?.email}}</p>
          </div>
          <Badge
            variant="outline"
            class="text-xs flex-shrink-0 border-blue-500 text-blue-400"
          >
            Transporteur
          </Badge>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            class="h-6 w-6 p-0 text-gray-400 hover:text-white flex-shrink-0"
            @click="handleClearSelection"
          >
            <X class="h-4 w-4" />
          </Button>
        </div>
        <div v-else-if="isSearchActive" class="flex items-center gap-2 flex-1">
          <Search class="h-4 w-4 text-gray-400 flex-shrink-0" />
          <input
            ref=inputRef
            type="text"
            v-model="searchQuery"
            placeholder="Tapez pour rechercher un utilisateur..."
            class="flex-1 bg-transparent text-white placeholder:text-gray-400 outline-none"
            :disabled="disabled"
          />
        </div>

      <div v-else class="flex items-center gap-2 flex-1 text-gray-400">
        <User class="h-4 w-4 flex-shrink-0" />
        <span>Cliquez pour rechercher un utilisateur...</span>
      </div>

      <ChevronsUpDown class="h-4 w-4 text-gray-400 flex-shrink-0" />
    </div>

  <div
    v-if="isOpen"
    ref=dropdownRef
    class="absolute z-50 w-full mt-1 bg-gray-900 border border-gray-700 rounded-md shadow-lg max-h-[300px] overflow-hidden"
  >

    <ScrollArea class="max-h-[300px]">
      <div v-if="drivers && drivers.length>0" class="p-1">
        <div
          v-for="driver in drivers"
          :key="driver.id"
          class="flex items-center gap-3 p-3 rounded-md hover:bg-gray-800 cursor-pointer transition-colors"
          @click="handleUserSelect(driver)"
        >
        <div class="flex-shrink-0 w-10 h-10 bg-[#FF7300] rounded-full flex items-center justify-center text-white font-medium">
          {{getInitials(driver.user?.first_name, driver.user?.last_name)}}
        </div>

        <div class="flex-1 min-w-0">
          <div class="flex items-center gap-2 mb-1">
            <p class="text-white font-medium truncate">{{driver.user?.first_name}} {{driver.user?.last_name}}</p>
            <Badge
              variant="outline"
              class="text-xs flex-shrink-0 border-blue-500 text-blue-400"
            >
            Transporteur
            </Badge>
          </div>
          <p class="text-gray-400 text-sm truncate">{{driver.user?.email}}</p>
        </div>

        <div class="text-right flex-shrink-0">
          <p class="text-white font-medium text-sm">{{driver.balance?driver.balance:'0€'}}</p>
          <p class="text-gray-400 text-xs">Solde</p>
        </div>

       <Check v-if="selectedUser?.id ===driver.id" class="h-4 w-4 text-[#FF7300] flex-shrink-0" />
      </div>
  </div>
  <div v-else class="p-6 text-center">
    <User class="h-12 w-12 text-gray-500 mx-auto mb-2" />
    <p class="text-gray-400 text-sm">
      {{ searchQuery ? "Aucun utilisateur trouvé" : "Commencez à taper pour rechercher" }}
    </p>
    <p v-if="searchQuery" class="text-gray-500 text-xs mt-1">Essayez un autre </p>
  </div>

  </ScrollArea>
  </div>
  </div>
</template>

<style scoped>

</style>
