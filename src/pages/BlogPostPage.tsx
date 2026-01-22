import { useEffect, useMemo, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useBlog, useDeleteBlog } from '@/api/blogs'
import { Badge } from '@/components/ui/badge'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { Button } from '@/components/ui/button'
import { ReadingProgressBar } from '@/components/ReadingProgressBar'
import { RelatedPosts } from '@/components/RelatedPosts'
import {
  ArrowLeft,
  Edit,
  Trash2,
  Clock,
  Star,
  BookOpen,
  Download,
  Eye,
} from 'lucide-react'
import { SocialShare } from '@/components/SocialShare'
import {
  incrementViewCount,
  getViewCount,
  isFavorite,
  toggleFavorite,
  isInReadingList,
  toggleReadingList,
  exportToMarkdown,
} from '@/lib/storage'

export function BlogPostPage() {
  const { id } = useParams<{ id: string }>()
  const blogId = id ? Number(id) : null

  const { data, isLoading, error } = useBlog(blogId)
  const deleteBlog = useDeleteBlog()
  const navigate = useNavigate()

  const [isDeleting, setIsDeleting] = useState(false)
  const [isFav, setIsFav] = useState(false)
  const [inReadingList, setInReadingList] = useState(false)
  const [viewCount, setViewCount] = useState(0)

  /* ---------------- Init local state ---------------- */
  useEffect(() => {
    if (!blogId) return

    setViewCount(getViewCount(blogId))
    incrementViewCount(blogId)

    setIsFav(isFavorite(blogId))
    setInReadingList(isInReadingList(blogId))
  }, [blogId])

  /* ---------------- Derived values ---------------- */
  const formattedDate = useMemo(() => {
    if (!data?.date) return ''
    return new Intl.DateTimeFormat('en', {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    }).format(new Date(data.date))
  }, [data?.date])

  const readingTime = useMemo(() => {
    if (!data?.content) return '1 min read'
    const words = data.content.split(/\s+/).length
    return `${Math.ceil(words / 200)} min read`
  }, [data?.content])

  /* ---------------- Handlers ---------------- */
  const handleDelete = async () => {
    if (!blogId) return
    if (!window.confirm('Are you sure you want to delete this blog post?')) return

    setIsDeleting(true)
    try {
      await deleteBlog.mutateAsync(blogId)
      navigate('/')
    } finally {
      setIsDeleting(false)
    }
  }

  const handleToggleFavorite = () => {
    if (!blogId) return
    setIsFav(toggleFavorite(blogId))
  }

  const handleToggleReadingList = () => {
    if (!blogId) return
    setInReadingList(toggleReadingList(blogId))
  }

  const handleExportMarkdown = () => {
    if (data) exportToMarkdown(data)
  }

  /* ---------------- Loading ---------------- */
  if (isLoading) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-10">
        <Card>
          <Skeleton className="h-72 w-full" />
          <CardContent className="space-y-4 pt-6">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-8 w-2/3" />
            <Skeleton className="h-4 w-full" />
          </CardContent>
        </Card>
      </div>
    )
  }

  /* ---------------- Error ---------------- */
  if (error || !data) {
    return (
      <div className="mx-auto max-w-4xl px-4 pt-10">
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-red-600 mb-4">
              Failed to load blog
            </p>
            <Link to="/">
              <Button variant="outline">Back to Home</Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    )
  }

  /* ---------------- UI ---------------- */
  return (
    <>
      <ReadingProgressBar />

      <div className="mx-auto max-w-4xl px-4 pb-12 pt-10">
        {/* Back */}
        <div className="mb-6">
          <Link to="/">
            <Button variant="ghost" size="sm" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Back to Home
            </Button>
          </Link>
        </div>

        <Card className="overflow-hidden">
          {/* Cover */}
          {data.coverImage ? (
            <img
              src={data.coverImage}
              alt={data.title}
              className="h-80 w-full object-cover"
            />
          ) : (
            <div className="h-80 w-full bg-gradient-to-br from-indigo-100 via-purple-100 to-pink-100" />
          )}

          <CardHeader className="space-y-4">
            {/* Meta */}
            <div className="flex flex-wrap items-center gap-3 text-sm text-slate-600">
              <span>{formattedDate}</span>
              <span>•</span>
              <Clock className="h-3 w-3" />
              <span>{readingTime}</span>
              <span>•</span>
              <Eye className="h-3 w-3" />
              <span>{viewCount} views</span>
            </div>

            <CardTitle className="text-3xl">{data.title}</CardTitle>

            {/* Categories */}
            <div className="flex flex-wrap gap-2">
              {data.category.map(cat => (
                <Badge key={cat} variant="accent">
                  {cat}
                </Badge>
              ))}
            </div>

            {/* Actions */}
            <div className="flex flex-wrap gap-2 pt-3 border-t">
              <Button
                size="sm"
                variant={isFav ? 'default' : 'outline'}
                onClick={handleToggleFavorite}
                className="gap-2"
              >
                <Star className={isFav ? 'fill-white' : ''} />
                {isFav ? 'Favorited' : 'Favorite'}
              </Button>

              <Button
                size="sm"
                variant={inReadingList ? 'default' : 'outline'}
                onClick={handleToggleReadingList}
                className="gap-2"
              >
                <BookOpen />
                {inReadingList ? 'Saved' : 'Save for Later'}
              </Button>

              <Button
                size="sm"
                variant="outline"
                onClick={handleExportMarkdown}
                className="gap-2"
              >
                <Download />
                Export
              </Button>

              <Link to={`/edit/${blogId}`}>
                <Button size="sm" variant="outline" className="gap-2">
                  <Edit />
                  Edit
                </Button>
              </Link>

              <Button
                size="sm"
                variant="outline"
                onClick={handleDelete}
                disabled={isDeleting}
                className="gap-2 text-red-600"
              >
                <Trash2 />
                Delete
              </Button>
            </div>

            <SocialShare
              title={data.title}
              description={data.description}
              url={window.location.href}
            />
          </CardHeader>

          <CardContent className="space-y-6">
            <p className="text-lg text-slate-600">
              {data.description}
            </p>

            <div className="prose max-w-none whitespace-pre-wrap">
              {data.content}
            </div>
          </CardContent>
        </Card>

        <RelatedPosts currentBlog={data} />
      </div>
    </>
  )
}
