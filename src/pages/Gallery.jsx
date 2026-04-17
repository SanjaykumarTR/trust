import React, { useState } from 'react';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = [
    { id: 'all', label: 'All Photos', count: 24 },
    { id: 'education', label: 'Education', count: 6 },
    { id: 'food', label: 'Food Distribution', count: 5 },
    { id: 'medical', label: 'Medical Camps', count: 4 },
    { id: 'volunteer', label: 'Volunteer Activities', count: 5 },
    { id: 'disaster', label: 'Disaster Relief', count: 4 },
  ];

  const galleryImages = [
    { id: 1, category: 'education', src: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?w=800&q=80', title: 'Children Learning Together' },
    { id: 2, category: 'food', src: 'https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?w=800&q=80', title: 'Food Distribution Drive' },
    { id: 3, category: 'medical', src: 'https://images.unsplash.com/photo-1631217868114-2c02f055e616?w=800&q=80', title: 'Free Health Check-up Camp' },
    { id: 4, category: 'volunteer', src: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?w=800&q=80', title: 'Volunteers in Action' },
    { id: 5, category: 'education', src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80', title: 'Happy Students with Books' },
    { id: 6, category: 'disaster', src: 'https://images.unsplash.com/photo-1462638940926-6720a47b8e8e?w=800&q=80', title: 'Relief Kit Distribution' },
    { id: 7, category: 'food', src: 'https://images.unsplash.com/photo-1593115057322-e94b77572f20?w=800&q=80', title: 'Preparing Meals for the Needy' },
    { id: 8, category: 'volunteer', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', title: 'Team Meeting' },
    { id: 9, category: 'medical', src: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?w=800&q=80', title: 'Medical Camp Patients' },
    { id: 10, category: 'environment', src: 'https://images.unsplash.com/photo-1564257631407-4deb1f99d992?w=800&q=80', title: 'Tree Plantation Drive' },
    { id: 11, category: 'education', src: 'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=800&q=80', title: 'Digital Classroom Session' },
    { id: 12, category: 'volunteer', src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&q=80', title: 'Community Outreach' },
  ];

  const filteredImages =
    selectedCategory === 'all'
      ? galleryImages
      : galleryImages.filter((img) => img.category === selectedCategory);

  return (
    <div className="min-h-screen">
      {/* Hero Banner */}
      <section className="relative py-32 bg-gradient-to-br from-primary to-primary-dark overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl md:text-7xl font-bold font-heading text-white mb-6">
            Photo <span className="text-secondary">Gallery</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/90 max-w-3xl mx-auto">
            Glimpses of our work and the lives we touch through our programs
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white sticky top-20 z-30 shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-4">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-5 py-2 rounded-full transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-primary text-white shadow-lg'
                    : 'bg-gray-100 text-gray-600 hover:bg-primary/10'
                }`}
              >
                {cat.label} ({cat.count})
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="relative overflow-hidden rounded-2xl premium-shadow cursor-pointer group"
                onClick={() => setSelectedImage(image)}
              >
                <div className="aspect-square">
                  <img
                    src={image.src}
                    alt={image.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end">
                  <div className="p-6 text-white">
                    <h4 className="font-bold text-lg mb-1">{image.title}</h4>
                    <p className="text-sm capitalize">{image.category}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button
              className="absolute top-6 right-6 text-white p-2 bg-white/20 rounded-full hover:bg-white/30 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-8 h-8" />
            </button>
            <motion.div
              initial={{ scale: 0.9 }}
              animate={{ scale: 1 }}
              className="max-w-4xl max-h-[90vh]"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.title}
                className="w-full h-auto max-h-[80vh] object-contain rounded-lg"
              />
              <div className="bg-white p-6 rounded-b-lg">
                <h3 className="text-2xl font-bold font-heading text-text mb-2">
                  {selectedImage.title}
                </h3>
                <p className="text-gray-600 capitalize">{selectedImage.category}</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default Gallery;
