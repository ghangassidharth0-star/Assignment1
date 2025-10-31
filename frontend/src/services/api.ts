import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
})

class AuthService {
  setToken(token: string | null) {
    if (token) {
      apiClient.defaults.headers.common['Authorization'] = `Bearer ${token}`
    } else {
      delete apiClient.defaults.headers.common['Authorization']
    }
  }

  async register(username: string, email: string, password: string) {
    const response = await apiClient.post('/auth/register', {
      username,
      email,
      password,
    })
    return response.data
  }

  async login(email: string, password: string) {
    const response = await apiClient.post('/auth/login', {
      email,
      password,
    })
    return response.data
  }
}

class ProjectService {
  async getProjects() {
    const response = await apiClient.get('/projects')
    return response.data
  }

  async getProject(id: number) {
    const response = await apiClient.get(`/projects/${id}`)
    return response.data
  }

  async createProject(title: string, description?: string) {
    const response = await apiClient.post('/projects', {
      title,
      description,
    })
    return response.data
  }

  async deleteProject(id: number) {
    await apiClient.delete(`/projects/${id}`)
  }
}

class TaskService {
  async getProjectTasks(projectId: number) {
    const response = await apiClient.get(`/projects/${projectId}/tasks`)
    return response.data
  }

  async createTask(projectId: number, title: string, dueDate?: string) {
    const response = await apiClient.post(`/projects/${projectId}/tasks`, {
      title,
      dueDate: dueDate || null,
    })
    return response.data
  }

  async updateTask(taskId: number, updates: { title?: string; dueDate?: string | null; isCompleted?: boolean }) {
    const response = await apiClient.put(`/tasks/${taskId}`, updates)
    return response.data
  }

  async deleteTask(taskId: number) {
    await apiClient.delete(`/tasks/${taskId}`)
  }
}

class ScheduleService {
  async getSchedule(projectId: number, hoursPerDay?: number, startDate?: string) {
    const response = await apiClient.post(`/v1/projects/${projectId}/schedule`, {
      hoursPerDay,
      startDate,
    })
    return response.data
  }
}

export const authService = new AuthService()
export const projectService = new ProjectService()
export const taskService = new TaskService()
export const scheduleService = new ScheduleService()

export default apiClient

