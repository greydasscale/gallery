import React from "react";

interface ImageItem {
  id: number;
  url: string;
  user: string;
  avatar: string;
}

const images: ImageItem[] = Array.from({ length: 10 }).map((_, i) => ({
  id: i,
  url: `https://picsum.photos/500/${600 + i}`,
  user: `User ${i + 1}`,
  avatar: `https://i.pravatar.cc/40?img=${i + 1}`,
}));

function ImageCard({ image }: { image: ImageItem }) {
  return (
    <div className="relative mb-5 break-inside-avoid group rounded-xl overflow-hidden cursor-pointer">
      <img
        src={image.url}
        alt={`Image by ${image.user}`}
        className="w-full object-cover rounded-xl"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition flex items-end rounded-xl">
        <div className="flex items-center gap-2 p-3 text-white">
          <img src={image.avatar} alt={image.user} className="w-7 h-7 rounded-full" />
          <span className="text-sm font-semibold">{image.user}</span>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Search Bar */}
      <div className="sticky top-0 bg-white shadow-sm p-4 z-50">
        <div className="max-w-6xl mx-auto relative">
          <input
            type="text"
            placeholder="Search images..."
            className="w-full pl-10 pr-4 py-2 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
          {/* Simple search icon as inline SVG */}
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
            xmlns="http://www.w3.org/2000/svg"
            height="18"
            width="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            viewBox="0 0 24 24"
          >
            <circle cx="11" cy="11" r="7" />
            <line x1="21" y1="21" x2="16.65" y2="16.65" />
          </svg>
        </div>
      </div>

      {/* Masonry Grid */}
      <main className="max-w-6xl mx-auto px-6 py-6">
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4">
          {images.map((img) => (
            <ImageCard key={img.id} image={img} />
          ))}
        </div>
      </main>

      {/* Floating Download Button */}
      <button
        className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-black text-white px-6 py-3 rounded-full shadow-lg hover:scale-105 transition-transform"
        aria-label="Download"
      >
        Download
      </button>
    </div>
  );
}