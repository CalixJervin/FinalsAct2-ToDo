<script setup lang="ts">
import { ref } from 'vue'
import { store, type Task } from '@/store'
import EditTaskDialog from '@/components/EditTaskDialog.vue' // Import our new component

// State to manage the popup
const isDialogOpen = ref(false)
const selectedTask = ref<Task | null>(null)

// Function called when a square is clicked
function openEdit(task: Task) {
  selectedTask.value = task
  isDialogOpen.value = true
}
</script>

<template>
  <div class="grid auto-rows-min gap-4 md:grid-cols-5">
    
    <div 
      v-for="task in store.todayTasks" 
      :key="task.id"
      @click="openEdit(task)" 
      class="aspect-square rounded-xl bg-muted/50 transition hover:bg-muted cursor-pointer flex flex-col p-4 relative">
        
        <span class="text-xl text-left font-bold leading-tight mx-2 my-1">
          {{ task.title }}
        </span>
        
        <span v-if="task.description" class="text-s text-gray-400 mt-2 truncate max-w-full px-2">
          {{ task.description }}
        </span>
      </div>

  </div>

  <EditTaskDialog 
    v-model:open="isDialogOpen" 
    :task="selectedTask" 
  />
</template>