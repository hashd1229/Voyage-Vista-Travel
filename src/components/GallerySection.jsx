import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, Heart, Share2 } from 'lucide-react';

const galleryImages = [
  {
    id: 1,
    src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
    title: 'Swiss Alps',
    location: 'Switzerland',
    category: 'Mountains'
  },
  {
    id: 2,
    src: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&h=600&fit=crop',
    title: 'Tropical Paradise',
    location: 'Maldives',
    category: 'Beach'
  },
  {
    id: 3,
    src: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?w=800&h=600&fit=crop',
    title: 'Italian Coast',
    location: 'Amalfi, Italy',
    category: 'Coastal'
  },
  {
    id: 4,
    src: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=800&h=600&fit=crop',
    title: 'Mountain Lake',
    location: 'Canada',
    category: 'Nature'
  },
  {
    id: 5,
    src: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=800&h=600&fit=crop',
    title: 'Northern Lights',
    location: 'Iceland',
    category: 'Nature'
  },
  {
    id: 6,
    src: 'https://images.unsplash.com/photo-1530789253388-582c481c54b0?w=800&h=600&fit=crop',
    title: 'Ancient Temple',
    location: 'Thailand',
    category: 'Culture'
  }
];

const categories = ['All', 'Mountains', 'Beach', 'Coastal', 'Nature', 'Culture'];

export default function GallerySection() {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [likedImages, setLikedImages] = useState([]);

  const filteredImages = selectedCategory === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.category === selectedCategory);

  const openLightbox = (index) => {
    setCurrentImageIndex(index);
    setLightboxOpen(true);
  };

  const closeLightbox = () => setLightboxOpen(false);

  const goToPrevious = () => {
    setCurrentImageIndex((prev) => (prev - 1 + filteredImages.length) % filteredImages.length);
  };

  const goToNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % filteredImages.length);
  };

  const toggleLike = (id) => {
    setLikedImages(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  return (
    <section className="relative py-20 w-full">
      <div className="w-full px-4 sm:px-6 lg:px-12 xl:px-20">
        <div className="text-center mb-12">
          <div className="inline-block bg-white/10 backdrop-blur-md px-6 py-2 rounded-full border border-white/20 mb-6">
            <span className="text-white/90 font-semibold">Photo Gallery</span>
          </div>
          <h2 className="text-5xl font-black text-white mb-4">
            Captured
            <span className="block text-gradient-blue-purple-pink">Moments</span>
          </h2>
          <p className="text-xl text-white/60 max-w-2xl mx-auto">
            Stunning photography from our travelers around the world
          </p>
        </div>

        {/* Category filters */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-6 py-2 rounded-full font-medium transition-all ${
                selectedCategory === category
                  ? 'bg-linear-to-r from-blue-500 to-purple-500 text-white shadow-lg shadow-purple-500/30'
                  : 'bg-white/10 text-white/70 hover:bg-white/20 hover:text-white border border-white/20'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Gallery grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {filteredImages.map((image, idx) => (
            <div
              key={image.id}
              className={`relative group rounded-2xl overflow-hidden cursor-pointer ${
                idx === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              onClick={() => openLightbox(idx)}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-cover aspect-square group-hover:scale-110 transition-transform duration-700"
              />
              
              {/* Overlay */}
              <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <h4 className="text-white font-bold text-lg">{image.title}</h4>
                  <p className="text-white/70 text-sm">{image.location}</p>
                </div>
                
                <div className="absolute top-4 right-4 flex gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleLike(image.id);
                    }}
                    className="p-2 bg-black/40 backdrop-blur-sm rounded-full hover:bg-black/60 transition-colors"
                  >
                    <Heart className={`w-5 h-5 ${likedImages.includes(image.id) ? 'text-red-500 fill-red-500' : 'text-white'}`} />
                  </button>
                  <button 
                    onClick={(e) => e.stopPropagation()}
                    className="p-2 bg-black/40 backdrop-blur-sm rounded-full hover:bg-black/60 transition-colors"
                  >
                    <ZoomIn className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 bg-black/95 backdrop-blur-xl z-50 flex items-center justify-center p-4">
          <button
            onClick={closeLightbox}
            className="absolute top-6 right-6 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <X className="w-6 h-6 text-white" />
          </button>

          <button
            onClick={goToPrevious}
            className="absolute left-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronLeft className="w-8 h-8 text-white" />
          </button>

          <div className="max-w-5xl w-full">
            <img
              src={filteredImages[currentImageIndex].src}
              alt={filteredImages[currentImageIndex].title}
              className="w-full h-auto max-h-[80vh] object-contain rounded-2xl"
            />
            <div className="text-center mt-6">
              <h3 className="text-white text-2xl font-bold">{filteredImages[currentImageIndex].title}</h3>
              <p className="text-white/60">{filteredImages[currentImageIndex].location}</p>
            </div>
          </div>

          <button
            onClick={goToNext}
            className="absolute right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors"
          >
            <ChevronRight className="w-8 h-8 text-white" />
          </button>

          {/* Thumbnails */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex gap-2">
            {filteredImages.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentImageIndex(idx)}
                className={`w-2 h-2 rounded-full transition-all ${
                  idx === currentImageIndex ? 'bg-white w-8' : 'bg-white/40 hover:bg-white/60'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
