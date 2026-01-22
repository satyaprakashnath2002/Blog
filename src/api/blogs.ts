import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'

export type Blog = {
  id: number
  title: string
  category: string[]
  description: string
  date: string
  coverImage?: string
  content: string
}

const API_BASE = import.meta.env.VITE_API_URL ?? 'http://localhost:3001'

async function fetchJSON<T>(url: string, init?: RequestInit): Promise<T> {
  try {
    const res = await fetch(url, {
      headers: { 'Content-Type': 'application/json' },
      ...init,
    })

    if (!res.ok) {
      const message = await res.text()
      throw new Error(message || `Request failed with status ${res.status}`)
    }

    return res.json()
  } catch (error) {
    if (error instanceof TypeError && error.message.includes('fetch')) {
      throw new Error(
        `Unable to connect to server at ${url}. Make sure the JSON server is running on port 3001 (run: npm run server)`
      )
    }
    throw error
  }
}

export function useBlogs() {
  return useQuery<Blog[]>({
    queryKey: ['blogs'],
    queryFn: () => fetchJSON<Blog[]>(`${API_BASE}/blogs`),
  })
}

export function useBlog(id?: number | null) {
  return useQuery<Blog>({
    queryKey: ['blogs', id],
    queryFn: () => fetchJSON<Blog>(`${API_BASE}/blogs/${id}`),
    enabled: Boolean(id),
  })
}

export type CreateBlogInput = Omit<Blog, 'id'>

export function useCreateBlog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (data: CreateBlogInput) =>
      fetchJSON<Blog>(`${API_BASE}/blogs`, {
        method: 'POST',
        body: JSON.stringify(data),
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}

export function useUpdateBlog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: Partial<CreateBlogInput> }) =>
      fetchJSON<Blog>(`${API_BASE}/blogs/${id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      }),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
      queryClient.invalidateQueries({ queryKey: ['blogs', variables.id] })
    },
  })
}

export function useDeleteBlog() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: (id: number) =>
      fetchJSON<void>(`${API_BASE}/blogs/${id}`, {
        method: 'DELETE',
      }),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['blogs'] })
    },
  })
}
