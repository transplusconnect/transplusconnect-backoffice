<script setup lang="ts">
import { computed, ref } from 'vue'
import { Badge } from '@/components/ui/badge'
import {Check, AlertTriangle, FileText, ZoomIn, Download} from 'lucide-vue-next'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from '@/components/ui/dialog'
import DefaultSpinner from '@/components/utils/DefaultSpinner.vue'
import { Button } from '@/components/ui/button'

const props = defineProps<{
    documentUrl?:string|null,
    label: string,
  }>()

  const loading = ref(false);
  const showError = ref(false)

  const isPDF = computed(() =>{
    if (props.documentUrl){
      return props.documentUrl.toLowerCase().includes(".pdf")
    }else {
      return false
    }
  })

</script>

<template>
  <div class="border border-gray-700 rounded-lg p-4">
    <div class="flex items-center justify-between mb-3">
      <h4 class="font-medium text-white text-sm">{{label}}</h4>
      <div class="flex items-center gap-2">
        <Badge v-if="documentUrl" variant="default" class="bg-green-600 text-white text-xs">
          <Check class="h-3 w-3 mr-1" />
          Téléchargé
        </Badge>
        <Badge v-else variant="destructive" class="bg-red-600 text-white text-xs">
          <AlertTriangle class="h-3 w-3 mr-1" />
          Manquant
        </Badge>
      </div>
    </div>

    <div v-if="documentUrl" class="space-y-3">
      <div class="relative">
        <Dialog>
          <DialogTrigger as-child>
            <div class="cursor-pointer group relative overflow-hidden rounded-lg bg-gray-800 aspect-[4/5] flex items-center justify-center hover:bg-gray-700 transition-colors">
              <default-spinner v-if="loading"/>

              <div v-else-if="showError" class="text-center">
                <FileText class="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <span class="text-xs text-gray-500">Erreur de chargement</span>
              </div>

             <div v-else-if="documentUrl">
               <div v-if="isPDF">
                 <FileText class="h-8 w-8 text-gray-400 mx-auto mb-2" />
                <!--<PdfThumbnail :src="documentUrl"/>-->
               </div>
               <div v-else>
                 <img :src="documentUrl" class="object-cover" alt="document-preview"/>
               </div>
               <div class="absolute inset-0 bg-black opacity-0 group-hover:opacity-70 transition-all duration-200 flex items-center justify-center">
                  <ZoomIn class="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
               </div>
             </div>

            <div v-else class="text-center">
              <FileText class="h-8 w-8 text-gray-400 mx-auto mb-2" />
              <span class="text-xs text-gray-500">Aperçu indisponible</span>
            </div>
          </div>
          </DialogTrigger>

          <DialogContent class="w-full p-0 bg-gray-900 border-gray-700">
            <DialogHeader>
              <DialogTitle>{{label}}</DialogTitle>
              <DialogDescription>
                Contenue du document
              </DialogDescription>
            </DialogHeader>
            <div class="fixed inset-0 w-auto bg-black/50 flex items-center justify-center z-50">
              <div class="bg-white rounded-lg w-5xl max-h-[90vh] overflow-auto">
                <iframe
                  v-if="isPDF"
                  :src="documentUrl"
                  type="application/pdf"
                  class=" w-full h-[80vh]"
                  allow="fullscreen"
                  referrerpolicy="no-referrer"
                />
                <img v-else alt="document-full-view" :src="documentUrl" class="max-w-full max-h-[80vh]" />
              </div>
            </div>
          </DialogContent>
        </Dialog>
    </div>
      <Button
        size="sm"
        variant="outline"
        class="flex-1 border-gray-700 text-white hover:bg-gray-800 bg-transparent text-xs">
        <a :href="documentUrl" target="_blank" rel="noopener">
          <Download class="h-3 w-3 mr-1" />
          Télécharger
        </a>
      </Button>
  </div>

  <div v-else class="text-center py-8">
    <FileText class="h-12 w-12 text-gray-500 mx-auto mb-2" />
    <p class="text-gray-500 text-sm">Aucun document téléchargé</p>
  </div>
  </div>
</template>

<style scoped>

</style>
