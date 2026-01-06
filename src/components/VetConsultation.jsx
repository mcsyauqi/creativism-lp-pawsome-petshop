import { Stethoscope, Syringe, Bug, Droplets, Salad, ClipboardCheck, Calendar, Clock, CheckCircle } from 'lucide-react'

const VetConsultation = () => {
  const services = [
    { icon: ClipboardCheck, name: 'General health check-up' },
    { icon: Syringe, name: 'Vaccination (annual & booster)' },
    { icon: Bug, name: 'Deworming' },
    { icon: Droplets, name: 'Skin & coat consultation' },
    { icon: Salad, name: 'Nutrition advice' },
    { icon: Stethoscope, name: 'Pre-grooming health assessment' },
  ]

  const pricing = [
    { service: 'Konsultasi', price: 'Rp 150.000' },
    { service: 'Vaksin combo', price: 'Mulai Rp 200.000' },
    { service: 'Health check package', price: 'Rp 300.000' },
  ]

  return (
    <section id="vet" className="section-padding bg-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/3 h-full bg-gradient-to-r from-accent-50/50 to-transparent -z-10" />

      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            {/* Section header */}
            <span className="inline-block px-4 py-2 bg-accent-50 text-accent-600 rounded-full text-sm font-semibold mb-4">
              Vet Consultation
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Konsultasi dengan{' '}
              <span className="text-accent-500">Vet Partner</span> Kami
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Kesehatan mereka adalah prioritas. Pawradise bekerja sama dengan drh. licensed untuk
              konsultasi dan health check. Untuk kasus yang memerlukan treatment lebih lanjut,
              kami akan refer ke klinik partner.
            </p>

            {/* Services */}
            <div className="mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Available Services:</h3>
              <div className="grid grid-cols-2 gap-3">
                {services.map((service) => (
                  <div
                    key={service.name}
                    className="flex items-center gap-3 bg-cream-50 p-3 rounded-xl"
                  >
                    <div className="w-10 h-10 bg-accent-100 rounded-lg flex items-center justify-center flex-shrink-0">
                      <service.icon className="w-5 h-5 text-accent-600" />
                    </div>
                    <span className="text-sm text-gray-700">{service.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Schedule */}
            <div className="bg-accent-50 rounded-2xl p-6 mb-8">
              <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-accent-500" />
                Schedule
              </h3>
              <div className="space-y-2 text-gray-700">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent-500" />
                  <span>Vet on-site setiap <strong>Sabtu & Minggu, 10:00-16:00</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-accent-500" />
                  <span>Weekday by appointment</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a href="#booking" className="btn-primary bg-accent-500 hover:bg-accent-600 shadow-none hover:shadow-lg">
              <Stethoscope className="w-5 h-5" />
              Book Vet Appointment
            </a>
          </div>

          {/* Pricing card */}
          <div className="relative">
            <div className="bg-gradient-to-br from-accent-500 to-accent-600 rounded-3xl p-8 text-white relative overflow-hidden">
              {/* Decoration */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-white/10 rounded-full translate-y-1/2 -translate-x-1/2" />

              <div className="relative">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center">
                    <Stethoscope className="w-7 h-7" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Pricing</h3>
                    <p className="text-white/70 text-sm">Transparent & affordable</p>
                  </div>
                </div>

                <div className="space-y-4">
                  {pricing.map((item) => (
                    <div
                      key={item.service}
                      className="flex items-center justify-between bg-white/10 rounded-xl p-4"
                    >
                      <span className="font-medium">{item.service}</span>
                      <span className="font-bold text-lg">{item.price}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6 pt-6 border-t border-white/20">
                  <div className="flex items-start gap-2">
                    <CheckCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-white/80">
                      Semua konsultasi include health record yang bisa diakses kapan saja
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Floating badge */}
            <div className="absolute -bottom-4 -right-4 bg-white rounded-2xl p-4 shadow-soft-lg">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 bg-accent-100 rounded-full flex items-center justify-center">
                  <CheckCircle className="w-5 h-5 text-accent-500" />
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-800">Licensed Vet</p>
                  <p className="text-xs text-gray-500">Certified & Experienced</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default VetConsultation
