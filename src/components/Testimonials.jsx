import { useState } from 'react'
import { Star, Quote, ChevronLeft, ChevronRight, Users, Hotel, Scissors, Instagram, ExternalLink } from 'lucide-react'

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0)

  const testimonials = [
    {
      quote: 'Bruno udah coba 5 groomer sebelumnya dan selalu stress sampai nggak mau jalan. Di Pawradise? Dia malah excited mau masuk! Staff-nya gentle banget dan hasilnya always on point. Now we\'re regulars.',
      owner: 'Rina & Bruno',
      pet: 'Golden Retriever',
      service: 'Regular Full Grooming',
      image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=faces',
      petImage: 'https://images.unsplash.com/photo-1552053831-71594a27632d?w=100&h=100&fit=crop&crop=faces',
      rating: 5,
    },
    {
      quote: 'Finding a good cat groomer is SO hard. Most places treat cats like dogs. Pawradise punya dedicated cat groomers yang paham cat behavior. Luna nggak pernah hiss di sini, padahal di tempat lain selalu.',
      owner: 'Denny & Luna',
      pet: 'Persian',
      service: 'Cat Grooming',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=faces',
      petImage: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=100&h=100&fit=crop&crop=faces',
      rating: 5,
    },
    {
      quote: 'Tiap kali kami travel, Mochi stay di Pawradise Pet Hotel. Live CCTV-nya bikin kami tenang, bisa check kapan aja. Daily photo updates juga. It\'s like she\'s on vacation too!',
      owner: 'Keluarga Santoso & Mochi',
      pet: 'Maltese',
      service: 'Pet Hotel Regular',
      image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=faces',
      petImage: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=100&h=100&fit=crop&crop=faces',
      rating: 5,
    },
  ]

  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy pets groomed' },
    { icon: Star, value: '4.9/5', label: 'Google rating' },
    { icon: Hotel, value: '1,000+', label: 'Pet hotel stays' },
  ]

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length)
  }

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)
  }

  return (
    <section id="testimonials" className="section-padding bg-gradient-to-b from-cream-50 to-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 left-10 w-64 h-64 bg-primary-100 rounded-full opacity-30 blur-3xl" />
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-secondary-100 rounded-full opacity-30 blur-3xl" />

      <div className="container-custom mx-auto relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Testimonials
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Kata Para <span className="gradient-text">Pet Parents</span>
          </h2>
        </div>

        {/* Main testimonial */}
        <div className="relative max-w-4xl mx-auto mb-16">
          {/* Navigation */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-12 h-12 bg-white rounded-full shadow-soft-lg flex items-center justify-center hover:bg-primary-50 transition-colors"
          >
            <ChevronLeft className="w-6 h-6 text-gray-600" />
          </button>
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-12 h-12 bg-white rounded-full shadow-soft-lg flex items-center justify-center hover:bg-primary-50 transition-colors"
          >
            <ChevronRight className="w-6 h-6 text-gray-600" />
          </button>

          {/* Testimonial card */}
          <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft-lg">
            <div className="flex flex-col md:flex-row gap-8">
              {/* Images */}
              <div className="flex md:flex-col items-center justify-center gap-4 md:gap-0">
                <div className="relative">
                  <img
                    src={testimonials[currentIndex].image}
                    alt={testimonials[currentIndex].owner}
                    className="w-20 h-20 rounded-full object-cover border-4 border-white shadow-lg"
                  />
                  <img
                    src={testimonials[currentIndex].petImage}
                    alt={testimonials[currentIndex].pet}
                    className="w-14 h-14 rounded-full object-cover border-4 border-white shadow-lg absolute -bottom-2 -right-2"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1">
                {/* Rating */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Quote */}
                <div className="relative">
                  <Quote className="absolute -top-2 -left-2 w-10 h-10 text-primary-100" />
                  <p className="text-lg md:text-xl text-gray-700 leading-relaxed pl-6">
                    {testimonials[currentIndex].quote}
                  </p>
                </div>

                {/* Author */}
                <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
                    <div>
                      <p className="font-bold text-gray-800">{testimonials[currentIndex].owner}</p>
                      <p className="text-sm text-gray-500">{testimonials[currentIndex].pet}</p>
                    </div>
                    <span className="inline-flex items-center gap-2 bg-primary-50 text-primary-600 px-4 py-2 rounded-full text-sm font-medium">
                      <Scissors className="w-4 h-4" />
                      {testimonials[currentIndex].service}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-6">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-3 h-3 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-primary-500 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-2xl p-6 text-center shadow-soft">
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-7 h-7 text-primary-500" />
              </div>
              <p className="text-3xl font-bold gradient-text mb-2">{stat.value}</p>
              <p className="text-gray-500">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Social proof */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
          <a
            href="https://google.com/maps"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors"
          >
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              ))}
            </div>
            <span className="font-medium">Lihat di Google Reviews</span>
            <ExternalLink className="w-4 h-4" />
          </a>
          <span className="hidden sm:block text-gray-300">|</span>
          <a
            href="https://instagram.com/pawradise.id"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-gray-600 hover:text-secondary-500 transition-colors"
          >
            <Instagram className="w-5 h-5" />
            <span className="font-medium">@pawradise.id</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
