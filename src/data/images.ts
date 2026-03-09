import { type ImageItem } from "../types/image"

export const images: ImageItem[] = Array.from({ length: 20 }).map((_, i) => ({
  id: i,
  url: `https://picsum.photos/500/${600 + i}`,
  user: `User ${i + 1}`,
  avatar: `https://i.pravatar.cc/40?img=${i + 1}`
}))