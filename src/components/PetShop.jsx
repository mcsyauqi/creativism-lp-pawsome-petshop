import { ShoppingBag, Utensils, Sparkles, Gamepad2, Heart, ExternalLink, Truck, CheckCircle } from 'lucide-react'

const PetShop = () => {
  const categories = [
    {
      icon: Utensils,
      title: 'Premium Food',
      brands: ['Royal Canin', "Hill's Science Diet", 'Orijen', 'Acana', 'Wellness', "Nature's Variety"],
      philosophy: 'Kami hanya stock makanan yang nutrition-first. No fillers, no by-products, no artificial preservatives.',
      featured: 'Royal Canin Breed-Specific range - tersedia untuk 20+ breeds',
      image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?w=300&h=200&fit=crop',
      color: 'primary',
    },
    {
      icon: Sparkles,
      title: 'Grooming & Care',
      brands: ['Isle of Dogs', 'TropiClean', 'Earthbath', 'Chris Christensen'],
      philosophy: 'Shampoo, conditioner, brushes, nail clippers, ear cleaners - semua yang Anda butuhkan untuk home grooming.',
      featured: 'Professional-grade products untuk hasil salon di rumah',
      image: 'https://images.unsplash.com/photo-1516734212186-a967f81ad0d7?w=300&h=200&fit=crop',
      color: 'secondary',
    },
    {
      icon: Gamepad2,
      title: 'Toys & Accessories',
      brands: ['Kong', 'Outward Hound', 'Zee.Dog', 'Premium beds'],
      philosophy: 'Toys yang safe dan durable, tidak mudah rusak dan berbahaya. Collars dan beds yang stylish sekaligus comfortable.',
      featured: 'Kong toys - virtually indestructible!',
      image: 'https://images.unsplash.com/photo-1535294435445-d7249524ef2e?w=300&h=200&fit=crop',
      color: 'accent',
    },
    {
      icon: Heart,
      title: 'Health Supplements',
      brands: ['Zesty Paws', 'VetriScience', 'NaturVet'],
      philosophy: 'Joint supplements, probiotics, skin & coat, dental care - keep them healthy inside and out.',
      featured: 'Recommended by vets untuk kesehatan optimal',
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop',
      color: 'primary',
    },
  ]

  const colorClasses = {
    primary: { bg: 'bg-primary-50', icon: 'bg-primary-500', text: 'text-primary-500', badge: 'bg-primary-100 text-primary-600' },
    secondary: { bg: 'bg-secondary-50', icon: 'bg-secondary-500', text: 'text-secondary-500', badge: 'bg-secondary-100 text-secondary-600' },
    accent: { bg: 'bg-accent-50', icon: 'bg-accent-500', text: 'text-accent-500', badge: 'bg-accent-100 text-accent-600' },
  }

  return (
    <section id="shop" className="section-padding relative overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 paw-pattern -z-10" />

      <div className="container-custom mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Pet Shop
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Pet Shop - Hanya yang <span className="gradient-text">Terbaik</span>
          </h2>
          <p className="text-lg text-gray-600">
            Curated products yang kami juga pakai untuk pets kami sendiri 🛍️
          </p>
        </div>

        {/* Categories grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {categories.map((category) => {
            const colors = colorClasses[category.color]
            return (
              <div key={category.title} className="card card-hover group">
                <div className="flex flex-col md:flex-row gap-6">
                  {/* Image */}
                  <div className="md:w-1/3 flex-shrink-0">
                    <div className="relative h-48 md:h-full rounded-2xl overflow-hidden">
                      <img
                        src={category.image}
                        alt={category.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                      <div className={`absolute inset-0 ${colors.bg} opacity-20`} />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-4">
                      <div className={`w-12 h-12 ${colors.icon} rounded-xl flex items-center justify-center`}>
                        <category.icon className="w-6 h-6 text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-gray-800">{category.title}</h3>
                    </div>

                    <p className="text-gray-600 mb-4">{category.philosophy}</p>

                    {/* Brands */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {category.brands.map((brand) => (
                        <span
                          key={brand}
                          className={`text-xs font-medium px-3 py-1 rounded-full ${colors.badge}`}
                        >
                          {brand}
                        </span>
                      ))}
                    </div>

                    {/* Featured */}
                    <div className={`flex items-start gap-2 p-3 rounded-xl ${colors.bg}`}>
                      <CheckCircle className={`w-5 h-5 ${colors.text} flex-shrink-0 mt-0.5`} />
                      <p className="text-sm text-gray-700">{category.featured}</p>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Online shop teaser */}
        <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-3xl p-8 md:p-12 text-white relative overflow-hidden">
          {/* Background decoration */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

          <div className="relative flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="text-center md:text-left">
              <div className="flex items-center gap-2 justify-center md:justify-start mb-4">
                <Truck className="w-6 h-6" />
                <span className="font-semibold">Free Delivery untuk order di atas Rp 500k</span>
              </div>
              <h3 className="text-2xl md:text-3xl font-bold mb-2">
                Tidak sempat ke store?
              </h3>
              <p className="text-white/80">
                Shop online dan nikmati kemudahan berbelanja dari rumah
              </p>
            </div>
            <a
              href="#"
              className="inline-flex items-center gap-2 bg-white text-primary-500 font-semibold px-8 py-4 rounded-full hover:bg-cream-50 transition-colors shadow-lg"
            >
              <ShoppingBag className="w-5 h-5" />
              Visit Online Shop
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PetShop
