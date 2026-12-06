<script setup>
import { ref } from 'vue'
import { useTasks } from './composables/useTasks'

const { pendingTasks, completedTasks, addTask, toggleTask, deleteTask } = useTasks()

// Vistas: 'home' | 'list' | 'add' | 'detail'
const currentView = ref('home')
const selectedTask = ref(null)

// Formulario de nueva tarea
const form = ref({
  title: '',
  description: '',
  type: 'Trabajo'
})

const openDetail = (task) => {
  selectedTask.value = task
  currentView.value = 'detail'
}

const handleSave = () => {
  if (!form.value.title.trim()) return
  addTask(form.value)
  form.value = { title: '', description: '', type: 'Trabajo' }
  currentView.value = 'list'
}

const handleDeleteFromDetail = (id) => {
  deleteTask(id)
  selectedTask.value = null
  currentView.value = 'list'
}
</script>

<template>
  <div class="app-container">
    <!-- P1: PANTALLA DE INICIO -->
    <section v-if="currentView === 'home'" class="screen">
      <header class="home-header">
        <h1>Mis Tareas</h1>
        <p class="subtitle">Resumen de tu día</p>
      </header>

      <div class="summary-grid">
        <div class="summary-card">
          <span class="count">{{ pendingTasks.length }}</span>
          <span class="label">Tareas Pendientes</span>
        </div>
        <div class="summary-card">
          <span class="count">{{ completedTasks.length }}</span>
          <span class="label">Tareas Completadas</span>
        </div>
      </div>

      <div class="bottom-actions">
        <button class="btn-primary" @click="currentView = 'list'">
          Ver Lista de Tareas
        </button>
        <button class="btn-secondary" @click="currentView = 'add'">
          + Nueva Tarea
        </button>
      </div>
    </section>

    <!-- P2: LISTA DE TAREAS -->
    <section v-else-if="currentView === 'list'" class="screen">
      <header class="top-bar">
        <button class="back-btn" @click="currentView = 'home'">&lt;</button>
        <h2>Lista de Tareas</h2>
      </header>

      <p class="list-meta">{{ pendingTasks.length }} pendiente(s)</p>

      <div v-if="pendingTasks.length === 0" class="empty-state">
        No tienes tareas pendientes.
      </div>

      <ul v-else class="task-list">
        <li v-for="task in pendingTasks" :key="task.id" class="task-item">
          <input
            type="checkbox"
            :checked="task.completed"
            @change="toggleTask(task.id)"
            aria-label="Marcar como completada"
          />
          <div class="task-info" @click="openDetail(task)">
            <strong>{{ task.title }}</strong>
            <span class="badge">{{ task.type }}</span>
          </div>
          <button class="delete-btn" @click="deleteTask(task.id)" title="Eliminar">
            🗑
          </button>
        </li>
      </ul>

      <button class="fab" @click="currentView = 'add'" title="Nueva Tarea">+</button>
    </section>

    <!-- P3: AGREGAR TAREA -->
    <section v-else-if="currentView === 'add'" class="screen">
      <header class="top-bar">
        <button class="back-btn" @click="currentView = 'list'">&lt;</button>
        <h2>Nueva Tarea</h2>
      </header>

      <form class="form" @submit.prevent="handleSave">
        <label>
          <span>Nombre de la tarea</span>
          <input
            v-model="form.title"
            type="text"
            placeholder="Ej. Comprar materiales"
            required
          />
        </label>

        <label>
          <span>Descripción</span>
          <textarea
            v-model="form.description"
            rows="4"
            placeholder="Detalles de la tarea..."
            required
          ></textarea>
        </label>

        <label>
          <span>Tipo</span>
          <select v-model="form.type">
            <option value="Trabajo">Trabajo</option>
            <option value="Casa">Casa</option>
            <option value="Negocios">Negocios</option>
          </select>
        </label>

        <div class="bottom-actions">
          <button type="submit" class="btn-primary">Guardar Tarea</button>
        </div>
      </form>
    </section>

    <!-- P4: DETALLES DE TAREA -->
    <section v-else-if="currentView === 'detail' && selectedTask" class="screen">
      <header class="top-bar">
        <button class="back-btn" @click="currentView = 'list'">&lt;</button>
        <h2>Detalles de Tarea</h2>
      </header>

      <div class="detail-content">
        <h3>{{ selectedTask.title }}</h3>

        <div class="detail-box">
          {{ selectedTask.description }}
        </div>

        <div class="detail-row">
          <span>Tipo</span>
          <span class="badge">{{ selectedTask.type }}</span>
        </div>

        <div class="detail-row">
          <span>Estado</span>
          <span class="badge">
            {{ selectedTask.completed ? 'Completada' : 'Pendiente' }}
          </span>
        </div>
      </div>

      <div class="bottom-actions">
        <button class="btn-primary" @click="toggleTask(selectedTask.id)">
          {{ selectedTask.completed ? 'Marcar como Pendiente' : 'Marcar como Completada' }}
        </button>
        <button class="btn-secondary" @click="handleDeleteFromDetail(selectedTask.id)">
          Eliminar Tarea
        </button>
      </div>
    </section>
  </div>
