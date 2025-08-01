<script setup lang="ts">
import {
  BarChart3,
  Bell,
  CreditCard,
  Package,
  Shield, Star, Tag,
  UserCheck,
  Users,
  Menu
} from 'lucide-vue-next'
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem, useSidebar
} from '@/components/ui/sidebar'
import { useRoute, useRouter } from 'vue-router'
import { onMounted, ref, watch } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import {useUserStore} from "@/stores/user.ts";
import UserMenu from '@/components/utils/UserMenu.vue'
import type { User } from '@/models/user.ts'


const router = useRouter()
const route = useRoute()
const currentPage = ref<string>()
const sidebar = useSidebar()
const userStore = useUserStore();


// Menu items.
const items = [
  {
    title: 'Statistiques',
    url: '/',
    icon: BarChart3,
  },
  {
    title: 'Gestion des utilisateurs',
    url: '/users',
    icon: Users,
  },
  {
    title: 'Validation des tranporteurs',
    url: '/driver-validation',
    icon: UserCheck,
  },
  {
    title: 'Commandes & livraisons',
    url: '/orders',
    icon: Package,
  },
  /*{
    title: 'Geolocation & Logistics',
    url: '#',
    icon: MapPin,
  },*/
  {
    title: 'Paiements & Revenues ',
    url: '/payments',
    icon: CreditCard,
  },
  {
    title: 'Commentaires & Evaluations',
    url: '/reviews',
    icon: Star,
  },
  {
    title: 'Notifications Push',
    url: '/notifications',
    icon: Bell,
  },
  /*{
    title: 'Settings & Config',
    url: '#',
    icon: Settings,
  },*/
  {
    title:"Contrôle d'accès",
    url: '/access',
    icon: Shield,
  },
  /*{
    title: 'Support & Tickets',
    url: '#',
    icon: HelpCircle,
  },*/
  {
    title: 'Codes Promo',
    url: '/promotions',
    icon: Tag,
  },
]

const user = ref<User>();

const redirectTo = (url: string, title: string) => {
  currentPage.value = title;
  router.push(url)
}

const getCurrentUserInitials = () => {
  if (userStore.user){
    const userName = userStore.user.username;

    return (userName.slice(0,2).toUpperCase());
  }else{
    return 'NN'
  }
}
onMounted(()=>{
  const path = route.path;
  const pathName = path.split('/')[1];
  const current = items.find(item=>(item.url == '/'+pathName));
  if (current) {
    currentPage.value = current?.title
  }else{
    toast.error('Une erreur est survenue',{
      richColors : true,
    })
  }

  if(userStore.user){
    user.value = userStore.user
  }
})

watch(()=>userStore.user, (newUser) => {
  if (newUser) {
    console.log(newUser);
    user.value = newUser
  }
})
</script>

<template>
  <Sidebar class="flex h-full flex-col border-r border-gray-800">
    <SidebarHeader>
      <div class="flex items-center gap-3 px-2 border-b border-gray-800">
        <img src="@/assets/images/logo.png" alt="TransplusConnect" class="w-10 h-10 object-cover"  />
        <div class="flex flex-col">
          <span class="text-white font-semibold text-lg">TransplusConnect</span>
          <span class="text-gray-400 text-sm">Tableau de bord</span>
        </div>
      </div>
    </SidebarHeader>
    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in items" :key="item.title">
              <SidebarMenuButton asChild class="transition-colors" :class="currentPage == item.title?'bg-main text-white hover:bg-main':''" >
                <button  type="button" @click="redirectTo(item.url, item.title)" >
                  <component :is="item.icon" class="h-5 w-5" />
                  <span>{{ item.title }}</span>
                </button>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
    </SidebarContent>
  </Sidebar>

  <div class="flex-1 flex flex-col overflow-hidden">
    <header class="bg-gray-900 border-b border-gray-800 p-4">
      <div class="flex items-center justify-between mx-4">
        <div class="flex items-center gap-4">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden text-white hover:bg-gray-800"
            @click="sidebar.setOpenMobile"
          >
          <Menu class="h-5 w-5" />
          </Button>
          <h1 class="text-xl font-semibold text-white">
            {{currentPage}}
          </h1>
        </div>
        <div class="flex items-center gap-4">
          <!--
            TODO: Add notifications component
          <Button variant="ghost" size="icon" class="text-white hover:bg-gray-800">
            <Bell class="h-5 w-5" />
          </Button>
          -->
          <user-menu :user="user" :initials="getCurrentUserInitials()" />
        </div>
      </div>
    </header>


  </div>

</template>

<style scoped></style>
