import { Navigate, Route, Routes } from 'react-router-dom'
import './App.css'
import HomePage from './pages/HomePage'
import UpdateDetailPage from './pages/UpdateDetailPage'
import { BookmarksProvider } from './context/BookmarksProvider'
import { UpdatesProvider } from './context/UpdatesProvider'
import AddUpdatePage from './pages/AddUpdatePage'
import EditUpdatePage from './pages/EditUpdatePage'

function App() {
  return (
    <UpdatesProvider>
      <BookmarksProvider>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/add" element={<AddUpdatePage />} />
          <Route path="/edit/:id" element={<EditUpdatePage />} />
          <Route path="/update/:id" element={<UpdateDetailPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </BookmarksProvider>
    </UpdatesProvider>
  )
}

export default App
