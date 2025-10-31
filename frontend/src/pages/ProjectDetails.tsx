import { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { projectService, taskService, scheduleService } from '../services/api'
import './ProjectDetails.css'

interface Task {
  id: number
  title: string
  dueDate?: string
  isCompleted: boolean
  projectId: number
}

interface Project {
  id: number
  title: string
  description?: string
  createdAt: string
  userId: number
  taskCount: number
}

interface ScheduledTask {
  taskId: number
  title: string
  scheduledDate: string
  estimatedHours: number
}

interface ScheduleResponse {
  projectId: number
  projectTitle: string
  startDate: string
  endDate?: string
  totalEstimatedHours: number
  scheduledTasks: ScheduledTask[]
}

const ProjectDetails = () => {
  const { id } = useParams<{ id: string }>()
  const navigate = useNavigate()
  const { logout } = useAuth()
  const [project, setProject] = useState<Project | null>(null)
  const [tasks, setTasks] = useState<Task[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showTaskForm, setShowTaskForm] = useState(false)
  const [showSchedule, setShowSchedule] = useState(false)
  const [schedule, setSchedule] = useState<ScheduleResponse | null>(null)
  const [loadingSchedule, setLoadingSchedule] = useState(false)
  const [newTaskTitle, setNewTaskTitle] = useState('')
  const [newTaskDueDate, setNewTaskDueDate] = useState('')
  const [creating, setCreating] = useState(false)

  useEffect(() => {
    if (id) {
      loadProject()
      loadTasks()
    }
  }, [id])

  const loadProject = async () => {
    try {
      const data = await projectService.getProject(parseInt(id!))
      setProject(data)
    } catch (err: any) {
      setError('Failed to load project')
      if (err.response?.status === 401) {
        logout()
        navigate('/login')
      }
    }
  }

  const loadTasks = async () => {
    try {
      setLoading(true)
      const data = await taskService.getProjectTasks(parseInt(id!))
      setTasks(data)
    } catch (err: any) {
      setError('Failed to load tasks')
    } finally {
      setLoading(false)
    }
  }

  const handleCreateTask = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newTaskTitle.trim()) {
      return
    }

    setCreating(true)
    setError('')

    try {
      const task = await taskService.createTask(
        parseInt(id!),
        newTaskTitle.trim(),
        newTaskDueDate || undefined
      )
      setTasks([...tasks, task])
      setNewTaskTitle('')
      setNewTaskDueDate('')
      setShowTaskForm(false)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create task')
    } finally {
      setCreating(false)
    }
  }

  const handleToggleTask = async (taskId: number, isCompleted: boolean) => {
    try {
      const updatedTask = await taskService.updateTask(taskId, {
        isCompleted: !isCompleted,
      })
      setTasks(tasks.map((t) => (t.id === taskId ? updatedTask : t)))
    } catch (err: any) {
      setError('Failed to update task')
    }
  }

  const handleDeleteTask = async (taskId: number) => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    try {
      await taskService.deleteTask(taskId)
      setTasks(tasks.filter((t) => t.id !== taskId))
    } catch (err: any) {
      setError('Failed to delete task')
    }
  }

  const handleGetSchedule = async () => {
    setLoadingSchedule(true)
    setError('')

    try {
      const data = await scheduleService.getSchedule(parseInt(id!))
      setSchedule(data)
      setShowSchedule(true)
    } catch (err: any) {
      setError('Failed to generate schedule')
    } finally {
      setLoadingSchedule(false)
    }
  }

  if (loading) {
    return <div className="loading-container">Loading project...</div>
  }

  if (!project) {
    return (
      <div className="error-container">
        <p>Project not found</p>
        <Link to="/dashboard">Back to Dashboard</Link>
      </div>
    )
  }

  const completedTasks = tasks.filter((t) => t.isCompleted).length
  const totalTasks = tasks.length

  return (
    <div className="project-details-container">
      <header className="project-details-header">
        <div>
          <Link to="/dashboard" className="back-link">← Back to Dashboard</Link>
          <h1>{project.title}</h1>
          {project.description && <p className="project-description">{project.description}</p>}
        </div>
        <button onClick={handleGetSchedule} disabled={loadingSchedule} className="schedule-button">
          {loadingSchedule ? 'Generating...' : '📅 Get Schedule'}
        </button>
      </header>

      {error && <div className="error-banner">{error}</div>}

      {showSchedule && schedule && (
        <div className="schedule-card">
          <h2>Project Schedule</h2>
          <div className="schedule-info">
            <p><strong>Start Date:</strong> {new Date(schedule.startDate).toLocaleDateString()}</p>
            {schedule.endDate && (
              <p><strong>End Date:</strong> {new Date(schedule.endDate).toLocaleDateString()}</p>
            )}
            <p><strong>Total Estimated Hours:</strong> {schedule.totalEstimatedHours}</p>
          </div>
          <div className="scheduled-tasks">
            <h3>Scheduled Tasks</h3>
            {schedule.scheduledTasks.length === 0 ? (
              <p>No tasks to schedule</p>
            ) : (
              <ul>
                {schedule.scheduledTasks.map((st) => (
                  <li key={st.taskId}>
                    <strong>{st.title}</strong> - {new Date(st.scheduledDate).toLocaleDateString()} 
                    ({st.estimatedHours} hours)
                  </li>
                ))}
              </ul>
            )}
          </div>
          <button onClick={() => setShowSchedule(false)} className="close-button">Close</button>
        </div>
      )}

      <div className="project-details-content">
        <div className="tasks-header">
          <h2>
            Tasks ({completedTasks}/{totalTasks} completed)
          </h2>
          {!showTaskForm ? (
            <button
              onClick={() => setShowTaskForm(true)}
              className="add-task-button"
            >
              + Add Task
            </button>
          ) : (
            <button
              onClick={() => {
                setShowTaskForm(false)
                setNewTaskTitle('')
                setNewTaskDueDate('')
              }}
              className="cancel-task-button"
            >
              Cancel
            </button>
          )}
        </div>

        {showTaskForm && (
          <form onSubmit={handleCreateTask} className="task-form">
            <div className="form-group">
              <label htmlFor="task-title">Task Title *</label>
              <input
                type="text"
                id="task-title"
                value={newTaskTitle}
                onChange={(e) => setNewTaskTitle(e.target.value)}
                required
                minLength={1}
                maxLength={200}
                placeholder="Enter task title"
                disabled={creating}
              />
            </div>
            <div className="form-group">
              <label htmlFor="task-due-date">Due Date (Optional)</label>
              <input
                type="date"
                id="task-due-date"
                value={newTaskDueDate}
                onChange={(e) => setNewTaskDueDate(e.target.value)}
                disabled={creating}
              />
            </div>
            <button type="submit" disabled={creating} className="submit-button">
              {creating ? 'Creating...' : 'Create Task'}
            </button>
          </form>
        )}

        <div className="tasks-list">
          {tasks.length === 0 ? (
            <div className="empty-state">No tasks yet. Add your first task!</div>
          ) : (
            tasks.map((task) => (
              <div key={task.id} className={`task-item ${task.isCompleted ? 'completed' : ''}`}>
                <div className="task-content">
                  <input
                    type="checkbox"
                    checked={task.isCompleted}
                    onChange={() => handleToggleTask(task.id, task.isCompleted)}
                    className="task-checkbox"
                  />
                  <div className="task-info">
                    <h3>{task.title}</h3>
                    {task.dueDate && (
                      <p className="task-due-date">
                        Due: {new Date(task.dueDate).toLocaleDateString()}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDeleteTask(task.id)}
                  className="delete-task-button"
                  aria-label="Delete task"
                >
                  ×
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default ProjectDetails

