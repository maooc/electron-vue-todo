import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useTodoStore = defineStore('todo', () => {
  const tasks = ref([])
  const categories = ref(['工作', '个人'])
  const currentCategory = ref('全部')
  const isLoading = ref(true)

  const filteredTasks = computed(() => {
    if (currentCategory.value === '全部') {
      return tasks.value
    }
    return tasks.value.filter(task => task.category === currentCategory.value)
  })

  const taskCounts = computed(() => {
    const counts = { 全部: tasks.value.length }
    categories.value.forEach(cat => {
      counts[cat] = tasks.value.filter(t => t.category === cat).length
    })
    return counts
  })

  async function loadTasks() {
    isLoading.value = true
    try {
      const data = await window.electronAPI.loadTodos()
      tasks.value = data.tasks || []
      categories.value = data.categories || ['工作', '个人']
    } catch (error) {
      console.error('Failed to load tasks:', error)
    } finally {
      isLoading.value = false
    }
  }

  async function saveTasks() {
    try {
      await window.electronAPI.saveTodos({
        tasks: tasks.value,
        categories: categories.value
      })
    } catch (error) {
      console.error('Failed to save tasks:', error)
    }
  }

  function addTask(text, category) {
    const newTask = {
      id: Date.now().toString(),
      text,
      category,
      completed: false,
      createdAt: new Date().toISOString()
    }
    tasks.value.push(newTask)
    saveTasks()
  }

  function deleteTask(id) {
    const index = tasks.value.findIndex(t => t.id === id)
    if (index !== -1) {
      tasks.value.splice(index, 1)
      saveTasks()
    }
  }

  function toggleTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) {
      task.completed = !task.completed
      saveTasks()
    }
  }

  function setCategory(category) {
    currentCategory.value = category
  }

  function addCategory(name) {
    if (!categories.value.includes(name)) {
      categories.value.push(name)
      saveTasks()
    }
  }

  return {
    tasks,
    categories,
    currentCategory,
    isLoading,
    filteredTasks,
    taskCounts,
    loadTasks,
    addTask,
    deleteTask,
    toggleTask,
    setCategory,
    addCategory
  }
})
