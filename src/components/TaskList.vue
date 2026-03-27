<template>
  <div class="task-list">
    <div v-if="store.isLoading" class="loading">加载中...</div>
    <div v-else-if="store.filteredTasks.length === 0" class="empty">
      暂无任务
    </div>
    <div
      v-for="task in store.filteredTasks"
      :key="task.id"
      class="task-item"
      :class="{ completed: task.completed }"
    >
      <label class="checkbox-wrapper">
        <input
          type="checkbox"
          :checked="task.completed"
          @change="store.toggleTask(task.id)"
        />
        <span class="checkmark"></span>
      </label>
      <span class="task-text">{{ task.text }}</span>
      <span class="task-category" :class="task.category">
        {{ task.category }}
      </span>
      <button class="delete-btn" @click="store.deleteTask(task.id)" title="删除">
        <svg width="16" height="16" viewBox="0 0 16 16">
          <path d="M2 4h12M5 4V2h6v2M6 7v5M10 7v5M3 4l1 10h8l1-10" 
                stroke="currentColor" stroke-width="1.5" fill="none"/>
        </svg>
      </button>
    </div>
  </div>
</template>

<script setup>
import { useTodoStore } from '../stores/todoStore'

const store = useTodoStore()
</script>

<style scoped>
.task-list {
  flex: 1;
  overflow-y: auto;
  padding: 16px 0;
}

.loading,
.empty {
  text-align: center;
  color: #999;
  padding: 40px;
  font-size: 14px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px 16px;
  background: white;
  border-radius: 8px;
  margin-bottom: 8px;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
  transition: all 0.2s;
}

.task-item:hover {
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);
}

.task-item.completed .task-text {
  text-decoration: line-through;
  color: #999;
}

.checkbox-wrapper {
  position: relative;
  display: flex;
  align-items: center;
  cursor: pointer;
}

.checkbox-wrapper input {
  position: absolute;
  opacity: 0;
  width: 0;
  height: 0;
}

.checkmark {
  width: 20px;
  height: 20px;
  border: 2px solid #ddd;
  border-radius: 4px;
  transition: all 0.2s;
}

.checkbox-wrapper input:checked + .checkmark {
  background: #27ae60;
  border-color: #27ae60;
}

.checkbox-wrapper input:checked + .checkmark::after {
  content: '';
  position: absolute;
  left: 7px;
  top: 3px;
  width: 5px;
  height: 10px;
  border: solid white;
  border-width: 0 2px 2px 0;
  transform: rotate(45deg);
}

.task-text {
  flex: 1;
  font-size: 14px;
  color: #333;
}

.task-category {
  padding: 4px 10px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.task-category.工作 {
  background: #e8f4fd;
  color: #3498db;
}

.task-category.个人 {
  background: #fef5e7;
  color: #f39c12;
}

.delete-btn {
  padding: 6px;
  background: transparent;
  border: none;
  color: #999;
  cursor: pointer;
  border-radius: 4px;
  transition: all 0.2s;
  display: flex;
  align-items: center;
  justify-content: center;
}

.delete-btn:hover {
  background: #fee;
  color: #e74c3c;
}
</style>
