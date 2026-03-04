import { useState, useEffect } from 'react'

export default function TravelPhotoModal({ place, onClose }) {
  const [currentPhotoIndex, setCurrentPhotoIndex] = useState(0)

  // Close on escape key
  useEffect(() => {
    const handleEsc = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleEsc)
    return () => window.removeEventListener('keydown', handleEsc)
  }, [onClose])

  // Prevent body scroll when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = 'unset'
    }
  }, [])

  const hasPhotos = place.photos && place.photos.length > 0
  const currentPhoto = hasPhotos ? place.photos[currentPhotoIndex] : null

  const nextPhoto = () => {
    if (hasPhotos) {
      setCurrentPhotoIndex((prev) => (prev + 1) % place.photos.length)
    }
  }

  const prevPhoto = () => {
    if (hasPhotos) {
      setCurrentPhotoIndex((prev) => (prev - 1 + place.photos.length) % place.photos.length)
    }
  }

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80"
      onClick={onClose}
    >
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
          aria-label="Close"
        >
          <i className="fa-solid fa-xmark text-xl"></i>
        </button>

        {/* Photo Section */}
        {hasPhotos ? (
          <div className="relative aspect-video bg-gray-900">
            <img
              src={currentPhoto.src}
              alt={currentPhoto.alt || `${place.city} photo`}
              className="w-full h-full object-cover"
            />
            
            {/* Photo navigation */}
            {place.photos.length > 1 && (
              <>
                <button
                  onClick={prevPhoto}
                  className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                  aria-label="Previous photo"
                >
                  <i className="fa-solid fa-chevron-left"></i>
                </button>
                <button
                  onClick={nextPhoto}
                  className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 bg-black/50 hover:bg-black/70 text-white rounded-full flex items-center justify-center transition-colors"
                  aria-label="Next photo"
                >
                  <i className="fa-solid fa-chevron-right"></i>
                </button>
                
                {/* Photo counter */}
                <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3 py-1 bg-black/50 text-white text-sm rounded-full">
                  {currentPhotoIndex + 1} / {place.photos.length}
                </div>
              </>
            )}

            {/* Caption */}
            {currentPhoto.caption && (
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 to-transparent">
                <p className="text-white text-sm">{currentPhoto.caption}</p>
              </div>
            )}
          </div>
        ) : (
          /* Placeholder when no photos */
          <div className="aspect-video bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center">
            <div className="text-center text-white">
              <i className="fa-solid fa-camera text-6xl mb-4 opacity-50"></i>
              <p className="text-lg opacity-75">No photos yet</p>
            </div>
          </div>
        )}

        {/* Info Section */}
        <div className="p-6">
          <div className="flex items-start justify-between mb-4">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
                {place.city}
              </h2>
              <p className="text-gray-600 dark:text-gray-400 flex items-center gap-2">
                <i className="fa-solid fa-location-dot"></i>
                {place.country}
              </p>
            </div>
            <div className="text-right">
              <span className="inline-flex items-center gap-2 px-3 py-1 bg-gray-100 dark:bg-gray-700 rounded-full text-sm text-gray-700 dark:text-gray-300">
                <i className="fa-solid fa-calendar"></i>
                {place.visitDate}
              </span>
            </div>
          </div>

          {place.description && (
            <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
              {place.description}
            </p>
          )}

          {/* Photo thumbnails */}
          {hasPhotos && place.photos.length > 1 && (
            <div className="mt-4 flex gap-2 overflow-x-auto pb-2">
              {place.photos.map((photo, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPhotoIndex(index)}
                  className={`flex-shrink-0 w-16 h-16 rounded-lg overflow-hidden border-2 transition-colors ${
                    index === currentPhotoIndex 
                      ? 'border-indigo-500' 
                      : 'border-transparent hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <img
                    src={photo.src}
                    alt={photo.alt || `Thumbnail ${index + 1}`}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
