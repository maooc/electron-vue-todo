<template>
  <div class="task-input">
    <input
      v-model="taskText"
      type="text"
      placeholder="添加新任务..."
      @keyup.enter="submitTask"
    />
    <select v-model="selectedCategory">
      <option v-for="cat in store.categories" :key="cat" :value="cat">
        {{ cat }}
      </option>
    </select>
    <button class="add-btn" @click="submitTask">添加</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const store = useTodoStore()
const taskText = ref('')
const selectedCategory = ref(store.categories[0])

function submitTask() {
  const text = taskText.value.trim()
  if (text) {
    store.addTask(text, selectedCategory.value)
    taskText.value = ''
  }
}
</script>

<style scoped>
.task-input {
  display: flex;
  gap: 10px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
}

.task-input input {
  flex: 1;
  padding: 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
  outline: none;
  transition: border-color 0.2s;
}

.task-input input:focus {
  border-color: #3498db;
}

.task-input select {
  padding: 10px 14px;
  border: 1px solid #e0e0e0;
  border-radius: 6px;
  font-size: 14px;
  background: white;
  cursor: pointer;
  outline: none;
}

.task-input select:focus {
  border-color: #3498db;
}

.add-btn {
  padding: 10px 20px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 6px;
  font-size: 14px;
  cursor: pointer;
  transition: background 0.2s;
}

.add-btn:hover {
  background: #2980b9;
}
</style>
