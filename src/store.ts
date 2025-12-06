import { reactive } from 'vue'

export interface Task {
  id: number
  title: string
  description: string 
  createdAt: string
}

export const store = reactive({
  // 1. UPDATE DATA: Add empty descriptions to your starter tasks so TypeScript doesn't complain
  todayTasks: [
    { id: 1, title: 'IM Act 2', description: 'Tulong Kebin', createdAt: new Date().toISOString() },
    { id: 2, title: 'IM Act 3', description: 'Tulong Kebinasdasd', createdAt: new Date().toISOString() }
  ] as Task[],

  upcomingTasks: [
    { id: 3, title: 'Doctor Appointment', description: '', createdAt: new Date().toISOString() }
  ] as Task[],
  
  // 2. UPDATE ADD FUNCTION: Initialize new tasks with an empty description
  addTask(category: string) {
    const newTask: Task = { 
      id: Date.now(), 
      title: `New ${category} Task`, 
      description: '', // <--- Fixed: This is required now!
      createdAt: new Date().toISOString() 
    }

    if (category === 'Today') this.todayTasks.push(newTask)
    else if (category === 'Upcoming') this.upcomingTasks.push(newTask)
  },

  // 3. ADD UPDATE FUNCTION: This finds the task and saves your edits
  updateTask(updatedTask: Task) {
    // Helper to find and replace the task in a list
    const updateInList = (list: Task[]) => {
      const index = list.findIndex(t => t.id === updatedTask.id)
      if (index !== -1) list[index] = updatedTask
    }

    // specific lists to check
    updateInList(this.todayTasks)
    updateInList(this.upcomingTasks)
  }
})