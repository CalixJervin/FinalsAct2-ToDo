<script setup lang="ts">
import { ref } from 'vue'
import { store, type Task } from '@/store'
import EditTaskDialog from '@/components/EditTaskDialog.vue'
import { Trash2, CheckCircle2 } from 'lucide-vue-next'

const isDialogOpen = ref(false)
const selectedTask = ref<Task | null>(null)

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
      
      <!--Check Button-->
      <button 
        @click.stop="store.completeTask(task)"
        class="absolute top-2.9 right-3 text-gray-400 hover:text-green-500 transition"
        title="Mark as Done">
        <CheckCircle2 class="w-6 h-6" />
      </button>

      <!--Delete Button-->
      <button 
        @click.stop="store.deleteTask(task.id)"
        class="absolute bottom-3 left-3 text-gray-400 hover:text-red-500 transition"
        title="Delete Task">
        <Trash2 class="w-5 h-5" />
      </button>

      <span class="text-lg font-bold leading-tight text-left pr-8">
        {{ task.title }}
      </span>
      
      <span v-if="task.description" class="mt-1 text-sm text-muted-foreground text-left line-clamp-4 py-2">
        {{ task.description }}
      </span>
      </div>

  </div>

  <EditTaskDialog 
    v-model:open="isDialogOpen" 
    :task="selectedTask" 
  />
</template>