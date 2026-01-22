import { useMemo } from 'react'

import { useBlog } from '@/api/blogs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'

type BlogDetailProps = {
  blogId: number | null
}

export function BlogDetail({ blogId }: BlogDetailProps) {
  const { data, isLoading, error } = useBlog(blogId)

  const formattedDate = useMemo(() => {
    if (!data?.date) return ''
    return new Intl.DateTimeFormat('en', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(data.date))
  }, [data?.date])

  if (!blogId) {
    return (
      <Card className="h-full">
        <CardContent className="flex h-full items-center justify-center text-sm text-slate-500">
          Select a blog to view its details.
        </CardContent>
      </Card>
    )
  }

  if (isLoading) {
    return (
      <Card className="overflow-hidden">
        <Skeleton className="h-48 w-full rounded-none" />
        <CardContent className="space-y-3 pt-6">
          <Skeleton className="h-6 w-1/3" />
          <Skeleton className="h-8 w-2/3" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-11/12" />
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardContent className="py-6">
          <p className="text-sm text-red-600">Failed to load blog: {error.message}</p>
        </CardContent>
      </Card>
    )
  }

  if (!data) return null

  return (
    <Card className="overflow-hidden">
      {data.coverImage ? (
        <img
          src={data.coverImage}
          alt={data.title}
          className="h-56 w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="h-56 w-full bg-gradient-to-br from-slate-100 to-slate-200" />
      )}

      <CardHeader className="space-y-3">
        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-500">
          <span>{formattedDate}</span>
          <span className="text-slate-300">•</span>
          <span>{data.category.join(' / ')}</span>
        </div>
        <CardTitle className="text-2xl leading-tight">{data.title}</CardTitle>
        <div className="flex flex-wrap gap-2">
          {data.category.map((tag) => (
            <Badge key={tag} variant="accent" className="uppercase">
              {tag}
            </Badge>
          ))}
        </div>
      </CardHeader>

      <CardContent className="space-y-4 text-slate-700">
        <p className="text-base text-slate-600">{data.description}</p>
        <p className="leading-relaxed">{data.content}</p>
      </CardContent>
    </Card>
  )
}
