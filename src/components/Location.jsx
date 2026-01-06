import { MapPin, Phone, MessageCircle, Mail, Clock, Car, Accessibility, Truck } from 'lucide-react'

const Location = () => {
  const hours = [
    { days: 'Senin - Jumat', time: '09:00 - 20:00' },
    { days: 'Sabtu - Minggu', time: '08:00 - 21:00' },
    { days: 'Public holidays', time: '09:00 - 18:00' },
  ]

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '021-555-PAWS', href: 'tel:021555PAWS' },
    { icon: MessageCircle, label: 'WhatsApp', value: '0812-PAWRADISE', href: 'https://wa.me/6281234567890' },
    { icon: Mail, label: 'Email', value: 'hello@pawradise.id', href: 'mailto:hello@pawradise.id' },
  ]

  const additionalServices = [
    { icon: Truck, text: 'Pickup & delivery available untuk grooming (area tertentu)' },
    { icon: Clock, text: 'Same-day grooming appointment jika slot tersedia' },
  ]

  return (
    <section id="contact" className="section-padding bg-white relative overflow-hidden">
      <div className="container-custom mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Location
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Visit <span className="gradient-text">Pawradise</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Map */}
          <div className="relative h-[400px] lg:h-full min-h-[400px] rounded-3xl overflow-hidden shadow-soft">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3966.0231619893337!2d106.81288531536899!3d-6.260865563002!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f1f7a9e3c0a9%3A0x123456789abcdef!2sKemang%2C%20South%20Jakarta!5e0!3m2!1sen!2sid!4v1234567890"
              width="100%"
              height="100%"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Pawradise Location"
              className="grayscale hover:grayscale-0 transition-all duration-500"
            />

            {/* Map overlay card */}
            <div className="absolute bottom-4 left-4 right-4 bg-white/95 backdrop-blur-sm rounded-2xl p-4 shadow-lg">
              <div className="flex items-start gap-3">
                <div className="w-12 h-12 bg-primary-500 rounded-xl flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-bold text-gray-800">Pawradise Pet Shop & Grooming</h3>
                  <p className="text-sm text-gray-600">Jl. Kemang Raya No. 88</p>
                  <p className="text-sm text-gray-600">Jakarta Selatan 12730</p>
                </div>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="space-y-6">
            {/* Hours */}
            <div className="bg-cream-50 rounded-3xl p-6">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <h3 className="text-lg font-bold text-gray-800">Operating Hours</h3>
              </div>
              <div className="space-y-3">
                {hours.map((hour) => (
                  <div key={hour.days} className="flex items-center justify-between bg-white rounded-xl p-3">
                    <span className="text-gray-700 font-medium">{hour.days}</span>
                    <span className="text-primary-500 font-bold">{hour.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div className="bg-white rounded-3xl p-6 shadow-soft">
              <h3 className="text-lg font-bold text-gray-800 mb-4">Contact Us</h3>
              <div className="space-y-3">
                {contactInfo.map((contact) => (
                  <a
                    key={contact.label}
                    href={contact.href}
                    className="flex items-center gap-3 p-3 rounded-xl hover:bg-cream-50 transition-colors group"
                  >
                    <div className="w-10 h-10 bg-primary-50 rounded-xl flex items-center justify-center group-hover:bg-primary-100 transition-colors">
                      <contact.icon className="w-5 h-5 text-primary-500" />
                    </div>
                    <div>
                      <p className="text-sm text-gray-500">{contact.label}</p>
                      <p className="font-semibold text-gray-800 group-hover:text-primary-500 transition-colors">
                        {contact.value}
                      </p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Facilities */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-accent-50 rounded-2xl p-4">
                <Car className="w-6 h-6 text-accent-500 mb-2" />
                <p className="text-sm font-semibold text-gray-800">Free Parking</p>
                <p className="text-xs text-gray-500">untuk customers</p>
              </div>
              <div className="bg-secondary-50 rounded-2xl p-4">
                <Accessibility className="w-6 h-6 text-secondary-500 mb-2" />
                <p className="text-sm font-semibold text-gray-800">Accessible</p>
                <p className="text-xs text-gray-500">Ground floor, wheelchair friendly</p>
              </div>
            </div>

            {/* Additional services */}
            <div className="bg-primary-50 rounded-2xl p-4">
              <p className="text-sm font-semibold text-gray-800 mb-3">Additional Services:</p>
              <div className="space-y-2">
                {additionalServices.map((service) => (
                  <div key={service.text} className="flex items-center gap-2 text-sm text-gray-600">
                    <service.icon className="w-4 h-4 text-primary-500 flex-shrink-0" />
                    <span>{service.text}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Location
