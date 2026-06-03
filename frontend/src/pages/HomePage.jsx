import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { boardService } from '../services/boardService'
import { useAuth } from '../context/AuthContext'
import BoardCard from '../components/Board/BoardCard'
import styles from './HomePage.module.css'

const BG_COLORS = ['#0079BF', '#D29034', '#519839', '#B04632', '#89609E', '#CD5A91']

export default function HomePage() {
  const [boards, setBoards] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [newBoard, setNewBoard] = useState({ title: '', description: '', background_color: '#0079BF' })
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { isAuthenticated } = useAuth()
  const navigate = useNavigate()

  useEffect(() => {
    if (!isAuthenticated) { navigate('/login'); return }
    loadBoards()
  }, [isAuthenticated])

  const loadBoards = async () => {
    try {
      const data = await boardService.getBoards()
      setBoards(data)
    } catch {
      setError('Failed to load boards.')
    } finally {
      setLoading(false)
    }
  }

  const handleCreate = async (e) => {
    e.preventDefault()
    if (!newBoard.title.trim()) return
    try {
      const created = await boardService.createBoard(newBoard)
      setBoards(prev => [...prev, created])
      setNewBoard({ title: '', description: '', background_color: '#0079BF' })
      setShowForm(false)
    } catch {
      setError('Failed to create board.')
    }
  }

  const handleDelete = async (id) => {
    if (!confirm('Delete this board and all its content?')) return
    await boardService.deleteBoard(id)
    setBoards(prev => prev.filter(b => b.id !== id))
  }

  if (loading) return <div className={styles.loading}>Loading your boards...</div>

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <div>
          <h1 className={styles.heading}>My Boards</h1>
          <p className={styles.subheading}>Organize your work across projects</p>
        </div>
        <button onClick={() => setShowForm(!showForm)} className="btn btn-primary">
          {showForm ? 'Cancel' : '+ New Board'}
        </button>
      </div>

      {error && <p className={styles.error}>{error}</p>}

      {showForm && (
        <form onSubmit={handleCreate} className={styles.form}>
          <input
            placeholder="Board title *"
            value={newBoard.title}
            onChange={e => setNewBoard(p => ({ ...p, title: e.target.value }))}
            required
          />
          <input
            placeholder="Description (optional)"
            value={newBoard.description}
            onChange={e => setNewBoard(p => ({ ...p, description: e.target.value }))}
          />
          <div className={styles.colors}>
            <span className={styles.colorLabel}>Color:</span>
            {BG_COLORS.map(color => (
              <button
                type="button"
                key={color}
                className={styles.colorBtn}
                style={{
                  background: color,
                  outline: newBoard.background_color === color ? '3px solid white' : 'none'
                }}
                onClick={() => setNewBoard(p => ({ ...p, background_color: color }))}
              />
            ))}
          </div>
          <button type="submit" className="btn btn-primary">Create Board</button>
        </form>
      )}

      {boards.length === 0 ? (
        <div className={styles.empty}>
          <p>No boards yet. Create your first one above!</p>
        </div>
      ) : (
        <div className={styles.grid}>
          {boards.map(board => (
            <BoardCard key={board.id} board={board} onDelete={handleDelete} />
          ))}
        </div>
      )}
    </div>
  )
}
