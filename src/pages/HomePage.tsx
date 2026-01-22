import { useMemo, useState, useEffect } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useBlogs } from '@/api/blogs'
import { BlogList } from '@/components/BlogList'
import { Pagination } from '@/components/Pagination'
import { FeaturedPosts } from '@/components/FeaturedPosts'
import { Statistics } from '@/components/Statistics'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Search, Filter, Star, BookOpen, ArrowUpDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { getFavorites } from '@/lib/storage'

export function HomePage() {
  const blogsQuery = useBlogs()
  const [searchParams, setSearchParams] = useSearchParams()
  const searchQuery = searchParams.get('search') || ''
  const categoryFilter = searchParams.get('category') || ''
  const sortBy = searchParams.get('sort') || 'date-desc'
  const favoritesOnly = searchParams.get('favorites') === 'true'
  const page = parseInt(searchParams.get('page') || '1', 10)

  const [searchValue, setSearchValue] = useState(searchQuery)
  const [favorites, setFavorites] = useState<number[]>([])

  const ITEMS_PER_PAGE = 6

  useEffect(() => {
    setFavorites(getFavorites())
  }, [])

  // Get all unique categories
  const allCategories = useMemo(() => {
    if (!blogsQuery.data) return []
    const categories = new Set<string>()
    blogsQuery.data.forEach((blog) => {
      blog.category.forEach((cat) => categories.add(cat))
    })
    return Array.from(categories).sort()
  }, [blogsQuery.data])

  // Filter and sort blogs
  const filteredAndSortedBlogs = useMemo(() => {
    if (!blogsQuery.data) return []

    let filtered = blogsQuery.data.filter((blog) => {
      const matchesSearch =
        !searchQuery ||
        blog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        blog.content.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesCategory =
        !categoryFilter || blog.category.some((cat) => cat === categoryFilter)

      const matchesFavorites = !favoritesOnly || favorites.includes(blog.id)

      return matchesSearch && matchesCategory && matchesFavorites
    })

    // Sort blogs
    filtered = [...filtered].sort((a, b) => {
      if (sortBy === 'date-desc') {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (sortBy === 'date-asc') {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (sortBy === 'title-asc') {
        return a.title.localeCompare(b.title)
      } else if (sortBy === 'title-desc') {
        return b.title.localeCompare(a.title)
      }
      return 0
    })

    return filtered
  }, [blogsQuery.data, searchQuery, categoryFilter, sortBy, favoritesOnly, favorites])

  // Paginate blogs
  const paginatedBlogs = useMemo(() => {
    const startIndex = (page - 1) * ITEMS_PER_PAGE
    const endIndex = startIndex + ITEMS_PER_PAGE
    return filteredAndSortedBlogs.slice(startIndex, endIndex)
  }, [filteredAndSortedBlogs, page])

  const totalPages = Math.ceil(filteredAndSortedBlogs.length / ITEMS_PER_PAGE)

  const stats = useMemo(() => {
    const total = blogsQuery.data?.length ?? 0
    const categories = new Set(
      blogsQuery.data?.flatMap((blog) => blog.category.map((c) => c.toLowerCase())) ?? [],
    )
    return { total, categories: categories.size }
  }, [blogsQuery.data])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    const params: Record<string, string> = {}
    if (searchValue) params.search = searchValue
    if (categoryFilter) params.category = categoryFilter
    if (sortBy !== 'date-desc') params.sort = sortBy
    if (favoritesOnly) params.favorites = 'true'
    setSearchParams(params)
  }

  const handleCategoryFilter = (category: string) => {
    const params: Record<string, string> = {}
    if (searchQuery) params.search = searchQuery
    if (category !== categoryFilter) params.category = category
    if (sortBy !== 'date-desc') params.sort = sortBy
    if (favoritesOnly) params.favorites = 'true'
    setSearchParams(params)
  }

  const handleSortChange = (newSort: string) => {
    const params: Record<string, string> = {}
    if (searchQuery) params.search = searchQuery
    if (categoryFilter) params.category = categoryFilter
    if (newSort !== 'date-desc') params.sort = newSort
    if (favoritesOnly) params.favorites = 'true'
    setSearchParams(params)
  }

  const handleFavoritesToggle = () => {
    const params: Record<string, string> = {}
    if (searchQuery) params.search = searchQuery
    if (categoryFilter) params.category = categoryFilter
    if (sortBy !== 'date-desc') params.sort = sortBy
    if (!favoritesOnly) params.favorites = 'true'
    setSearchParams(params)
  }

  const handlePageChange = (newPage: number) => {
    const params: Record<string, string> = {}
    if (searchQuery) params.search = searchQuery
    if (categoryFilter) params.category = categoryFilter
    if (sortBy !== 'date-desc') params.sort = sortBy
    if (favoritesOnly) params.favorites = 'true'
    if (newPage > 1) params.page = newPage.toString()
    setSearchParams(params)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const clearFilters = () => {
    setSearchParams({})
    setSearchValue('')
  }

  return (
    <div className="mx-auto max-w-6xl space-y-8 px-4 pb-12 pt-10">
      <header className="space-y-6">
        <div className="space-y-2">
          <h1 className="text-3xl font-bold text-slate-900 sm:text-4xl dark:text-white">
            Latest in Finance & AI
          </h1>
          <p className="max-w-2xl text-slate-600 dark:text-slate-300">
            Stay updated with the latest trends in finance, accounting, and career growth. Read, and
            publish your own articles.
          </p>
        </div>

        {/* Statistics Dashboard */}
        <Statistics />

        {/* Featured Posts */}
        <FeaturedPosts />
      </header>

      {/* Search and Filter Section */}
      <Card className="border-slate-200">
        <CardContent className="p-4">
          <div className="space-y-4">
            <form onSubmit={handleSearch} className="flex gap-2">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <Input
                  type="text"
                  placeholder="Search blogs by title, description, or content..."
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">Search</Button>
              {(searchQuery || categoryFilter) && (
                <Button type="button" variant="outline" onClick={clearFilters}>
                  Clear
                </Button>
              )}
            </form>

            {/* Sort and Filter Options */}
            <div className="flex flex-wrap items-center gap-3 text-sm">
              <div className="flex items-center gap-2">
                <ArrowUpDown className="h-4 w-4 text-slate-600" />
                <span className="font-medium text-slate-700">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => handleSortChange(e.target.value)}
                  className="px-3 py-1.5 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                >
                  <option value="date-desc">Newest First</option>
                  <option value="date-asc">Oldest First</option>
                  <option value="title-asc">Title A-Z</option>
                  <option value="title-desc">Title Z-A</option>
                </select>
              </div>
              <Button
                variant={favoritesOnly ? 'default' : 'outline'}
                size="sm"
                onClick={handleFavoritesToggle}
                className="gap-2"
              >
                <Star className={`h-4 w-4 ${favoritesOnly ? 'fill-yellow-400' : ''}`} />
                Favorites Only
              </Button>
            </div>

            {/* Category Filters */}
            {allCategories.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Filter className="h-4 w-4" />
                  <span className="font-medium">Filter by category:</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {allCategories.map((category) => (
                    <Button
                      key={category}
                      variant={categoryFilter === category ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => handleCategoryFilter(category)}
                      className="text-xs"
                    >
                      {category}
                    </Button>
                  ))}
                </div>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Results Count */}
      {(searchQuery || categoryFilter || favoritesOnly || sortBy !== 'date-desc') && (
        <div className="text-sm text-slate-600">
          Showing {paginatedBlogs.length} of {filteredAndSortedBlogs.length} blog
          {filteredAndSortedBlogs.length !== 1 ? 's' : ''}
          {searchQuery && ` matching "${searchQuery}"`}
          {categoryFilter && ` in category "${categoryFilter}"`}
          {favoritesOnly && ' (favorites only)'}
        </div>
      )}

      {/* Blog List */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h2 className="text-lg font-semibold text-slate-900">Articles</h2>
          {favorites.length > 0 && (
            <Link to="/reading-list">
              <Button variant="outline" size="sm" className="gap-2">
                <BookOpen className="h-4 w-4" />
                Reading List ({favorites.length})
              </Button>
            </Link>
          )}
        </div>
        <BlogList
          blogs={paginatedBlogs}
          isLoading={blogsQuery.isLoading}
          error={blogsQuery.error}
          selectedId={null}
          onSelect={() => {}}
        />
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={page}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* Empty State */}
      {!blogsQuery.isLoading && filteredAndSortedBlogs.length === 0 && (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-slate-600 mb-4">
              {favoritesOnly ? 'No favorite blogs found.' : 'No blogs found.'}
            </p>
            {!favoritesOnly && (
              <Link to="/create">
                <Button>Create Your First Blog</Button>
              </Link>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}