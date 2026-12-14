import { Routes, Route, Link, useParams, useSearchParams } from 'react-router'
import BookCard from './components/BookCard'

const books = [
  { id: 'BK01', title: 'The Secret Garden', author: 'Frances Hodgson Burnett', genre: 'Fiction', availability: 'Available' },
  { id: 'BK02', title: 'A Brief History of Time', author: 'Stephen Hawking', genre: 'Science', availability: 'On loan' },
  { id: 'BK03', title: 'The Time Machine', author: 'H. G. Wells', genre: 'Fiction', availability: 'Available' },
  { id: 'BK04', title: 'Cosmos', author: 'Carl Sagan', genre: 'Science', availability: 'Available' },
]

function Home() {
  return (
    <>
      <h1>Welcome to the Book Library</h1>
      <Link to="/books">Go to the catalog</Link>
    </>
  )
}

function Catalog() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <>
      <h1>Book Catalog</h1>
      <nav>
        <Link to="/books?genre=fiction">Fiction</Link>{' | '}
        <Link to="/books?genre=science">Science</Link>
      </nav>
      {genre && <p>Selected genre: {genre}</p>}
      {books.map((book) => (
        <BookCard
          key={book.id}
          title={book.title}
          author={book.author}
          genre={book.genre}
          availability={book.availability}
          url={`/books/${book.id}`}
        />
      ))}
    </>
  )
}

function BookDetail() {
  const { id } = useParams()

  return (
    <>
      <h1>Book ID: {id}</h1>
      <Link to="/books">Back to catalog</Link>
    </>
  )
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/books">
        <Route index element={<Catalog />} />
        <Route path=":id" element={<BookDetail />} />
      </Route>
    </Routes>
  )
}

export default App