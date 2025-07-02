<script setup lang="ts">
import {
  BarChart3,
  Bell,
  CreditCard,
  HelpCircle,
  Home,
  Layers,
  MapPin,
  Package,
  Salad, Settings, Shield, Star, Tag,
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
import { onMounted, ref } from 'vue'
import { toast } from 'vue-sonner'
import { Button } from '@/components/ui/button'
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar'

const router = useRouter()
const route = useRoute()
const pathName = route.path;
const currentPage = ref<string>()
const sidebar = useSidebar()
// Menu items.
const items = [
  {
    title: 'Analytics',
    url: '/',
    icon: BarChart3,
  },
  {
    title: 'User Management',
    url: '/',
    icon: Users,
  },
  {
    title: 'Driver Validation',
    url: '#',
    icon: UserCheck,
  },
  {
    title: 'Orders & Delivery',
    url: '#',
    icon: Package,
  },
  {
    title: 'Geolocation & Logistics',
    url: '#',
    icon: MapPin,
  },
  {
    title: 'Payments & Earnings',
    url: '#',
    icon: CreditCard,
  },
  {
    title: 'Feedback & Ratings',
    url: '#',
    icon: Star,
  },
  {
    title: 'Push Notifications',
    url: '#',
    icon: Bell,
  },
  {
    title: 'Settings & Config',
    url: '#',
    icon: Settings,
  },
  {
    title: 'Access Control',
    url: '#',
    icon: Shield,
  },
  {
    title: 'Support & Tickets',
    url: '#',
    icon: HelpCircle,
  },
  {
    title: 'Promo Codes',
    url: '#',
    icon: Tag,
  },
]

const redirectTo = (url: string, title: string) => {
  currentPage.value = title;
  router.push(url)
}
onMounted(()=>{
  const current = items.find(item=>(item.url == pathName));

  if (current) {
    currentPage.value = current?.title
  }else{
    toast.error('An error occurred',{
      richColors : true,
    })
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
          <span class="text-gray-400 text-sm">Admin Dashboard</span>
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
          <Button variant="ghost" size="icon" className="text-white hover:bg-gray-800">
            <Bell className="h-5 w-5" />
          </Button>
          <Avatar>
            <AvatarImage src="RR.pg"></AvatarImage>
            <AvatarFallback className="bg-gray-700 text-white">AD</AvatarFallback>
          </Avatar>
        </div>
      </div>
    </header>


  </div>

</template>

<style scoped></style>
