import { useState } from 'react'
import TaskCard from '../Card/TaskCard'
import styles from './Column.module.css'

export default function Column({ list, onAddCard, onDeleteCard, onDeleteList, onUpdateCard }) {
  const [newCardTitle, setNewCardTitle] = useState('')
  const [isAdding, setIsAdding] = useState(false)

  const handleAddCard = async () => {
    if (!newCardTitle.trim()) return
    await onAddCard(list.id, { title: newCardTitle.trim() })
    setNewCardTitle('')
    setIsAdding(false)
  }

  return (
    <div className={styles.column}>
      <div className={styles.header}>
        <h3 className={styles.title}>{list.title}</h3>
        <span className={styles.count}>{list.cards?.length || 0}</span>
        <button
          onClick={() => onDeleteList(list.id)}
          className={styles.deleteBtn}
          title="Delete list"
        >
          ✕
        </button>
      </div>

      <div className={styles.cards}>
        {list.cards?.map(card => (
          <TaskCard
            key={card.id}
            card={card}
            onDelete={() => onDeleteCard(list.id, card.id)}
            onUpdate={(updates) => onUpdateCard(list.id, card.id, updates)}
          />
        ))}
      </div>

      {isAdding ? (
        <div className={styles.addForm}>
          <input
            autoFocus
            value={newCardTitle}
            onChange={e => setNewCardTitle(e.target.value)}
            placeholder="Card title..."
            onKeyDown={e => {
              if (e.key === 'Enter') handleAddCard()
              if (e.key === 'Escape') setIsAdding(false)
            }}
          />
          <div className={styles.addActions}>
            <button onClick={handleAddCard} className="btn btn-primary" style={{ fontSize: 13 }}>
              Add
            </button>
            <button onClick={() => setIsAdding(false)} className="btn btn-ghost" style={{ fontSize: 13 }}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button className={styles.addCardBtn} onClick={() => setIsAdding(true)}>
          + Add a card
        </button>
      )}
    </div>
  )
}