</template>

<style>
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
}

body {
  background: #f5f5f5;
  color: #1f2937;
}

.app-container {
  max-width: 480px;
  min-height: 100vh;
  margin: 0 auto;
  background: #ffffff;
  padding: 20px;
  display: flex;
  flex-direction: column;
}

.screen {
  display: flex;
  flex-direction: column;
  flex: 1;
  position: relative;
}

.home-header {
  margin-top: 16px;
  margin-bottom: 24px;
}

.home-header h1 {
  font-size: 28px;
}

.subtitle {
  color: #6b7280;
  margin-top: 4px;
}

.summary-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 24px;
}

.summary-card {
  border: 1px dashed #9ca3af;
  border-radius: 12px;
  padding: 20px 16px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.summary-card .count {
  font-size: 32px;
  font-weight: 700;
}

.summary-card .label {
  font-size: 14px;
  color: #4b5563;
}

.top-bar {
  display: flex;
  align-items: center;
  gap: 12px;
  padding-bottom: 16px;
  border-bottom: 1px solid #e5e7eb;
  margin-bottom: 16px;
}

.back-btn {
  width: 36px;
  height: 36px;
  border-radius: 8px;
  border: 1px solid #d1d5db;
  background: #fff;
  font-size: 18px;
  cursor: pointer;
}

.list-meta {
  font-size: 13px;
  color: #6b7280;
  margin-bottom: 12px;
}

.task-list {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-bottom: 80px;
}

.task-item {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
}

.task-item input[type='checkbox'] {
  width: 20px;
  height: 20px;
  cursor: pointer;
}

.task-info {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
  cursor: pointer;
}

.badge {
  display: inline-block;
  width: fit-content;
  font-size: 12px;
  padding: 2px 10px;
  border: 1px solid #9ca3af;
  border-radius: 999px;
  color: #374151;
}

.delete-btn {
  border: 1px solid #d1d5db;
  background: #fff;
  border-radius: 8px;
  padding: 6px 8px;
  cursor: pointer;
}

.empty-state {
  text-align: center;
  color: #6b7280;
  margin-top: 40px;
}

.fab {
  position: fixed;
  bottom: 24px;
  right: 24px;
  width: 56px;
  height: 56px;
  border-radius: 50%;
  background: #1f2937;
  color: #fff;
  border: none;
  font-size: 28px;
  cursor: pointer;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  flex: 1;
}

.form label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-size: 14px;
  font-weight: 600;
}

.form input,
.form textarea,
.form select {
  padding: 12px;
  border: 1px solid #d1d5db;
  border-radius: 8px;
  font-size: 15px;
  background: #fff;
}

.detail-content {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.detail-box {
  padding: 14px;
  border: 1px solid #d1d5db;
  border-radius: 10px;
  line-height: 1.5;
  color: #374151;
}

.detail-row {
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-size: 14px;
}

.bottom-actions {
  margin-top: auto;
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding-top: 20px;
}

.btn-primary {
  width: 100%;
  padding: 14px;
  border: none;
  border-radius: 10px;
  background: #1f2937;
  color: #fff;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}

.btn-secondary {
  width: 100%;
  padding: 14px;
  border: 1px solid #1f2937;
  border-radius: 10px;
  background: #fff;
  color: #1f2937;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
}
</style>
