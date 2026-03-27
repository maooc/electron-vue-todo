<template>
  <div class="category-sidebar">
    <div class="sidebar-title">分类</div>
    <div class="category-list">
      <button
        v-for="cat in ['全部', ...store.categories]"
        :key="cat"
        class="category-btn"
        :class="{ active: store.currentCategory === cat }"
        @click="store.setCategory(cat)"
      >
        <span class="category-name">{{ cat }}</span>
        <span class="category-count">{{ store.taskCounts[cat] || 0 }}</span>
      </button>
    </div>
    <div class="add-category">
      <input
        v-model="newCategory"
        type="text"
        placeholder="新分类"
        @keyup.enter="addNewCategory"
      />
      <button @click="addNewCategory">+</button>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useTodoStore } from '../stores/todoStore'

const store = useTodoStore()
const newCategory = ref('')

function addNewCategory() {
  const name = newCategory.value.trim()
  if (name) {
    store.addCategory(name)
    newCategory.value = ''
  }
}
</script>

<style scoped>
.category-sidebar {
  width: 160px;
  background: white;
  padding: 16px 12px;
  border-radius: 8px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.06);
  display: flex;
  flex-direction: column;
}

.sidebar-title {
  font-size: 12px;
  color: #999;
  text-transform: uppercase;
  margin-bottom: 12px;
  padding-left: 8px;
}

.category-list {
  flex: 1;
}

.category-btn {
  width: 100%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 12px;
  border: none;
  background: transparent;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  color: #555;
  transition: all 0.15s;
  margin-bottom: 4px;
}

.category-btn:hover {
  background: #f5f5f5;
}

.category-btn.active {
  background: #3498db;
  color: white;
}

.category-count {
  font-size: 12px;
  padding: 2px 8px;
  background: rgba(0, 0, 0, 0.08);
  border-radius: 10px;
}

.category-btn.active .category-count {
  background: rgba(255, 255, 255, 0.2);
}

.add-category {
  display: flex;
  gap: 6px;
  margin-top: 12px;
}

.add-category input {
  flex: 1;
  padding: 8px;
  border: 1px solid #e0e0e0;
  border-radius: 4px;
  font-size: 13px;
  outline: none;
}

.add-category input:focus {
  border-color: #3498db;
}

.add-category button {
  width: 32px;
  background: #3498db;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
  transition: background 0.2s;
}

.add-category button:hover {
  background: #2980b9;
}
</style>
