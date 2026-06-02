export default function ImageGallery({ images }) {
  return (
    <div>
      <div className="h-96 bg-gray-200 rounded-lg" />
      <div className="flex gap-2 mt-4">
        {images?.map((img, i) => (
          <div key={i} className="w-20 h-20 bg-gray-200 rounded" />
        ))}
      </div>
    </div>
  );
}
