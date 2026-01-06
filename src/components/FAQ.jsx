import { useState } from 'react'
import { ChevronDown, HelpCircle, MessageCircle } from 'lucide-react'

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: 'Apakah harus appointment atau bisa walk-in?',
      answer: 'Walk-in welcome untuk pet shop. Untuk grooming, sangat recommended appointment karena sering full terutama weekend. Pet hotel wajib booking minimal H-1.',
    },
    {
      question: 'Apakah ada batasan breed untuk grooming?',
      answer: 'Kami terima semua breeds! Untuk breed tertentu dengan special needs (brachycephalic, double coat, dll), groomer kami sudah trained khusus. Inform kami saat booking.',
    },
    {
      question: 'Berapa lama waktu grooming?',
      answer: 'Basic bath 1-2 jam, Full grooming 2-4 jam tergantung size, kondisi bulu, dan style yang diminta. Kami tidak rush karena kami prioritaskan comfort pet.',
    },
    {
      question: 'Pet saya aggressive/nervous, bisa di-groom?',
      answer: 'Bisa! Tim kami experienced dengan nervous pets. Kami akan approach dengan sabar dan gentle. Untuk extremely aggressive cases, mungkin perlu multiple sessions atau discuss dengan vet dulu.',
    },
    {
      question: 'Apakah produk di pet shop bisa diantar?',
      answer: 'Yes! Free delivery untuk order di atas Rp 500k di area Jakarta. Di bawah itu, delivery fee Rp 20k-40k tergantung area. Same day delivery jika order sebelum jam 2 siang.',
    },
    {
      question: 'Bagaimana sistem pembayaran?',
      answer: 'Kami menerima Cash, Debit Card, Credit Card (Visa, Mastercard), dan e-wallet (GoPay, OVO, DANA). Untuk pet hotel, pembayaran di muka saat drop-off.',
    },
    {
      question: 'Apakah ada garansi untuk grooming?',
      answer: 'Yes! Jika Anda tidak puas dengan hasil grooming, silakan hubungi kami dalam 24 jam dan kami akan fix tanpa biaya tambahan.',
    },
  ]

  return (
    <section className="section-padding bg-cream-50 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-0 w-1/2 h-full bg-gradient-to-r from-white/50 to-transparent -z-10" />

      <div className="container-custom mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Header */}
          <div className="lg:sticky lg:top-32">
            <span className="inline-block px-4 py-2 bg-primary-50 text-primary-500 rounded-full text-sm font-semibold mb-4">
              FAQ
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-800 mb-6">
              Frequently Asked <span className="gradient-text">Questions</span>
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Punya pertanyaan? Kami punya jawabannya. Kalau tidak ada di sini, langsung chat kami!
            </p>

            {/* Direct contact */}
            <div className="bg-white rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-accent-100 rounded-2xl flex items-center justify-center">
                  <MessageCircle className="w-7 h-7 text-accent-500" />
                </div>
                <div>
                  <p className="text-sm text-gray-500">Masih ada pertanyaan?</p>
                  <a
                    href="https://wa.me/6281234567890"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-accent-500 hover:text-accent-600 transition-colors"
                  >
                    Chat dengan kami via WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* FAQ Accordion */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className={`bg-white rounded-2xl overflow-hidden shadow-soft transition-all duration-300 ${
                  openIndex === index ? 'ring-2 ring-primary-500' : ''
                }`}
              >
                <button
                  onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                  className="w-full flex items-center justify-between p-6 text-left"
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                      openIndex === index ? 'bg-primary-500' : 'bg-primary-50'
                    }`}>
                      <HelpCircle className={`w-5 h-5 transition-colors ${
                        openIndex === index ? 'text-white' : 'text-primary-500'
                      }`} />
                    </div>
                    <span className={`font-semibold transition-colors ${
                      openIndex === index ? 'text-primary-500' : 'text-gray-800'
                    }`}>
                      {faq.question}
                    </span>
                  </div>
                  <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`} />
                </button>
                <div className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}>
                  <div className="px-6 pb-6 pl-20">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default FAQ
