<script setup lang="ts">

import DashboardShell from '@/components/utils/DashboardShell.vue'
import PageHeader from '@/components/utils/PageHeader.vue'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import DataTable from '@/components/utils/DataTable.vue'
import CreateAdminDialog from '@/components/access_control/CreateAdminDialog.vue'
import { computed, h, onMounted, ref, watch } from 'vue'
import StatusBadge from '@/components/utils/StatusBadge.vue'
import ActionButtons from '@/components/access_control/ActionButtons.vue'
import { useUserStore } from '@/stores/user.ts'
import type { User } from '@/models/user.ts'
import ErrorMessageToast from '@/components/utils/ErrorMessageToast.vue'

const adminColumns = [
  { key: "name", label: "Nom" },
  { key: "email", label: "Email" },
  {
    key: "role",
    label: "Rôle",
    component:({value}) => h(StatusBadge,{status:value,variant:value === "super-admin" ? "default" : "secondary"})
  },
  {
    key: "status",
    label: "Statut",
    component:({value})=>h(StatusBadge,{status:value})
  },
  {
    key: "actions",
    label: "Actions",
    component:ActionButtons
  },
]

const userStore = useUserStore();

const errorMessage = ref("");
const showErrorMessage = ref(false);
const users = ref<User[]>();

const getUsers = async () => {
  showErrorMessage.value = false;
  await userStore.getUsers();
}

const convertUserRole = (type: "super-admin"|"manager"|"admin") => {
  switch (type) {
    case "super-admin":
      return "Super Admin";
    case "manager":
      return "Manager";
    case "admin":
      return "Admin";
  }
}

const convertUserStatus = (type: "active"|"inactive") => {
  switch (type) {
    case "active":
      return "Actif";
    case "inactive":
      return "Inactif";
  }
}

const usersData = computed(()=>{
  if (users.value){
    let data = [];
    users.value.forEach((user) => {
      data.push({
        name: user.username,
        email: user.email,
        role: convertUserRole(user.access_level),
        status: convertUserStatus(user.status),
      })
    });
    return data;
  }
  return []
})

onMounted(async () => {
  await getUsers();
})

watch(()=>userStore.errorMessage, (newMessage)=>{
  if (newMessage) {
    errorMessage.value = newMessage;
    showErrorMessage.value = true;
  }
})

watch(()=>userStore.users,(newUsers)=>{
  if (newUsers) users.value = newUsers
})

</script>

<template>
  <error-message-toast :show-toast="showErrorMessage" :message="errorMessage"/>
  <dashboard-shell>
    <PageHeader title="Contrôle d'Accès">
      <create-admin-dialog/>
    </PageHeader>

    <Card class="bg-gray-900 border-gray-800">
      <CardHeader>
        <CardTitle class="text-white">Utilisateurs Admin</CardTitle>
      </CardHeader>
      <CardContent>
        <DataTable :columns="adminColumns" :data="usersData" />
      </CardContent>
    </Card>

  </dashboard-shell>
</template>

<style scoped>

</style>
