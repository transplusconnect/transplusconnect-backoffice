<script setup lang="ts">
import { onMounted, ref } from 'vue'
import * as pdfjsLib from 'pdfjs-dist'
import 'pdfjs-dist/build/pdf.worker.mjs'
  const props = defineProps<{
    src:string;
  }>()
  const emit = defineEmits<{
    (event: 'click'): void
  }>()
  const canvas = ref<HTMLCanvasElement | null>(null)

  onMounted(async () => {
    const loadingTask = pdfjsLib.getDocument(props.src)
    const pdf = await loadingTask.promise
    const page = await pdf.getPage(1)

    const viewport = page.getViewport({ scale: 0.5 })
    const context = canvas.value!.getContext('2d')!
    canvas.value!.height = viewport.height
    canvas.value!.width = viewport.width

    const renderContext = {
      canvasContext: context,
      viewport
    }

    await page.render(renderContext).promise
  })
  /*
  * TODO:Fix cors issue on thumbnail display
  */
</script>

<template>
  <canvas ref="canvas" class="w-24 h-32 object-cover cursor-pointer" @click="emit('click')"/>
</template>

<style scoped>

</style>
