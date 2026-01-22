import { useMemo } from 'react'
import { useBlogs } from '@/api/blogs'
import { Card, CardContent } from './ui/card'
import { FileText, Tag, Eye, TrendingUp } from 'lucide-react'
import { getViewCount } from '@/lib/storage'

export function Statistics() {
  const blogsQuery = useBlogs()

  const stats = useMemo(() => {
    if (!blogsQuery.data) {
      return { total: 0, categories: 0, totalViews: 0, avgViews: 0 }
    }

    const total = blogsQuery.data.length
    const categories = new Set(
      blogsQuery.data.flatMap((blog) => blog.category.map((c) => c.toLowerCase())),
    ).size
    const totalViews = blogsQuery.data.reduce((sum, blog) => sum + getViewCount(blog.id), 0)
    const avgViews = total > 0 ? Math.round(totalViews / total) : 0

    return { total, categories, totalViews, avgViews }
  }, [blogsQuery.data])

  if (blogsQuery.isLoading) {
    return (
      <div className="grid gap-4 md:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <Card key={idx}>
            <CardContent className="pt-6">
              <div className="h-16 bg-slate-100 animate-pulse rounded" />
            </CardContent>
          </Card>
        ))}
      </div>
    )
  }

  const statItems = [
    {
      label: 'Total Articles',
      value: stats.total,
      icon: FileText,
      color: 'text-blue-600 bg-blue-50',
    },
    {
      label: 'Categories',
      value: stats.categories,
      icon: Tag,
      color: 'text-purple-600 bg-purple-50',
    },
    {
      label: 'Total Views',
      value: stats.totalViews.toLocaleString(),
      icon: Eye,
      color: 'text-green-600 bg-green-50',
    },
    {
      label: 'Avg Views',
      value: stats.avgViews,
      icon: TrendingUp,
      color: 'text-orange-600 bg-orange-50',
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-4">
      {statItems.map((item) => {
        const Icon = item.icon
        return (
          <Card key={item.label} className="border-slate-200 hover:shadow-md transition-shadow">
            <CardContent className="pt-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-slate-600 mb-1">{item.label}</p>
                  <p className="text-2xl font-bold text-slate-900">{item.value}</p>
                </div>
                <div className={`p-3 rounded-lg ${item.color}`}>
                  <Icon className="h-6 w-6" />
                </div>
              </div>
            </CardContent>
          </Card>
        )
      })}
    </div>
  )
}