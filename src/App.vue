<script lang="ts">
export const description = "A sidebar with a calendar."
export const iframeHeight = "800px"
</script>

<script setup lang="ts">

import { useRoute } from 'vue-router'
import { store } from '@/store' // Import our new data store

import AppSidebar from "@/components/AppSidebar.vue"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbList,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Separator } from "@/components/ui/separator"
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar"

//Routers Kineme
const route = useRoute()
// When the sidebar button is clicked, we check which page we are on
function handleAddTask() {
  // If we are on /today, add to Today. If on /upcoming, add to Upcoming.
  // We use the route name (e.g., "Today") to decide.
  const category = route.name as 'Today' | 'Upcoming' | 'Done' | 'Missed'
  store.addTask(category || 'Today') // Default to Today if unknown
}


</script>

<template>
  <SidebarProvider>
    <AppSidebar @add-task="handleAddTask" />
    <SidebarInset>
      <header class="bg-background sticky top-0 flex h-16 shrink-0 items-center gap-2 border-b px-4">
        <SidebarTrigger class="-ml-1" />
        <Separator
          orientation="vertical"
          class="mr-2 data-[orientation=vertical]:h-4"
        />
        <Breadcrumb>
          <BreadcrumbList>
            <BreadcrumbItem>
              <BreadcrumbPage><strong>{{ route.name }}</strong></BreadcrumbPage>
            </BreadcrumbItem>
          </BreadcrumbList>
        </Breadcrumb> 
      </header>

      <main class="flex flex-1 flex-col gap-4 p-4">
        <RouterView /> 
      </main>

    </SidebarInset>
  </SidebarProvider>

</template>






<style scoped>
.logo {
  height: 6em;
  padding: 1.5em;
  will-change: filter;
  transition: filter 300ms;
}
.logo:hover {
  filter: drop-shadow(0 0 2em #646cffaa);
}
.logo.vue:hover {
  filter: drop-shadow(0 0 2em #42b883aa);
}
</style>
