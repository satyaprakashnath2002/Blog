import { Facebook, Twitter, Linkedin, Link2, Mail } from 'lucide-react'
import { Button } from './ui/button'

type SocialShareProps = {
  title: string
  description: string
  url: string
}

export function SocialShare({ title, description, url }: SocialShareProps) {
  const encodedUrl = encodeURIComponent(url)
  const encodedTitle = encodeURIComponent(title)
  const encodedDescription = encodeURIComponent(description)

  const shareLinks = {
    twitter: `https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`,
    facebook: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    linkedin: `https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`,
    email: `mailto:?subject=${encodedTitle}&body=${encodedDescription}%0A%0A${url}`,
  }

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(url)
      // You could add a toast notification here
      alert('Link copied to clipboard!')
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-sm font-medium text-slate-700 mr-2">Share:</span>
      <Button
        variant="outline"
        size="sm"
        asChild
        className="gap-2 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600"
      >
        <a href={shareLinks.facebook} target="_blank" rel="noopener noreferrer" aria-label="Share on Facebook">
          <Facebook className="h-4 w-4" />
          <span className="hidden sm:inline">Facebook</span>
        </a>
      </Button>
      <Button
        variant="outline"
        size="sm"
        asChild
        className="gap-2 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600"
      >
        <a href={shareLinks.twitter} target="_blank" rel="noopener noreferrer" aria-label="Share on Twitter">
          <Twitter className="h-4 w-4" />
          <span className="hidden sm:inline">Twitter</span>
        </a>
      </Button>
      <Button
        variant="outline"
        size="sm"
        asChild
        className="gap-2 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600"
      >
        <a href={shareLinks.linkedin} target="_blank" rel="noopener noreferrer" aria-label="Share on LinkedIn">
          <Linkedin className="h-4 w-4" />
          <span className="hidden sm:inline">LinkedIn</span>
        </a>
      </Button>
      <Button
        variant="outline"
        size="sm"
        asChild
        className="gap-2 hover:bg-blue-50 hover:border-blue-300 hover:text-blue-600"
      >
        <a href={shareLinks.email} aria-label="Share via Email">
          <Mail className="h-4 w-4" />
          <span className="hidden sm:inline">Email</span>
        </a>
      </Button>
      <Button
        variant="outline"
        size="sm"
        onClick={copyToClipboard}
        className="gap-2 hover:bg-slate-50"
      >
        <Link2 className="h-4 w-4" />
        <span className="hidden sm:inline">Copy Link</span>
      </Button>
    </div>
  )
}