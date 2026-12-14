import { Link } from 'react-router'

function BookCard({ title, author, genre, availability, url }) {
  return (
    <div className="card">
      <h2>{title}</h2>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </div>
  )
}

export default BookCard