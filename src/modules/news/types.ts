/** Backend: apps/main/api/v1/serializers.py */

export interface BlogCategory {
  id: number
  title: string | null
}

export interface News {
  id: number
  title: string | null
  image: string | null
  category: BlogCategory | null
  description: string | null
  created_at: string
}
