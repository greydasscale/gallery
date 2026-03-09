import { type ImageItem } from "../types/image"

interface Props {
  image: ImageItem
}

export default function ImageCard({ image }: Props) {
  return (
    <div className="relative group">
      <img src={image.url} className="w-full rounded-xl object-cover" />

      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end rounded-xl">
        <div className="flex items-center gap-2 p-3 text-white">
          <img src={image.avatar} className="w-7 h-7 rounded-full" />
          <span className="text-sm">{image.user}</span>
        </div>
      </div>
    </div>
  )
}