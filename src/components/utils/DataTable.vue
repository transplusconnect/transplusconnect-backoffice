<script setup lang="ts">
import type { Component, HTMLAttributes } from 'vue'
import { Card } from '@/components/ui/card'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { cn } from '@/lib/utils.ts'

  const props = defineProps<{
    columns: {
      key:string,
      label:string,
      component?:Component
    }[],
    data:any[],
    class?: HTMLAttributes['class'],
  }>()
</script>

<template>
  <Card :class="cn('border-b-gray-800, bg-gray-900', props.class)" >
    <Table>
      <TableHeader>
        <TableRow class="border-gray-800">
          <TableHead v-for="column in columns" :key="column.key" class="text-gray-300">
            {{column.label}}
          </TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow v-for="(row, index) in data" :key="index" class="border-gray-800">
          <TableCell
            v-for ="column in columns"
            :key="column.key"
            :class="column.key === columns[0].key ? 'font-medium text-white' : 'text-gray-300'"
          >
            <component v-if="column.component" :is="column.component" :value="row[column.key]" :row="row"/>
            <span v-else>{{row[column.key]}}</span>
          </TableCell>
        </TableRow>
      </TableBody>
    </Table>
  </Card>
</template>

<style scoped>

</style>
