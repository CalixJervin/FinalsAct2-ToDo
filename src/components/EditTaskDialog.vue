<script setup lang="ts">
import { ref, watch } from 'vue'
import { store, type Task } from '@/store'
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'

// Props: Receive the task to edit and the open state
const props = defineProps<{
  open: boolean
  task: Task | null
}>()

const emit = defineEmits(['update:open'])

// Local state for the form (so we don't change the store until you click Save)
const localTitle = ref('')
const localDescription = ref('')

// Whenever the 'task' prop changes, update our form inputs
watch(() => props.task, (newTask) => {
  if (newTask) {
    localTitle.value = newTask.title
    localDescription.value = newTask.description
  }
})

function handleSave() {
  // 1. VALIDATION CHECK
  // We trim() to make sure they didn't just type spaces
  if (!localTitle.value.trim() || !localDescription.value.trim()) {
    alert("Please fill in both the Title and Description!")
    return; // Stop here. Do not save.
  }

  if (props.task) {
    // 1. Create updated object
    const updated = { 
      ...props.task, 
      title: localTitle.value, 
      description: localDescription.value 
    }
    // 2. Send to store
    store.updateTask(updated)
    // 3. Close dialog
    emit('update:open', false)
  }
}
</script>

<template>
  <Dialog :open="open" @update:open="$emit('update:open', $event)">
    <DialogContent class="sm:max-w-[425px]">
      <DialogHeader>
        <DialogTitle>Edit Task</DialogTitle>
      </DialogHeader>
      
      <div class="grid gap-4 py-4">
        <div class="grid gap-2">
          <Label for="title">Title</Label>
          <Input id="title" v-model="localTitle" />
        </div>
        
        <div class="grid gap-2">
          <Label for="desc">Description</Label>
          <Textarea id="desc" v-model="localDescription" placeholder="Add details..." />
        </div>
      </div>

      <DialogFooter>
        <Button @click="handleSave">Save Changes</Button>
      </DialogFooter>
    </DialogContent>
  </Dialog>
</template>