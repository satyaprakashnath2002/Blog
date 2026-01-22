import { useNavigate } from 'react-router-dom'
import { CreateBlogForm } from '@/components/CreateBlogForm'
import { type Blog } from '@/api/blogs'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Link } from 'react-router-dom'

export function CreatePage() {
  const navigate = useNavigate()

  const handleCreated = (blog: Blog) => {
    // Navigate to the newly created blog post
    navigate(`/blog/${blog.id}`)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-10">
      {/* Back Button */}
      <div className="mb-6">
        <Link to="/">
          <Button variant="ghost" size="sm" className="gap-2">
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Button>
        </Link>
      </div>

      <CreateBlogForm onCreated={handleCreated} />
    </div>
  )
}