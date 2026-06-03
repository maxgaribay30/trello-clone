import { useState } from 'react'
import styles from './TaskCard.module.css'

const LABEL_COLORS = ['#f05b5b', '#f0a95b', '#f0d65b', '#4caf87', '#5b8af0', '#a05bf0']

export default function TaskCard({ card, onDelete, onUpdate }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(card.title)

  const handleSave = async () => {
    if (title.trim() && title !== card.title) {
      await onUpdate({ title: title.trim() })
    }
    setIsEditing(false)
  }

  return (
    <div className={styles.card}>
      {card.label_color && (
        <div className={styles.label} style={{ background: card.label_color }} />
      )}

      {isEditing ? (
        <textarea
          autoFocus
          value={title}
          onChange={e => setTitle(e.target.value)}
          onBlur={handleSave}
          onKeyDown={e => {
            if (e.key === 'Enter') { e.preventDefault(); handleSave() }
            if (e.key === 'Escape') { setTitle(card.title); setIsEditing(false) }
          }}
          className={styles.editInput}
          rows={2}
        />
      ) : (
        <p className={styles.title} onDoubleClick={() => setIsEditing(true)}>
          {card.title}
        </p>
      )}

      {card.description && (
        <p className={styles.description}>{card.description}</p>
      )}

      <div className={styles.footer}>
        <div className={styles.labels}>
          {LABEL_COLORS.map(color => (
            <button
              key={color}
              className={styles.colorDot}
              style={{ background: color, outline: card.label_color === color ? `2px solid ${color}` : 'none' }}
              onClick={() => onUpdate({ label_color: card.label_color === color ? null : color })}
              title="Set label color"
            />
          ))}
        </div>
        <button onClick={onDelete} className={styles.deleteBtn} title="Delete card">✕</button>
      </div>
    </div>
  )
}
