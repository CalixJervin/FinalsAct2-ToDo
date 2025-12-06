<script setup lang="ts">
import { store } from '@/store' 
import { Trash2 } from 'lucide-vue-next'
</script>

<template>
  <div class="grid auto-rows-min gap-4 md:grid-cols-5">
    
    <div 
    v-for="task in store.doneTasks" 
    :key="task.id"
    class="group relative aspect-square rounded-xl bg-gray-100 border border-gray-200 transition flex flex-col p-4 opacity-80 hover:opacity-100">
      
      <button 
        @click.stop="store.deleteTask(task.id)"
        class="absolute bottom-3 right-3 text-gray-400 hover:text-red-500 transition"
        title="Delete Permanently">
        <Trash2 class="w-5 h-5" />
      </button>

      <span class="text-lg font-bold leading-tight text-left pr-2 line-through text-gray-500">
        {{ task.title }}
      </span>
      
      <span v-if="task.description" class="mt-2 text-sm text-gray-400 text-left line-clamp-4">
        {{ task.description }}
      </span>
      
      <div class="mt-auto text-xs font-bold text-green-600 uppercase tracking-wider">
        Completed
      </div>

    </div>

    <div v-if="store.doneTasks.length === 0" class="col-span-5 text-center text-gray-400 mt-10">
      <p>No completed tasks yet.</p>
    </div>

  </div>
</template>