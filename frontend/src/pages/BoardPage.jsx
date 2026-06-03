import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { boardService } from '../services/boardService'
import Column from '../components/Column/Column'
import styles from './BoardPage.module.css'

export default function BoardPage() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [board, setBoard] = useState(null)
  const [loading, setLoading] = useState(true)
  const [newListTitle, setNewListTitle] = useState('')
  const [isAddingList, setIsAddingList] = useState(false)

  useEffect(() => {
    loadBoard()
  }, [id])

  const loadBoard = async () => {
    try {
      const data = await boardService.getBoard(id)
      setBoard(data)
    } catch {
      navigate('/')
    } finally {
      setLoading(false)
    }
  }

  const handleAddList = async () => {
    if (!newListTitle.trim()) return
    const newList = await boardService.createList(id, newListTitle.trim())
    setBoard(prev => ({ ...prev, lists: [...prev.lists, { ...newList, cards: [] }] }))
    setNewListTitle('')
    setIsAddingList(false)
  }

  const handleDeleteList = async (listId) => {
    if (!confirm('Delete this list and all its cards?')) return
    await boardService.deleteList(id, listId)
    setBoard(prev => ({ ...prev, lists: prev.lists.filter(l => l.id !== listId) }))
  }

  const handleAddCard = async (listId, cardData) => {
    const newCard = await boardService.createCard(listId, cardData)
    setBoard(prev => ({
      ...prev,
      lists: prev.lists.map(l =>
        l.id === listId ? { ...l, cards: [...l.cards, newCard] } : l
      )
    }))
  }

  const handleDeleteCard = async (listId, cardId) => {
    await boardService.deleteCard(listId, cardId)
    setBoard(prev => ({
      ...prev,
      lists: prev.lists.map(l =>
        l.id === listId ? { ...l, cards: l.cards.filter(c => c.id !== cardId) } : l
      )
    }))
  }

  const handleUpdateCard = async (listId, cardId, updates) => {
    const updated = await boardService.updateCard(listId, cardId, updates)
    setBoard(prev => ({
      ...prev,
      lists: prev.lists.map(l =>
        l.id === listId
          ? { ...l, cards: l.cards.map(c => (c.id === cardId ? updated : c)) }
          : l
      )
    }))
  }

  if (loading) return <div className={styles.loading}>Loading board...</div>

  return (
    <div className={styles.page} style={{ '--board-bg': board.background_color }}>
      <div className={styles.topBar}>
        <button onClick={() => navigate('/')} className="btn btn-ghost" style={{ fontSize: 13 }}>
          ← All Boards
        </button>
        <h1 className={styles.title}>{board.title}</h1>
      </div>

      <div className={styles.board}>
        {board.lists.map(list => (
          <Column
            key={list.id}
            list={list}
            onAddCard={handleAddCard}
            onDeleteCard={handleDeleteCard}
            onDeleteList={handleDeleteList}
            onUpdateCard={handleUpdateCard}
          />
        ))}

        {/* Add new list */}
        {isAddingList ? (
          <div className={styles.newListForm}>
            <input
              autoFocus
              placeholder="List title..."
              value={newListTitle}
              onChange={e => setNewListTitle(e.target.value)}
              onKeyDown={e => {
                if (e.key === 'Enter') handleAddList()
                if (e.key === 'Escape') setIsAddingList(false)
              }}
            />
            <div className={styles.newListActions}>
              <button onClick={handleAddList} className="btn btn-primary" style={{ fontSize: 13 }}>Add List</button>
              <button onClick={() => setIsAddingList(false)} className="btn btn-ghost" style={{ fontSize: 13 }}>Cancel</button>
            </div>
          </div>
        ) : (
          <button className={styles.addListBtn} onClick={() => setIsAddingList(true)}>
            + Add List
          </button>
        )}
      </div>
    </div>
  )
}
