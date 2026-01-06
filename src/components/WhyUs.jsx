import { Heart, Award, Camera, MapPin, CheckCircle } from 'lucide-react'

const WhyUs = () => {
  const features = [
    {
      icon: Heart,
      title: 'Tim yang Benar-Benar Cinta Hewan',
      description: 'Semua groomer kami certified dan animal lovers sejati. Bukan cuma trained, tapi genuinely care. Pets bisa merasakan perbedaannya - itulah kenapa mereka tidak stress di sini.',
      proof: 'All staff certified dari IPGSA',
      color: 'primary',
      illustration: '🧑‍⚕️',
    },
    {
      icon: Award,
      title: 'Produk Terbaik, No Compromise',
      description: 'Dari shampoo sampai makanan, kami hanya stock produk premium yang kami juga pakai untuk pets kami sendiri. No harmful chemicals, no questionable ingredients.',
      proof: 'Partner resmi Royal Canin, Isle of Dogs, TropiClean',
      color: 'secondary',
      illustration: '🏆',
    },
    {
      icon: Camera,
      title: 'Transparansi 100%',
      description: 'Mau lihat grooming process? Pet hotel ada CCTV yang bisa diakses real-time dari HP Anda. No secrets, full transparency.',
      proof: 'Live CCTV access untuk pet hotel guests',
      color: 'accent',
      illustration: '📹',
    },
    {
      icon: MapPin,
      title: 'Semua Kebutuhan dalam Satu Tempat',
      description: 'Grooming, shop, hotel, vet consultation - tidak perlu ke banyak tempat. Hemat waktu, plus kami sudah kenal si furry dan history-nya.',
      proof: 'Booking online, pickup & delivery available',
      color: 'primary',
      illustration: '🏠',
    },
  ]

  const colorClasses = {
    primary: {
      bg: 'bg-primary-50',
      icon: 'bg-primary-500',
      text: 'text-primary-500',
      border: 'border-primary-200',
    },
    secondary: {
      bg: 'bg-secondary-50',
      icon: 'bg-secondary-500',
      text: 'text-secondary-500',
      border: 'border-secondary-200',
    },
    accent: {
      bg: 'bg-accent-50',
      icon: 'bg-accent-500',
      text: 'text-accent-500',
      border: 'border-accent-200',
    },
  }

  return (
    <section id="services" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-cream-50/50 to-transparent -z-10" />

      <div className="container-custom mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Why Choose Us
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Kenapa Pet Parents Pilih{' '}
            <span className="gradient-text">Pawradise?</span>
          </h2>
          <p className="text-lg text-gray-600">
            Karena kami tidak hanya melihat pets sebagai bisnis, tapi sebagai keluarga yang perlu dirawat dengan cinta
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
          {features.map((feature, index) => {
            const colors = colorClasses[feature.color]
            return (
              <div
                key={feature.title}
                className={`card card-hover relative group ${colors.bg} border ${colors.border}`}
              >
                {/* Illustration */}
                <div className="absolute top-4 right-4 text-5xl opacity-20 group-hover:opacity-40 transition-opacity">
                  {feature.illustration}
                </div>

                {/* Icon */}
                <div className={`w-14 h-14 ${colors.icon} rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                  <feature.icon className="w-7 h-7 text-white" />
                </div>

                {/* Content */}
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {feature.description}
                </p>

                {/* Proof */}
                <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/80 ${colors.text}`}>
                  <CheckCircle className="w-5 h-5" />
                  <span className="text-sm font-medium">{feature.proof}</span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-12">
          <p className="text-gray-500 mb-4">Masih ragu? Baca apa kata pet parents lainnya</p>
          <a href="#testimonials" className="btn-secondary">
            Lihat Testimonials
          </a>
        </div>
      </div>
    </section>
  )
}

export default WhyUs
