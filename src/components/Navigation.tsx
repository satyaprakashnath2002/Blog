import { Link, useNavigate, useLocation } from 'react-router-dom'
import { Home, Plus, Search, Menu, X, BookOpen } from 'lucide-react'
import { useState, useEffect } from 'react'
import { Badge } from './ui/badge'
import { Button } from './ui/button'
import { Input } from './ui/input'
import { ThemeToggle } from './ThemeToggle'
import { getReadingList } from '@/lib/storage'

type NavigationProps = {
  onSearch?: (query: string) => void
  searchQuery?: string
}

export function Navigation({ onSearch, searchQuery = '' }: NavigationProps) {
  const location = useLocation()
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [readingListCount, setReadingListCount] = useState(0)

  // Update search value when URL changes
  useEffect(() => {
    const params = new URLSearchParams(location.search)
    const searchParam = params.get('search') || ''
    setSearchValue(searchParam)
    setReadingListCount(getReadingList().length)
  }, [location.search])

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (onSearch) {
      onSearch(searchValue)
    } else {
      if (searchValue) {
        navigate(`/?search=${encodeURIComponent(searchValue)}`)
      } else {
        navigate('/')
      }
    }
  }

  const isActive = (path: string) => location.pathname === path

  return (
    <nav className="sticky top-0 z-50 border-b border-slate-200 bg-white/80 backdrop-blur-sm shadow-sm">
      <div className="mx-auto max-w-6xl px-4">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <Badge variant="accent" className="text-xs uppercase">
              CA Monk Blog
            </Badge>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6 flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10 h-9 w-full"
              />
            </form>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/">
              <Button
                variant={isActive('/') ? 'default' : 'ghost'}
                size="sm"
                className="flex items-center gap-2"
              >
                <Home className="h-4 w-4" />
                Home
              </Button>
            </Link>
            <Link to="/reading-list">
              <Button
                variant={isActive('/reading-list') ? 'default' : 'ghost'}
                size="sm"
                className="flex items-center gap-2 relative"
              >
                <BookOpen className="h-4 w-4" />
                Reading List
                {readingListCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">
                    {readingListCount}
                  </span>
                )}
              </Button>
            </Link>
            <Link to="/create">
              <Button
                variant={isActive('/create') ? 'default' : 'ghost'}
                size="sm"
                className="flex items-center gap-2"
              >
                <Plus className="h-4 w-4" />
                Create
              </Button>
            </Link>
            <ThemeToggle />
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2 text-slate-600 hover:text-slate-900"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-3">
            <form onSubmit={handleSearch} className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <Input
                type="text"
                placeholder="Search blogs..."
                value={searchValue}
                onChange={(e) => setSearchValue(e.target.value)}
                className="pl-10 h-9 w-full"
              />
            </form>
            <div className="flex flex-col gap-2">
              <Link to="/" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  variant={isActive('/') ? 'default' : 'outline'}
                  className="w-full justify-start"
                  size="sm"
                >
                  <Home className="h-4 w-4 mr-2" />
                  Home
                </Button>
              </Link>
              <Link to="/reading-list" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  variant={isActive('/reading-list') ? 'default' : 'outline'}
                  className="w-full justify-start relative"
                  size="sm"
                >
                  <BookOpen className="h-4 w-4 mr-2" />
                  Reading List
                  {readingListCount > 0 && (
                    <span className="ml-auto h-5 w-5 rounded-full bg-indigo-600 text-white text-xs flex items-center justify-center">
                      {readingListCount}
                    </span>
                  )}
                </Button>
              </Link>
              <Link to="/create" onClick={() => setMobileMenuOpen(false)}>
                <Button
                  variant={isActive('/create') ? 'default' : 'outline'}
                  className="w-full justify-start"
                  size="sm"
                >
                  <Plus className="h-4 w-4 mr-2" />
                  Create Blog
                </Button>
              </Link>
              <div className="pt-2 border-t border-slate-200">
                <ThemeToggle />
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}