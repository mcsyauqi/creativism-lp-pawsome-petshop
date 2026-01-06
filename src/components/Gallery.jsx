import { useState, useRef, useEffect } from 'react'
import { ChevronLeft, ChevronRight, Instagram, Quote } from 'lucide-react'

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [sliderPosition, setSliderPosition] = useState(50)
  const sliderRef = useRef(null)

  const transformations = [
    {
      before: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=500&fit=crop&q=60',
      after: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=400&h=500&fit=crop&q=60',
      pet: 'Bruno - Golden Retriever',
      service: 'Full Grooming + De-shedding',
      comment: 'Sampai nggak kenal ini anjing siapa 😍',
    },
    {
      before: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?w=400&h=500&fit=crop&q=60',
      after: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=400&h=500&fit=crop&q=60',
      pet: 'Mochi - Maltese',
      service: 'Full Grooming - Teddy Cut',
      comment: 'Lucu banget setelah grooming! 🥰',
    },
    {
      before: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?w=400&h=500&fit=crop&q=60',
      after: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=400&h=500&fit=crop&q=60',
      pet: 'Luna - Persian',
      service: 'Cat Spa Treatment',
      comment: 'Luna biasanya stress di groomer, di Pawradise dia calm!',
    },
    {
      before: 'https://images.unsplash.com/photo-1591856419156-b9f4c26a1cae?w=400&h=500&fit=crop&q=60',
      after: 'https://images.unsplash.com/photo-1596492784531-6e6eb5ea9993?w=400&h=500&fit=crop&q=60',
      pet: 'Coco - Toy Poodle',
      service: 'Full Grooming - Asian Fusion Style',
      comment: 'Professional banget hasilnya! ⭐',
    },
  ]

  const handleSliderMove = (e) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.clientX - rect.left
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percentage)
  }

  const handleTouchMove = (e) => {
    if (!sliderRef.current) return
    const rect = sliderRef.current.getBoundingClientRect()
    const x = e.touches[0].clientX - rect.left
    const percentage = Math.min(Math.max((x / rect.width) * 100, 0), 100)
    setSliderPosition(percentage)
  }

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % transformations.length)
    setSliderPosition(50)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + transformations.length) % transformations.length)
    setSliderPosition(50)
  }

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Gallery
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Transformasi di <span className="gradient-text">Pawradise</span>
          </h2>
          <p className="text-lg text-gray-600">
            Swipe untuk lihat the magic ✨
          </p>
        </div>

        {/* Slider container */}
        <div className="relative max-w-4xl mx-auto">
          {/* Navigation buttons */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-soft-lg flex items-center justify-center hover:bg-primary-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-20 w-12 h-12 bg-white rounded-full shadow-soft-lg flex items-center justify-center hover:bg-primary-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Before/After slider */}
          <div
            ref={sliderRef}
            className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-soft-lg cursor-ew-resize select-none"
            onMouseMove={handleSliderMove}
            onTouchMove={handleTouchMove}
          >
            {/* After image (background) */}
            <div className="absolute inset-0">
              <img
                src={transformations[currentSlide].after}
                alt="After grooming"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-accent-500 text-white px-4 py-2 rounded-full text-sm font-semibold">
                After
              </div>
            </div>

            {/* Before image (overlay) */}
            <div
              className="absolute inset-0 overflow-hidden"
              style={{ width: `${sliderPosition}%` }}
            >
              <img
                src={transformations[currentSlide].before}
                alt="Before grooming"
                className="absolute inset-0 w-full h-full object-cover"
                style={{ width: `${(100 / sliderPosition) * 100}%`, maxWidth: 'none' }}
              />
              <div className="absolute top-4 left-4 bg-gray-800 text-white px-4 py-2 rounded-full text-sm font-semibold">
                Before
              </div>
            </div>

            {/* Slider handle */}
            <div
              className="absolute top-0 bottom-0 w-1 bg-white shadow-lg z-10"
              style={{ left: `${sliderPosition}%` }}
            >
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full shadow-lg flex items-center justify-center">
                <div className="flex gap-0.5">
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                </div>
              </div>
            </div>

            {/* Drag instruction */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/50 text-white px-4 py-2 rounded-full text-sm backdrop-blur-sm">
              ← Drag to compare →
            </div>
          </div>

          {/* Pet info */}
          <div className="mt-8 bg-cream-50 rounded-2xl p-6">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{transformations[currentSlide].pet}</h3>
                <p className="text-primary-500 font-medium">{transformations[currentSlide].service}</p>
              </div>
              <div className="flex items-start gap-2 bg-white p-4 rounded-xl max-w-md">
                <Quote className="w-5 h-5 text-primary-300 flex-shrink-0 mt-0.5" />
                <p className="text-gray-600 italic">{transformations[currentSlide].comment}</p>
              </div>
            </div>
          </div>

          {/* Slide indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {transformations.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setCurrentSlide(index)
                  setSliderPosition(50)
                }}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-primary-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Instagram CTA */}
        <div className="text-center mt-12">
          <a
            href="https://instagram.com/pawradise.id"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-secondary-500 hover:text-secondary-600 font-semibold transition-colors"
          >
            <Instagram className="w-5 h-5" />
            See More Transformations di Instagram @pawradise.id
          </a>
        </div>
      </div>
    </section>
  )
}

export default Gallery
