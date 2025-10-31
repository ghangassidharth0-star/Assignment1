import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { projectService } from '../services/api'
import './Dashboard.css'

interface Project {
  id: number
  title: string
  description?: string
  createdAt: string
  userId: number
  taskCount: number
}

const Dashboard = () => {
  const [projects, setProjects] = useState<Project[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [showCreateForm, setShowCreateForm] = useState(false)
  const [newProjectTitle, setNewProjectTitle] = useState('')
  const [newProjectDescription, setNewProjectDescription] = useState('')
  const [creating, setCreating] = useState(false)
  const { username, logout } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    loadProjects()
  }, [])

  const loadProjects = async () => {
    try {
      setLoading(true)
      const data = await projectService.getProjects()
      setProjects(data)
    } catch (err: any) {
      setError('Failed to load projects')
      if (err.response?.status === 401) {
        logout()
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCreateProject = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!newProjectTitle.trim()) {
      return
    }

    if (newProjectTitle.length < 3 || newProjectTitle.length > 100) {
      setError('Title must be between 3 and 100 characters')
      return
    }

    setCreating(true)
    setError('')

    try {
      const project = await projectService.createProject(
        newProjectTitle.trim(),
        newProjectDescription.trim() || undefined
      )
      setProjects([...projects, project])
      setNewProjectTitle('')
      setNewProjectDescription('')
      setShowCreateForm(false)
    } catch (err: any) {
      setError(err.response?.data?.message || 'Failed to create project')
    } finally {
      setCreating(false)
    }
  }

  const handleDeleteProject = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this project?')) {
      return
    }

    try {
      await projectService.deleteProject(id)
      setProjects(projects.filter(p => p.id !== id))
    } catch (err: any) {
      setError('Failed to delete project')
    }
  }

  if (loading) {
    return <div className="loading-container">Loading projects...</div>
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>My Projects</h1>
          <p className="welcome-text">Welcome, {username}!</p>
        </div>
        <button onClick={logout} className="logout-button">
          Logout
        </button>
      </header>

      <div className="dashboard-content">
        {error && <div className="error-banner">{error}</div>}

        {!showCreateForm ? (
          <button
            onClick={() => setShowCreateForm(true)}
            className="create-button"
          >
            + Create New Project
          </button>
        ) : (
          <form onSubmit={handleCreateProject} className="create-form">
            <h2>Create New Project</h2>
            <div className="form-group">
              <label htmlFor="title">Title *</label>
              <input
                type="text"
                id="title"
                value={newProjectTitle}
                onChange={(e) => setNewProjectTitle(e.target.value)}
                required
                minLength={3}
                maxLength={100}
                placeholder="Project title (3-100 characters)"
                disabled={creating}
              />
            </div>
            <div className="form-group">
              <label htmlFor="description">Description</label>
              <textarea
                id="description"
                value={newProjectDescription}
                onChange={(e) => setNewProjectDescription(e.target.value)}
                maxLength={500}
                placeholder="Optional description (up to 500 characters)"
                rows={4}
                disabled={creating}
              />
            </div>
            <div className="form-actions">
              <button type="submit" disabled={creating} className="submit-button">
                {creating ? 'Creating...' : 'Create Project'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowCreateForm(false)
                  setNewProjectTitle('')
                  setNewProjectDescription('')
                }}
                className="cancel-button"
                disabled={creating}
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        <div className="projects-grid">
          {projects.length === 0 ? (
            <div className="empty-state">
              <p>No projects yet. Create your first project!</p>
            </div>
          ) : (
            projects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-header">
                  <h3
                    onClick={() => navigate(`/projects/${project.id}`)}
                    className="project-title-link"
                  >
                    {project.title}
                  </h3>
                  <button
                    onClick={() => handleDeleteProject(project.id)}
                    className="delete-button"
                    aria-label="Delete project"
                  >
                    ×
                  </button>
                </div>
                {project.description && (
                  <p className="project-description">{project.description}</p>
                )}
                <div className="project-footer">
                  <span className="task-count">{project.taskCount} tasks</span>
                  <span className="project-date">
                    {new Date(project.createdAt).toLocaleDateString()}
                  </span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

export default Dashboard

