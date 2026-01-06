import { useState } from 'react'
import { PawPrint, Calendar, Clock, User, Phone, MessageCircle, Dog, Cat, FileText, Send, CheckCircle } from 'lucide-react'

const Booking = () => {
  const [formData, setFormData] = useState({
    petName: '',
    petType: '',
    breed: '',
    service: '',
    date: '',
    time: '',
    ownerName: '',
    whatsapp: '',
    notes: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)

  const services = [
    'Grooming - Basic Bath',
    'Grooming - Full Grooming',
    'Grooming - Spa Treatment',
    'Pet Hotel - Standard Room',
    'Pet Hotel - Deluxe Room',
    'Pet Hotel - VIP Suite',
    'Vet Consultation',
    'Multiple Services',
  ]

  const timeSlots = [
    '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00', '19:00'
  ]

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // In production, this would send to a backend or WhatsApp API
    setIsSubmitted(true)

    // Create WhatsApp message
    const message = `*Booking Request - Pawradise*

Pet Name: ${formData.petName}
Pet Type: ${formData.petType}
Breed: ${formData.breed}
Service: ${formData.service}
Date: ${formData.date}
Time: ${formData.time}
Owner: ${formData.ownerName}
WhatsApp: ${formData.whatsapp}
Notes: ${formData.notes || '-'}`

    // Open WhatsApp with pre-filled message
    const whatsappUrl = `https://wa.me/6281234567890?text=${encodeURIComponent(message)}`
    window.open(whatsappUrl, '_blank')
  }

  if (isSubmitted) {
    return (
      <section id="booking" className="section-padding bg-gradient-to-b from-white to-cream-50">
        <div className="container-custom mx-auto">
          <div className="max-w-2xl mx-auto text-center">
            <div className="bg-white rounded-3xl p-8 md:p-12 shadow-soft-lg">
              <div className="w-20 h-20 bg-accent-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle className="w-10 h-10 text-accent-500" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Booking Request Sent!
              </h2>
              <p className="text-gray-600 mb-6">
                Terima kasih! Tim kami akan confirm availability via WhatsApp dalam 1-2 jam.
              </p>
              <button
                onClick={() => setIsSubmitted(false)}
                className="btn-secondary"
              >
                Submit Another Booking
              </button>
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="booking" className="section-padding bg-gradient-to-b from-white to-cream-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-20 right-10 w-64 h-64 bg-primary-100 rounded-full opacity-30 blur-3xl" />
      <div className="absolute bottom-20 left-10 w-48 h-48 bg-secondary-100 rounded-full opacity-30 blur-3xl" />

      <div className="container-custom mx-auto relative">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
            Booking
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
            Book Your <span className="gradient-text">Appointment</span>
          </h2>
          <p className="text-lg text-gray-600">
            Isi form di bawah dan kami akan confirm via WhatsApp
          </p>
        </div>

        <div className="max-w-3xl mx-auto">
          <div className="bg-white rounded-3xl p-6 md:p-10 shadow-soft-lg">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Pet Info */}
              <div className="pb-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <PawPrint className="w-5 h-5 text-primary-500" />
                  Pet Information
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pet Name *
                    </label>
                    <input
                      type="text"
                      name="petName"
                      value={formData.petName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="e.g., Bruno"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Pet Type *
                    </label>
                    <div className="flex gap-3">
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, petType: 'Dog' })}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                          formData.petType === 'Dog'
                            ? 'border-primary-500 bg-primary-50 text-primary-600'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Dog className="w-5 h-5" />
                        Dog
                      </button>
                      <button
                        type="button"
                        onClick={() => setFormData({ ...formData, petType: 'Cat' })}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-xl border-2 transition-all ${
                          formData.petType === 'Cat'
                            ? 'border-primary-500 bg-primary-50 text-primary-600'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <Cat className="w-5 h-5" />
                        Cat
                      </button>
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Breed *
                    </label>
                    <input
                      type="text"
                      name="breed"
                      value={formData.breed}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="e.g., Golden Retriever"
                    />
                  </div>
                </div>
              </div>

              {/* Service & Schedule */}
              <div className="pb-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-primary-500" />
                  Service & Schedule
                </h3>
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Service *
                    </label>
                    <select
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                    >
                      <option value="">Select service</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Date *
                    </label>
                    <input
                      type="date"
                      name="date"
                      value={formData.date}
                      onChange={handleChange}
                      required
                      min={new Date().toISOString().split('T')[0]}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Preferred Time *
                    </label>
                    <select
                      name="time"
                      value={formData.time}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all bg-white"
                    >
                      <option value="">Select time</option>
                      {timeSlots.map((time) => (
                        <option key={time} value={time}>
                          {time}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* Contact Info */}
              <div className="pb-6 border-b border-gray-100">
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <User className="w-5 h-5 text-primary-500" />
                  Your Information
                </h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="Your full name"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      WhatsApp Number *
                    </label>
                    <input
                      type="tel"
                      name="whatsapp"
                      value={formData.whatsapp}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all"
                      placeholder="08123456789"
                    />
                  </div>
                </div>
              </div>

              {/* Notes */}
              <div>
                <h3 className="text-lg font-bold text-gray-800 mb-4 flex items-center gap-2">
                  <FileText className="w-5 h-5 text-primary-500" />
                  Special Notes
                </h3>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleChange}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary-500 focus:ring-2 focus:ring-primary-100 outline-none transition-all resize-none"
                  placeholder="Any allergies, behavior notes, or special requests..."
                />
              </div>

              {/* Submit */}
              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <button type="submit" className="btn-primary flex-1 text-lg py-4">
                  <Send className="w-5 h-5" />
                  Submit Booking Request
                </button>
              </div>

              <p className="text-sm text-gray-500 text-center">
                Kami akan confirm availability via WhatsApp dalam 1-2 jam.
              </p>
            </form>
          </div>

          {/* Alternative CTA */}
          <div className="mt-8 text-center">
            <p className="text-gray-500 mb-3">Prefer to chat directly?</p>
            <a
              href="https://wa.me/6281234567890"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-accent-500 hover:text-accent-600 font-semibold transition-colors"
            >
              <MessageCircle className="w-5 h-5" />
              WhatsApp us directly
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Booking
