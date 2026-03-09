import { images } from "../data/images"
import ImageCard from "./ImageCard"

export default function MasonryGrid() {
  return (
    <div className="max-w-7xl mx-auto px-6 py-6">
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5">
        {images.map((img) => (
          <div key={img.id} className="mb-5 break-inside-avoid">
            <ImageCard image={img} />
          </div>
        ))}
      </div>
    </div>
  )
}