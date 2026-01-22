import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { useBlogs } from '@/api/blogs'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Badge } from './ui/badge'
import { Skeleton } from './ui/skeleton'
import { Star, TrendingUp, Eye } from 'lucide-react'
import { getViewCount } from '@/lib/storage'

export function FeaturedPosts() {
  const blogsQuery = useBlogs()

  const featuredPosts = useMemo(() => {
    if (!blogsQuery.data) return []

    // Get posts sorted by view count and recent date
    return [...blogsQuery.data]
      .map((blog) => ({
        ...blog,
        views: getViewCount(blog.id),
        dateNum: new Date(blog.date).getTime(),
      }))
      .sort((a, b) => {
        // Combine view count (60%) and recency (40%)
        const scoreA = a.views * 0.6 + (Date.now() - a.dateNum) / (1000 * 60 * 60 * 24) * 0.4
        const scoreB = b.views * 0.6 + (Date.now() - b.dateNum) / (1000 * 60 * 60 * 24) * 0.4
        return scoreB - scoreA
      })
      .slice(0, 3)
  }, [blogsQuery.data])

  if (blogsQuery.isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-3">
        {Array.from({ length: 3 }).map((_, idx) => (
          <Card key={idx} className="overflow-hidden">
            <Skeleton className="h-48 w-full" />
            <CardContent className="pt-4 space-y-2">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-6 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  if (featuredPosts.length === 0) return null

  return (
    <section className="space-y-4">
      <div className="flex items-center gap-2">
        <TrendingUp className="h-5 w-5 text-indigo-600" />
        <h2 className="text-2xl font-bold text-slate-900">Featured Posts</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-3">
        {featuredPosts.map((blog) => (
          <Link key={blog.id} to={`/blog/${blog.id}`}>
            <Card className="overflow-hidden border-slate-200 transition-all hover:border-indigo-300 hover:shadow-lg cursor-pointer group">
              {blog.coverImage ? (
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={blog.coverImage}
                    alt={blog.title}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  <div className="absolute top-2 right-2 flex items-center gap-1 px-2 py-1 bg-black/60 rounded-full text-white text-xs">
                    <Star className="h-3 w-3 fill-yellow-400" />
                    <span>Featured</span>
                  </div>
                </div>
              ) : (
                <div className="h-48 bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100" />
              )}
              <CardHeader>
                <div className="flex items-center gap-2 flex-wrap mb-2">
                  {blog.category.slice(0, 2).map((tag) => (
                    <Badge key={tag} variant="accent" className="text-xs uppercase">
                      {tag}
                    </Badge>
                  ))}
                </div>
                <CardTitle className="text-lg leading-tight line-clamp-2 group-hover:text-indigo-600 transition-colors">
                  {blog.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-slate-600 line-clamp-2 mb-3">{blog.description}</p>
                <div className="flex items-center gap-3 text-xs text-slate-500">
                  <div className="flex items-center gap-1">
                    <Eye className="h-3 w-3" />
                    <span>{blog.views} views</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </section>
  )
}