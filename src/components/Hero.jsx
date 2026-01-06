import { PawPrint, ShoppingBag, BedDouble, Stethoscope, Star, Users, Calendar, ChevronRight } from 'lucide-react'

const Hero = () => {
  const services = [
    { icon: PawPrint, name: 'Grooming', href: '#grooming' },
    { icon: ShoppingBag, name: 'Pet Shop', href: '#shop' },
    { icon: BedDouble, name: 'Pet Hotel', href: '#hotel' },
    { icon: Stethoscope, name: 'Vet Consultation', href: '#vet' },
  ]

  const stats = [
    { icon: Users, value: '10,000+', label: 'Happy Pets' },
    { icon: Star, value: '4.9', label: 'Rating dari Pet Parents' },
    { icon: Calendar, value: '7 Tahun', label: 'Melayani' },
  ]

  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden paw-pattern">
      {/* Background decoration */}
      <div className="absolute top-20 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 left-0 w-80 h-80 bg-secondary-500/10 rounded-full blur-3xl" />

      {/* Floating paw prints */}
      <div className="absolute top-32 left-[10%] animate-float opacity-20">
        <PawPrint className="w-12 h-12 text-primary-500 rotate-[-20deg]" />
      </div>
      <div className="absolute top-48 right-[15%] animate-float-delayed opacity-20">
        <PawPrint className="w-8 h-8 text-secondary-500 rotate-[30deg]" />
      </div>
      <div className="absolute bottom-40 left-[20%] animate-float opacity-20">
        <PawPrint className="w-10 h-10 text-accent-500 rotate-[15deg]" />
      </div>

      <div className="container-custom mx-auto px-4 md:px-8 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-center lg:text-left">
            {/* Trust badge */}
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-soft mb-6 animate-bounce-slow">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-500 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-500" />
              </span>
              <span className="text-sm font-medium text-gray-700">
                Trusted by <span className="text-primary-500 font-bold">10,000+</span> Pet Parents di Jakarta
              </span>
            </div>

            {/* Headline */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-800 leading-tight mb-6">
              Surga untuk{' '}
              <span className="relative">
                <span className="gradient-text">Si Berbulu</span>
                <svg className="absolute -bottom-2 left-0 w-full" viewBox="0 0 300 12" fill="none">
                  <path d="M2 10C50 4 100 2 150 6C200 10 250 8 298 2" stroke="#F97316" strokeWidth="3" strokeLinecap="round" className="animate-pulse" />
                </svg>
              </span>{' '}
              Kesayangan Anda
            </h1>

            {/* Subheadline */}
            <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-xl mx-auto lg:mx-0">
              Grooming premium, pet shop lengkap, dan pet hotel dengan pengawasan 24 jam. Di Pawradise, setiap{' '}
              <span className="font-semibold text-primary-500">paw prints matters</span>.{' '}
              <em className="text-secondary-500">Because your fur babies deserve the paradise.</em>
            </p>

            {/* Service quick links */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-3 mb-8">
              {services.map((service) => (
                <a
                  key={service.name}
                  href={service.href}
                  className="flex items-center gap-2 bg-white px-4 py-2.5 rounded-full shadow-soft hover:shadow-lg hover:-translate-y-1 transition-all duration-300 group"
                >
                  <service.icon className="w-5 h-5 text-primary-500 group-hover:scale-110 transition-transform" />
                  <span className="font-medium text-gray-700">{service.name}</span>
                </a>
              ))}
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-10">
              <a href="#booking" className="btn-primary text-lg px-8 py-4">
                <PawPrint className="w-5 h-5" />
                Book Grooming Sekarang
              </a>
              <a href="#services" className="btn-secondary text-lg px-8 py-4">
                Explore Services
                <ChevronRight className="w-5 h-5" />
              </a>
            </div>

            {/* Trust stats */}
            <div className="flex flex-wrap justify-center lg:justify-start gap-6 md:gap-10">
              {stats.map((stat, index) => (
                <div key={stat.label} className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-primary-50 rounded-full flex items-center justify-center">
                    <stat.icon className="w-6 h-6 text-primary-500" />
                  </div>
                  <div>
                    <div className="text-xl font-bold text-gray-800">{stat.value}</div>
                    <div className="text-sm text-gray-500">{stat.label}</div>
                  </div>
                  {index < stats.length - 1 && (
                    <div className="hidden md:block w-px h-12 bg-gray-200 ml-4" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative">
            <div className="relative z-10">
              {/* Main image */}
              <div className="relative rounded-[3rem] overflow-hidden shadow-soft-lg">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=600&h=700&fit=crop&crop=faces"
                  alt="Happy golden retriever at Pawradise grooming"
                  className="w-full h-[500px] md:h-[600px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
              </div>

              {/* Floating card - Rating */}
              <div className="absolute -left-4 md:-left-8 top-20 bg-white rounded-2xl p-4 shadow-soft-lg animate-float">
                <div className="flex items-center gap-2">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-yellow-400" />
                    ))}
                  </div>
                  <span className="font-bold text-gray-800">4.9</span>
                </div>
                <p className="text-sm text-gray-500 mt-1">1,000+ Reviews</p>
              </div>

              {/* Floating card - Happy Pets */}
              <div className="absolute -right-4 md:-right-8 bottom-32 bg-white rounded-2xl p-4 shadow-soft-lg animate-float-delayed">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-accent-100 rounded-full flex items-center justify-center">
                    <PawPrint className="w-6 h-6 text-accent-500" />
                  </div>
                  <div>
                    <div className="text-2xl font-bold text-gray-800">10K+</div>
                    <div className="text-sm text-gray-500">Happy Pets</div>
                  </div>
                </div>
              </div>

              {/* Floating pet image */}
              <div className="absolute -right-6 md:-right-10 top-10 w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-white shadow-lg animate-float-delayed">
                <img
                  src="https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=200&h=200&fit=crop&crop=faces"
                  alt="Cute cat"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            {/* Background shapes */}
            <div className="absolute -bottom-10 -right-10 w-64 h-64 bg-primary-100 rounded-full -z-10" />
            <div className="absolute -top-10 -left-10 w-48 h-48 bg-secondary-100 rounded-full -z-10" />
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 border-2 border-gray-300 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-primary-500 rounded-full animate-pulse" />
        </div>
      </div>
    </section>
  )
}

export default Hero
