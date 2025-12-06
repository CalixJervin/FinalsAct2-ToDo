import { reactive } from 'vue'

export interface Task {
  id: number
  title: string
  description: string 
  createdAt: string
}

export const store = reactive({
  todayTasks: [
    { id: 1, title: 'IM Act 2', description: 'Tulong Kebin', createdAt: new Date().toISOString() },
    { id: 2, title: 'IM Act 3', description: 'Tulong Kebin', createdAt: new Date().toISOString() }
  ] as Task[],

  upcomingTasks: [
    { id: 3, title: 'Pe Vid', description: 'Gawin Mo na', createdAt: new Date().toISOString() }
  ] as Task[],

  doneTasks: [] as Task[],
  
  addTask(category: string) {
    const newTask: Task = { 
      id: Date.now(), 
      title: `New ${category} Task`, 
      description: '', 
      createdAt: new Date().toISOString() 
    }

    if (category === 'Today') this.todayTasks.push(newTask)
    else if (category === 'Upcoming') this.upcomingTasks.push(newTask)
  },

  updateTask(updatedTask: Task) {
    const updateInList = (list: Task[]) => {
      const index = list.findIndex(t => t.id === updatedTask.id)
      if (index !== -1) list[index] = updatedTask
    }


    updateInList(this.todayTasks)
    updateInList(this.upcomingTasks)
  },
  
  deleteTask(id: number) {
    this.todayTasks = this.todayTasks.filter(t => t.id !== id)
    this.upcomingTasks = this.upcomingTasks.filter(t => t.id !== id)
    this.doneTasks = this.doneTasks.filter(t => t.id !== id)
  },

  completeTask(task: Task) {
    this.deleteTask(task.id) 
    this.doneTasks.push(task) 
  }


})