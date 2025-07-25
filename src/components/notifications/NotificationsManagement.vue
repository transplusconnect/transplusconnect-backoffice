<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { computed, h, onMounted, ref, watch } from 'vue'
import { useNotificationStore } from '@/stores/notifications.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'
import CreateNotificationDialog from '@/components/notifications/CreateNotificationDialog.vue'
import DataTable from '@/components/utils/DataTable.vue'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import ViewNotificationMessageDialog from '@/components/notifications/ViewNotificationMessageDialog.vue'
import type {Notification} from '@/models/notification.ts'

const columns = [
  { key: "title", label: "Titre" },
  {
    key: "message",
    label: "Message",
  },
  {
    key: "type",
    label: "Type",
    component : ({value}) => h(StatusBadge,{status:value,variant:'default'}),
  },
  { key: "createdAt", label: "Créé le" },
  {
    key: "readAt",
    label: "Lu le",
  },
  {
    key: "actions",
    label: "Actions",
    component: ({value})=> h(ViewNotificationMessageDialog,{notification:value})
  },
]

const notificationStore = useNotificationStore();

const notifications = ref<Notification[]>()
const showErrorMessage = ref(false);
const errorMessage = ref('')


const getNotifications = async () => {
  showErrorMessage.value = false
  await notificationStore.fetchNotifications()
  if (notificationStore.errorMessage){
    errorMessage.value = notificationStore.errorMessage;
    showErrorMessage.value = true
  }
}

const formatDate=(dateString: string)=>{
  const date = new Date(dateString);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
  const year = String(date.getFullYear()).slice(-2); // Get last 2 digits

  return `${day}/${month}/${year}`;
}

const notificationData = computed(()=>{
  if (notifications.value){
    let data = []
    notifications.value.forEach(notification=>{
      data.push({
        title: notification.title,
        message: notification.message.length>46?notification.message.slice(0,45)+'...':notification.message,
        type: notification.type,
        createdAt:formatDate(notification.created_at.toString()),
        readAt:notification.read_at? formatDate(notification.read_at.toString()):'Non lu',
        actions:notification
      })
    })
    return data
  }
  return []
})

onMounted(async () => {
  await getNotifications()
})

watch(()=>notificationStore.notifications, (newNotifications)=>{
  if (newNotifications){
    notifications.value = newNotifications
  }
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Notifications Push" >
      <create-notification-dialog/>
    </PageHeader>

    <Card class="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle class="text-white">Historique des Notifications</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable :columns="columns" :data="notificationData" />
      </CardContent>
    </Card>

  </dashboard-shell>
</template>

<style scoped>

</style>
