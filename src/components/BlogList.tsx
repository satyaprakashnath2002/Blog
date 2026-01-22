import { Link } from 'react-router-dom'
import type { Blog } from '@/api/blogs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

type BlogListProps = {
  blogs?: Blog[]
  isLoading: boolean
  error?: Error | null
  selectedId?: number | null
  onSelect?: (id: number) => void
}

export function BlogList({
  blogs,
  isLoading,
  error,
  selectedId,
  onSelect,
}: BlogListProps) {
  if (isLoading) {
    return (
      <div className="space-y-3">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Card key={idx} className="border-slate-200">
            <CardContent className="space-y-3 pt-4">
              <Skeleton className="h-4 w-24 rounded-full" />
              <Skeleton className="h-5 w-3/4" />
              <Skeleton className="h-4 w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-6">
          <p className="text-sm text-red-600">Failed to load blogs: {error.message}</p>
        </CardContent>
      </Card>
    )
  }

  if (!blogs?.length) {
    return (
      <Card>
        <CardContent className="py-6">
          <p className="text-sm text-slate-600">No blogs available yet.</p>
        </CardContent>
      </Card>
    )
  }

  return (
    <div className="space-y-3">
      {blogs.map((blog) => {
        const content = (
          <Card
            className="border-slate-200 transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md cursor-pointer"
          >
            <CardHeader className="gap-2">
              <div className="flex items-center gap-2">
                {blog.category.map((tag) => (
                  <Badge key={tag} variant="accent" className="uppercase">
                    {tag}
                  </Badge>
                ))}
              </div>
              <CardTitle className="leading-tight">{blog.title}</CardTitle>
            </CardHeader>
            <CardContent className="pt-0 pb-5 text-sm text-slate-600">
              {blog.description}
            </CardContent>
          </Card>
        )

        if (onSelect) {
          return (
            <div
              key={blog.id}
              onClick={() => onSelect(blog.id)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault()
                  onSelect(blog.id)
                }
              }}
            >
              {content}
            </div>
          )
        }

        return (
          <Link key={blog.id} to={`/blog/${blog.id}`}>
            {content}
          </Link>
        )
      })}
    </div>
  )
}
