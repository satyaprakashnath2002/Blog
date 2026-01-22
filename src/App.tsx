import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Navigation } from '@/components/Navigation'
import { BackToTop } from '@/components/BackToTop'
import { HomePage } from '@/pages/HomePage'
import { BlogPostPage } from '@/pages/BlogPostPage'
import { CreatePage } from '@/pages/CreatePage'
import { EditPage } from '@/pages/EditPage'
import { ReadingListPage } from '@/pages/ReadingListPage'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-200">
        <Navigation />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/blog/:id" element={<BlogPostPage />} />
          <Route path="/create" element={<CreatePage />} />
          <Route path="/edit/:id" element={<EditPage />} />
          <Route path="/reading-list" element={<ReadingListPage />} />
        </Routes>
        <BackToTop />
      </div>
    </BrowserRouter>
  )
}

export default App
