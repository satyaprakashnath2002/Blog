import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useBlogs, type Blog } from '@/api/blogs'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { ArrowRight } from 'lucide-react'

type RelatedPostsProps = {
  currentBlog: Blog
  limit?: number
}

export function RelatedPosts({ currentBlog, limit = 3 }: RelatedPostsProps) {
  const blogsQuery = useBlogs()

  const relatedBlogs = useMemo(() => {
    if (!blogsQuery.data) return []

    return blogsQuery.data
      .filter((blog) => blog.id !== currentBlog.id)
      .filter((blog) => {
        // Check if blogs share at least one category
        return blog.category.some((cat) => currentBlog.category.includes(cat))
      })
      .slice(0, limit)
  }, [blogsQuery.data, currentBlog, limit])

  if (relatedBlogs.length === 0) return null

  return (
    <div className="mt-12 space-y-4">
      <h2 className="text-2xl font-bold text-slate-900">Related Posts</h2>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {relatedBlogs.map((blog) => (
          <Link key={blog.id} to={`/blog/${blog.id}`}>
            <Card className="border-slate-200 transition hover:border-indigo-300 hover:shadow-md cursor-pointer h-full">
              {blog.coverImage && (
                <img
                  src={blog.coverImage}
                  alt={blog.title}
                  className="h-32 w-full object-cover rounded-t-lg"
                />
              )}
              <CardHeader>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {blog.category.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="accent" className="text-xs uppercase">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-base leading-tight line-clamp-2">{blog.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 line-clamp-2">{blog.description}</p>
                <div className="flex items-center gap-1 text-xs text-indigo-600 mt-3 font-medium">
                  Read more <ArrowRight className="h-3 w-3" />
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}