import { ref, computed, watch } from 'vue'

const STORAGE_KEY = 'todo_list_tasks_v1'

const savedTasks = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]')

const tasks = ref(
  savedTasks.length > 0
    ? savedTasks
    : [
        {
          id: 1,
          title: 'Preparar informe trimestral',
          description: 'Reunir los datos de ventas y redactar el resumen ejecutivo.',
          type: 'Trabajo',
          completed: false
        },
        {
          id: 2,
          title: 'Lavar la ropa',
          description: 'Separar ropa blanca y de color antes de lavar.',
          type: 'Casa',
          completed: false
        }
      ]
)

watch(
  tasks,
  (newTasks) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newTasks))
  },
  { deep: true }
)

export function useTasks() {
  const pendingTasks = computed(() => tasks.value.filter((t) => !t.completed))
  const completedTasks = computed(() => tasks.value.filter((t) => t.completed))

  const addTask = ({ title, description, type }) => {
    tasks.value.unshift({
      id: Date.now(),
      title: title.trim(),
      description: description.trim(),
      type,
      completed: false
    })
  }

  const toggleTask = (id) => {
    const task = tasks.value.find((t) => t.id === id)
    if (task) task.completed = !task.completed
  }

  const deleteTask = (id) => {
    tasks.value = tasks.value.filter((t) => t.id !== id)
  }

  return {
    tasks,
    pendingTasks,
    completedTasks,
    addTask,
    toggleTask,
    deleteTask
  }
}
