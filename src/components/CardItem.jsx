import { useState } from 'react'
import '../assets/css/components/CardItem.css'

function CardItem({ title, description, imageSrc, imageAlt }) {
  const [liked, setLiked] = useState(false)
  const [note, setNote] = useState('')

  function handleLike() {
    setLiked((prev) => !prev)
  }

  function handleNoteChange(e) {
    setNote(e.target.value)
  }

  return (
    <article className="card">
      <img src={imageSrc} alt={imageAlt} className="card-image" />
      <div className="card-body">
        <h2 className="card-title">{title}</h2>
        <p className="card-description">{description}</p>
        <button
          type="button"
          className={`card-like-btn ${liked ? 'liked' : ''}`}
          onClick={handleLike}
        >
          {liked ? '❤️ Te gusta' : '🤍 Me gusta'}
        </button>
        <input
          type="text"
          className="card-input"
          placeholder="Escribe una nota..."
          value={note}
          onChange={handleNoteChange}
        />
        {note && <p className="card-note">Nota: {note}</p>}
      </div>
    </article>
  )
}

export default CardItem
