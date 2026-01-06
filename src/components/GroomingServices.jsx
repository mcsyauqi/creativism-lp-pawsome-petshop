import { useState } from 'react'
import { Scissors, Bath, Sparkles, Dog, Cat, Plus, Clock, CheckCircle, PawPrint } from 'lucide-react'

const GroomingServices = () => {
  const [activeTab, setActiveTab] = useState('dogs')

  const dogServices = [
    {
      name: 'Basic Bath Package',
      price: 'Rp 100.000-180.000',
      icon: Bath,
      includes: ['Bath dengan shampoo premium', 'Blow dry', 'Ear cleaning', 'Nail trim', 'Sanitary trim'],
      duration: '1-2 jam tergantung size',
      sizes: [
        { name: 'Small', price: 'Rp 100k' },
        { name: 'Medium', price: 'Rp 130k' },
        { name: 'Large', price: 'Rp 150k' },
        { name: 'XL', price: 'Rp 180k' },
      ],
      bestFor: 'Regular maintenance setiap 2-4 minggu',
      popular: false,
    },
    {
      name: 'Full Grooming Package',
      price: 'Rp 180.000-350.000',
      icon: Scissors,
      includes: ['Everything in Basic Bath', 'Full haircut sesuai breed standard atau custom style', 'Teeth brushing', 'Paw balm'],
      duration: '2-4 jam',
      sizes: [
        { name: 'Small', price: 'Rp 180k' },
        { name: 'Medium', price: 'Rp 230k' },
        { name: 'Large', price: 'Rp 280k' },
        { name: 'XL', price: 'Rp 350k' },
      ],
      bestFor: 'Complete makeover setiap 4-8 minggu',
      popular: true,
    },
    {
      name: 'Spa Treatment',
      price: 'Rp 300.000-450.000',
      icon: Sparkles,
      includes: ['Full Grooming included', 'Deep conditioning mask', 'Aromatherapy bath', 'Massage', 'Premium finishing spray'],
      duration: '3-5 jam',
      sizes: [
        { name: 'Small', price: 'Rp 300k' },
        { name: 'Medium', price: 'Rp 350k' },
        { name: 'Large', price: 'Rp 400k' },
        { name: 'XL', price: 'Rp 450k' },
      ],
      bestFor: 'Special occasion atau treat special',
      popular: false,
    },
  ]

  const catServices = [
    {
      name: 'Basic Bath Package',
      price: 'Rp 150.000-200.000',
      icon: Bath,
      includes: ['Gentle bath', 'Blow dry (low heat)', 'Ear cleaning', 'Nail trim'],
      duration: '1-2 jam',
      sizes: [
        { name: 'Short hair', price: 'Rp 150k' },
        { name: 'Long hair', price: 'Rp 200k' },
      ],
      bestFor: 'Regular care',
      popular: false,
      note: 'Cats grooming requires extra care. All our cat groomers are cat-specialized.',
    },
    {
      name: 'Full Grooming Package',
      price: 'Rp 250.000-350.000',
      icon: Scissors,
      includes: ['Basic Bath included', 'Lion cut/teddy cut/custom style', 'Dematting', 'Sanitary area trim'],
      duration: '2-3 jam',
      sizes: [
        { name: 'Short hair', price: 'Rp 250k' },
        { name: 'Long hair', price: 'Rp 350k' },
      ],
      bestFor: 'Complete grooming',
      popular: true,
    },
  ]

  const addOns = [
    { name: 'De-shedding treatment', price: '+Rp 50k-100k' },
    { name: 'Flea treatment', price: '+Rp 80k' },
    { name: 'Teeth scaling', price: '+Rp 150k' },
    { name: 'Anal gland expression', price: '+Rp 30k' },
    { name: 'Creative coloring (dog-safe dye)', price: '+Rp 100k-200k' },
  ]

  const services = activeTab === 'dogs' ? dogServices : catServices

  return (
    <section id="grooming" className="section-padding relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 paw-pattern -z-10" />

      <div className="container-custom mx-auto">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Grooming Services
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Layanan Grooming <span className="gradient-text">Premium</span>
          </h2>
          <p className="text-lg text-gray-600">
            Karena mereka layak terlihat dan merasa terbaik
          </p>
        </div>

        {/* Tab switcher */}
        <div className="flex justify-center mb-12">
          <div className="inline-flex bg-white p-2 rounded-full shadow-soft">
            <button
              onClick={() => setActiveTab('dogs')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'dogs'
                  ? 'bg-primary-500 text-white shadow-orange'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Dog className="w-5 h-5" />
              Dogs
            </button>
            <button
              onClick={() => setActiveTab('cats')}
              className={`flex items-center gap-2 px-6 py-3 rounded-full font-semibold transition-all ${
                activeTab === 'cats'
                  ? 'bg-primary-500 text-white shadow-orange'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Cat className="w-5 h-5" />
              Cats
            </button>
          </div>
        </div>

        {/* Services grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {services.map((service) => (
            <div
              key={service.name}
              className={`card relative ${service.popular ? 'ring-2 ring-primary-500' : ''}`}
            >
              {/* Popular badge */}
              {service.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-primary-500 text-white text-sm font-semibold px-4 py-1 rounded-full">
                  Most Popular
                </div>
              )}

              {/* Icon */}
              <div className="w-14 h-14 bg-primary-50 rounded-2xl flex items-center justify-center mb-4">
                <service.icon className="w-7 h-7 text-primary-500" />
              </div>

              {/* Name & Price */}
              <h3 className="text-xl font-bold text-gray-800 mb-2">{service.name}</h3>
              <p className="text-2xl font-bold gradient-text mb-4">{service.price}</p>

              {/* Note for cats */}
              {service.note && (
                <p className="text-sm text-secondary-500 bg-secondary-50 px-3 py-2 rounded-lg mb-4">
                  {service.note}
                </p>
              )}

              {/* Includes */}
              <div className="mb-4">
                <p className="text-sm font-semibold text-gray-500 mb-2">Includes:</p>
                <ul className="space-y-2">
                  {service.includes.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-gray-600">
                      <CheckCircle className="w-4 h-4 text-accent-500 mt-0.5 flex-shrink-0" />
                      <span className="text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Duration */}
              <div className="flex items-center gap-2 text-gray-500 mb-4">
                <Clock className="w-4 h-4" />
                <span className="text-sm">{service.duration}</span>
              </div>

              {/* Size pricing */}
              <div className="bg-cream-50 rounded-xl p-4 mb-4">
                <p className="text-sm font-semibold text-gray-500 mb-2">Pricing by size:</p>
                <div className="flex flex-wrap gap-2">
                  {service.sizes.map((size) => (
                    <span
                      key={size.name}
                      className="inline-flex items-center gap-1 bg-white px-3 py-1 rounded-full text-sm"
                    >
                      <span className="text-gray-600">{size.name}</span>
                      <span className="font-semibold text-primary-500">{size.price}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Best for */}
              <p className="text-sm text-gray-500">
                <span className="font-semibold">Best for:</span> {service.bestFor}
              </p>
            </div>
          ))}
        </div>

        {/* Add-ons */}
        <div className="bg-white rounded-3xl p-6 md:p-8 shadow-soft">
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

        {/* CTA */}
        <div className="text-center mt-12">
          <a href="#booking" className="btn-primary text-lg px-8 py-4">
            <PawPrint className="w-5 h-5" />
            Book Grooming Now
          </a>
        </div>
      </div>
    </section>
  )
}

export default GroomingServices
