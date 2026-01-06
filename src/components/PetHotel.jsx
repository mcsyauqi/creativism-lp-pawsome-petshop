import { useState } from 'react'
import {
  Hotel, Camera, Wind, PlayCircle, MessageCircle, Stethoscope,
  CheckCircle, Star, Plus, Syringe, AlertCircle, PawPrint, Video
} from 'lucide-react'

const PetHotel = () => {
  const [selectedRoom, setSelectedRoom] = useState(1)

  const features = [
    { icon: Hotel, title: 'Individual Rooms', desc: 'Kamar individual, tidak shared. Privacy dan comfort.' },
    { icon: Camera, title: 'CCTV 24/7', desc: 'Live stream accessible dari smartphone Anda kapan saja' },
    { icon: Wind, title: 'AC Rooms', desc: 'Full AC, suhu dikontrol untuk comfort' },
    { icon: PlayCircle, title: 'Playtime Included', desc: '2x playtime sessions per hari' },
    { icon: MessageCircle, title: 'Photo Updates', desc: 'Daily photo updates via WhatsApp' },
    { icon: Stethoscope, title: 'Vet On-call', desc: 'Vet partner available for emergencies' },
  ]

  const rooms = [
    {
      name: 'Standard Room',
      price: 'Rp 150.000',
      priceNote: '/malam',
      size: 'Ideal untuk small dogs/cats',
      includes: ['Comfy bed', 'AC room', '2x playtime', 'Meals (or bring your own)', 'Daily update'],
      popular: false,
    },
    {
      name: 'Deluxe Room',
      price: 'Rp 250.000',
      priceNote: '/malam',
      size: 'Spacious untuk medium-large dogs',
      includes: ['Everything in Standard', 'Premium bedding', 'Extra playtime', 'Grooming touch-up before pickup'],
      popular: true,
    },
    {
      name: 'VIP Suite',
      price: 'Rp 400.000',
      priceNote: '/malam',
      size: 'Largest room dengan play area attached',
      includes: ['Everything in Deluxe', 'Private play yard', 'Webcam in room', 'Personal caretaker', 'Premium treats'],
      popular: false,
    },
  ]

  const addOns = [
    { name: 'Extra playtime session', price: '+Rp 30k/session' },
    { name: 'Special meal request', price: '+Rp 50k/day' },
    { name: 'Grooming before pickup', price: 'Special rate' },
    { name: 'Training session', price: '+Rp 100k/session' },
  ]

  const requirements = [
    { icon: Syringe, text: 'Up-to-date vaccination records (wajib)' },
    { icon: AlertCircle, text: 'No aggressive behavior (assessment required untuk first-timers)' },
    { icon: PawPrint, text: 'Bring their favorite toy/blanket untuk comfort' },
  ]

  return (
    <section id="hotel" className="section-padding bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-secondary-100 rounded-full opacity-50 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-primary-100 rounded-full opacity-50 blur-3xl" />

      <div className="container-custom mx-auto relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-secondary-50 text-secondary-500 rounded-full text-sm font-semibold mb-4">
            Pet Hotel
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Pet Hotel - Liburan <span className="gradient-text">Tanpa Worry</span>
          </h2>
          <p className="text-lg text-gray-600">
            Karena mereka juga butuh staycation (atau Anda butuh liburan tanpa guilt) 🏖️
          </p>
        </div>

        {/* Features grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-16">
          {features.map((feature) => (
            <div key={feature.title} className="bg-white rounded-2xl p-4 text-center shadow-soft hover:shadow-soft-lg transition-shadow">
              <div className="w-12 h-12 bg-secondary-50 rounded-xl flex items-center justify-center mx-auto mb-3">
                <feature.icon className="w-6 h-6 text-secondary-500" />
              </div>
              <h4 className="font-bold text-gray-800 text-sm mb-1">{feature.title}</h4>
              <p className="text-xs text-gray-500">{feature.desc}</p>
            </div>
          ))}
        </div>

        {/* Room types */}
        <div className="mb-12">
          <h3 className="text-2xl font-bold text-gray-800 text-center mb-8">Pilih Tipe Kamar</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {rooms.map((room, index) => (
              <div
                key={room.name}
                onClick={() => setSelectedRoom(index)}
                className={`card cursor-pointer transition-all ${
                  selectedRoom === index
                    ? 'ring-2 ring-secondary-500 bg-secondary-50/30'
                    : 'hover:shadow-soft-lg'
                } ${room.popular ? 'relative' : ''}`}
              >
                {room.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-secondary-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                    Most Popular
                  </div>
                )}

                <h4 className="text-xl font-bold text-gray-800 mb-2">{room.name}</h4>
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-3xl font-bold text-secondary-500">{room.price}</span>
                  <span className="text-gray-500">{room.priceNote}</span>
                </div>
                <p className="text-sm text-gray-500 mb-4 pb-4 border-b border-gray-100">{room.size}</p>

                <ul className="space-y-3">
                  {room.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-5 h-5 text-accent-500 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Add-ons */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-soft mb-12">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 bg-secondary-100 rounded-xl flex items-center justify-center">
              <Plus className="w-5 h-5 text-secondary-500" />
            </div>
            <h3 className="text-xl font-bold text-gray-800">Add-ons</h3>
          </div>
          <div className="flex flex-wrap gap-3">
            {addOns.map((addon) => (
              <div
                key={addon.name}
                className="inline-flex items-center gap-2 bg-cream-50 px-4 py-2 rounded-full"
              >
                <span className="text-gray-700">{addon.name}</span>
                <span className="font-semibold text-secondary-500">{addon.price}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Requirements */}
        <div className="bg-primary-50 rounded-3xl p-6 md:p-8 mb-12">
          <h3 className="text-xl font-bold text-gray-800 mb-6">Requirements</h3>
          <div className="grid md:grid-cols-3 gap-4">
            {requirements.map((req) => (
              <div key={req.text} className="flex items-start gap-3">
                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center flex-shrink-0">
                  <req.icon className="w-5 h-5 text-primary-500" />
                </div>
                <p className="text-gray-700 text-sm">{req.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#booking" className="btn-accent text-lg px-8 py-4">
            <Hotel className="w-5 h-5" />
            Book Pet Hotel
          </a>
          <a href="#" className="btn-secondary text-lg px-8 py-4">
            <Video className="w-5 h-5" />
            Virtual Tour Facility
          </a>
        </div>
      </div>
    </section>
  )
}

export default PetHotel
