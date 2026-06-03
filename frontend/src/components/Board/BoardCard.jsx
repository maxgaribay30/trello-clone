import { Link } from 'react-router-dom'
import styles from './BoardCard.module.css'

export default function BoardCard({ board, onDelete }) {
  return (
    <div className={styles.card} style={{ '--board-color': board.background_color }}>
      <div className={styles.header} />
      <div className={styles.body}>
        <h3 className={styles.title}>{board.title}</h3>
        {board.description && (
          <p className={styles.description}>{board.description}</p>
        )}
        <div className={styles.footer}>
          <Link to={`/board/${board.id}`} className="btn btn-primary" style={{ fontSize: 13 }}>
            Open Board →
          </Link>
          <button
            onClick={() => onDelete(board.id)}
            className="btn btn-danger"
            style={{ fontSize: 13 }}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}
