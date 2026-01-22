import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { useBlogs } from "@/api/blogs";
import {
  getReadingList,
  removeFromReadingList,
  READING_LIST_EVENT,
} from "@/lib/storage";

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

export function ReadingListPage() {
  const { data: blogs, isLoading } = useBlogs();
  const [readingIds, setReadingIds] = useState<number[]>([]);

  const loadReadingList = () => {
    setReadingIds(getReadingList());
  };

  useEffect(() => {
    loadReadingList();
    window.addEventListener(READING_LIST_EVENT, loadReadingList);
    return () =>
      window.removeEventListener(READING_LIST_EVENT, loadReadingList);
  }, []);

  const readingBlogs =
    blogs?.filter((blog) => readingIds.includes(Number(blog.id))) ?? [];

  const handleRemove = (id: number) => {
    removeFromReadingList(id);
    loadReadingList();
  };

  if (isLoading) {
    return (
      <div className="max-w-5xl mx-auto px-4 py-8 space-y-4">
        <Skeleton className="h-8 w-1/3" />
        <Skeleton className="h-40 w-full" />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-6">📚 Reading List</h1>

      {readingBlogs.length === 0 ? (
        <p className="text-slate-500">Your reading list is empty.</p>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {readingBlogs.map((blog) => (
            <Card key={blog.id}>
              <CardHeader>
                <CardTitle>{blog.title}</CardTitle>
              </CardHeader>

              <CardContent className="space-y-3">
                <p className="text-slate-600">{blog.description}</p>

                <div className="flex justify-between">
                  <Link to={`/blog/${blog.id}`}>
                    <Button variant="outline" size="sm">
                      Read
                    </Button>
                  </Link>

                  <Button
                    variant="destructive"
                    size="sm"
                    onClick={() => handleRemove(Number(blog.id))}
                  >
                    Remove
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}
    </div>
  );
}
