<template>
  <div class="app">
    <TitleBar />
    <div class="main-content">
      <CategorySidebar />
      <div class="content-area">
        <TaskInput />
        <TaskList />
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTodoStore } from './stores/todoStore'
import TitleBar from './components/TitleBar.vue'
import TaskInput from './components/TaskInput.vue'
import TaskList from './components/TaskList.vue'
import CategorySidebar from './components/CategorySidebar.vue'

const store = useTodoStore()

onMounted(() => {
  store.loadTasks()
})
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif;
  background: #f0f2f5;
  min-height: 100vh;
  overflow: hidden;
}

#app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.app {
  height: 100vh;
  display: flex;
  flex-direction: column;
}

.main-content {
  flex: 1;
  display: flex;
  gap: 16px;
  padding: 16px;
  overflow: hidden;
}

.content-area {
  flex: 1;
  display: flex;
  flex-direction: column;
  min-width: 0;
  height: 100%;
}
</style>
