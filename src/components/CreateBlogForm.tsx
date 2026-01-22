import { FormEvent, useState } from 'react'
import { FileText, Tag, AlignLeft, Image as ImageIcon, Send, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react'

import { useCreateBlog, type Blog } from '@/api/blogs'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'

type CreateBlogFormProps = {
  onCreated?: (blog: Blog) => void
}

const defaultCover =
  'https://images.pexels.com/photos/669610/pexels-photo-669610.jpeg?auto=compress&cs=tinysrgb&w=1200'

export function CreateBlogForm({ onCreated }: CreateBlogFormProps) {
  const [title, setTitle] = useState('')
  const [categories, setCategories] = useState('Finance, Tech')
  const [description, setDescription] = useState('')
  const [content, setContent] = useState('')
  const [coverImage, setCoverImage] = useState(defaultCover)

  const mutation = useCreateBlog()

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!title || !description || !content) return

    const payload = {
      title,
      description,
      content,
      category: categories
        .split(',')
        .map((c) => c.trim())
        .filter(Boolean),
      coverImage: coverImage || defaultCover,
      date: new Date().toISOString(),
    }

    try {
      const created = await mutation.mutateAsync(payload)
      setTitle('')
      setDescription('')
      setContent('')
      setCategories('Finance, Tech')
      setCoverImage(defaultCover)
      onCreated?.(created)
    } catch {
      // error surfaced below
    }
  }

  return (
    <Card className="border-slate-200 overflow-hidden shadow-lg">
      {/* Gradient Header */}
      <div className="bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-600 p-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-sm">
            <FileText className="h-5 w-5 text-white" />
          </div>
          <div>
            <CardTitle className="text-white text-xl font-bold">Create New Blog</CardTitle>
            <p className="text-sm text-white/90 mt-0.5">
              Share your thoughts and insights with the community
            </p>
          </div>
        </div>
      </div>

      <CardContent className="p-6">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Title Field */}
          <div className="space-y-2">
            <Label htmlFor="title" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <FileText className="h-4 w-4 text-indigo-600" />
              Blog Title
            </Label>
            <Input
              id="title"
              placeholder="Enter a captivating title..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="h-11 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 transition-colors"
            />
          </div>

          {/* Categories Field */}
          <div className="space-y-2">
            <Label htmlFor="categories" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <Tag className="h-4 w-4 text-indigo-600" />
              Categories
            </Label>
            <Input
              id="categories"
              placeholder="Finance, Tech, Career (comma separated)"
              value={categories}
              onChange={(e) => setCategories(e.target.value)}
              className="h-11 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 transition-colors"
            />
            <p className="text-xs text-slate-500">Separate multiple categories with commas</p>
          </div>

          {/* Description Field */}
          <div className="space-y-2">
            <Label htmlFor="description" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <AlignLeft className="h-4 w-4 text-indigo-600" />
              Short Description
            </Label>
            <Textarea
              id="description"
              placeholder="Write a compelling summary that captures the essence of your blog..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
              className="min-h-[100px] border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 transition-colors resize-none"
            />
          </div>

          {/* Content Field */}
          <div className="space-y-2">
            <Label htmlFor="content" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <FileText className="h-4 w-4 text-indigo-600" />
              Full Content
            </Label>
            <Textarea
              id="content"
              placeholder="Write your blog content here. Share your insights, experiences, and knowledge..."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              required
              className="min-h-[180px] border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 transition-colors resize-none"
            />
          </div>

          {/* Cover Image Field with Preview */}
          <div className="space-y-2">
            <Label htmlFor="coverImage" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
              <ImageIcon className="h-4 w-4 text-indigo-600" />
              Cover Image URL
            </Label>
            <Input
              id="coverImage"
              placeholder="https://images.pexels.com/photos/..."
              value={coverImage}
              onChange={(e) => setCoverImage(e.target.value)}
              className="h-11 border-slate-300 focus:border-indigo-500 focus:ring-indigo-500/20 transition-colors"
            />
            {coverImage && (
              <div className="mt-3 rounded-lg overflow-hidden border border-slate-200 bg-slate-50">
                <img
                  src={coverImage}
                  alt="Cover preview"
                  className="w-full h-32 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement
                    target.style.display = 'none'
                  }}
                />
              </div>
            )}
          </div>

          {/* Error Message */}
          {mutation.error && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-red-50 border border-red-200">
              <AlertCircle className="h-5 w-5 text-red-600 flex-shrink-0" />
              <p className="text-sm text-red-700">
                Failed to create blog: {mutation.error.message}
              </p>
            </div>
          )}

          {/* Success Message */}
          {mutation.isSuccess && (
            <div className="flex items-center gap-2 p-3 rounded-lg bg-green-50 border border-green-200">
              <CheckCircle2 className="h-5 w-5 text-green-600 flex-shrink-0" />
              <p className="text-sm text-green-700 font-medium">Blog published successfully!</p>
            </div>
          )}

          {/* Submit Button */}
          <div className="flex items-center justify-between pt-2">
            <div className="text-xs text-slate-500">
              {title && description && content ? (
                <span className="text-green-600">Ready to publish</span>
              ) : (
                <span>Fill in all required fields to publish</span>
              )}
            </div>
            <Button
              type="submit"
              disabled={mutation.isPending || !title || !description || !content}
              className="h-11 px-6 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {mutation.isPending ? (
                <>
                  <Loader2 className="h-4 w-4 mr-2 animate-spin" />
                  Publishing...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4 mr-2" />
                  Publish Blog
                </>
              )}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
