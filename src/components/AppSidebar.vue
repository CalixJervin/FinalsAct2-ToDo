<script setup lang="ts">
import type { SidebarProps } from '@/components/ui/sidebar'

import { 
  Calendar, 
  //CalendarDays, 
  CheckCircle2, 
  //AlertCircle, 
  Plus 
} from 'lucide-vue-next'
import DatePicker from '@/components/DatePicker.vue'
import NavUser from '@/components/NavUser.vue'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,           // Added this
  SidebarGroupContent,    // Added this
  SidebarGroupLabel,      // Added this
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
  SidebarSeparator,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'

const emit = defineEmits(['add-task'])
const props = defineProps<SidebarProps>()
const data = {
  user: {
    name: "CabildoNaoe",
    email: "m@example.com",
    avatar: "/avatars/shadcn.jpg",
  },
  navMain: [
    { title: "Today", url: "/today", icon: Calendar },
    //{ title: "Upcoming", url: "/upcoming", icon: CalendarDays }, temporarily removed Suggestion ni kuya
    { title: "Done", url: "/done", icon: CheckCircle2 },
    //{ title: "Missed", url: "/missed", icon: AlertCircle }, temporarily removed Suggestion ni kuya
  ],
}



</script>

<template>
  <Sidebar v-bind="props">
    <SidebarHeader class="h-16 border-b border-sidebar-border">
      <NavUser :user="data.user" />
    </SidebarHeader>

    <div class="p-2">
      <Button variant="default" class="w-full justify-start" id="new-task" @click="emit('add-task')">
        <Plus class="mr-2 h-4 w-4" /> New Task
      </Button>
    </div>

    <SidebarContent>
      <SidebarGroup>
        <SidebarGroupLabel>Filters</SidebarGroupLabel>
        <SidebarGroupContent>
          <SidebarMenu>
            <SidebarMenuItem v-for="item in data.navMain" :key="item.title">
              <SidebarMenuButton as-child :isActive="$route.path === item.url">
                <RouterLink :to="item.url">
                  <component :is="item.icon" />
                  <span>{{ item.title }}</span>
                </RouterLink>
              </SidebarMenuButton>
            </SidebarMenuItem>
          </SidebarMenu>
        </SidebarGroupContent>
      </SidebarGroup>
      <SidebarSeparator class="mx-0" />
      <DatePicker />
    </SidebarContent>

    <SidebarFooter>
      <SidebarMenu>
        <SidebarMenuItem>
          <SidebarMenuButton>
            <Plus />
            <span>New Calendar</span>
          </SidebarMenuButton>
        </SidebarMenuItem>
      </SidebarMenu>
    </SidebarFooter>
    <SidebarRail />
  </Sidebar>
</template>
