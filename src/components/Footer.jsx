import { PawPrint, Instagram, Facebook, Youtube, MapPin, Phone, Mail, Clock, Heart, ExternalLink } from 'lucide-react'

const Footer = () => {
  const services = [
    { name: 'Pet Grooming', href: '#grooming' },
    { name: 'Pet Hotel', href: '#hotel' },
    { name: 'Pet Shop', href: '#shop' },
    { name: 'Vet Consultation', href: '#vet' },
  ]

  const shop = [
    { name: 'Dog Food', href: '#shop' },
    { name: 'Cat Food', href: '#shop' },
    { name: 'Grooming Supplies', href: '#shop' },
    { name: 'Toys & Accessories', href: '#shop' },
  ]

  const info = [
    { name: 'About Us', href: '#' },
    { name: 'Our Team', href: '#' },
    { name: 'Careers', href: '#', badge: "We're hiring!" },
    { name: 'Blog', href: '#' },
  ]

  const socials = [
    { name: 'Instagram', icon: Instagram, href: 'https://instagram.com/pawradise.id' },
    { name: 'Facebook', icon: Facebook, href: 'https://facebook.com/pawradise.id' },
    { name: 'TikTok', icon: Youtube, href: 'https://tiktok.com/@pawradise.id' },
  ]

  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gray-900 text-white">
      {/* Main footer */}
      <div className="container-custom mx-auto px-4 md:px-8 pt-16 pb-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-3 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                <PawPrint className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-heading font-bold">
                Paw<span className="text-primary-500">radise</span>
              </span>
            </a>
            <p className="text-gray-400 mb-6">
              Where Every Pet is Family
            </p>
            <div className="flex gap-3">
              {socials.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-primary-500 transition-colors"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="font-bold text-lg mb-4">Services</h4>
            <ul className="space-y-3">
              {services.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-primary-500 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-lg mb-4">Shop</h4>
            <ul className="space-y-3">
              {shop.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-primary-500 transition-colors"
                  >
                    {item.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Info */}
          <div>
            <h4 className="font-bold text-lg mb-4">Info</h4>
            <ul className="space-y-3">
              {info.map((item) => (
                <li key={item.name}>
                  <a
                    href={item.href}
                    className="text-gray-400 hover:text-primary-500 transition-colors inline-flex items-center gap-2"
                  >
                    {item.name}
                    {item.badge && (
                      <span className="text-xs bg-accent-500 text-white px-2 py-0.5 rounded-full">
                        {item.badge}
                      </span>
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <MapPin className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary-500" />
                  <span className="text-sm">
                    Jl. Kemang Raya No. 88<br />
                    Jakarta Selatan 12730
                  </span>
                </div>
              </li>
              <li>
                <a
                  href="tel:021555PAWS"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <Phone className="w-5 h-5 text-primary-500" />
                  <span className="text-sm">021-555-PAWS</span>
                </a>
              </li>
              <li>
                <a
                  href="mailto:hello@pawradise.id"
                  className="flex items-center gap-3 text-gray-400 hover:text-primary-500 transition-colors"
                >
                  <Mail className="w-5 h-5 text-primary-500" />
                  <span className="text-sm">hello@pawradise.id</span>
                </a>
              </li>
              <li>
                <div className="flex items-start gap-3 text-gray-400">
                  <Clock className="w-5 h-5 flex-shrink-0 mt-0.5 text-primary-500" />
                  <span className="text-sm">
                    Mon-Fri: 09:00-20:00<br />
                    Sat-Sun: 08:00-21:00
                  </span>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="container-custom mx-auto px-4 md:px-8 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-gray-400 text-sm">
              <span>&copy; {currentYear} Pawradise. All rights reserved.</span>
            </div>

            <div className="flex items-center gap-1 text-gray-400 text-sm">
              <span>Created with</span>
              <Heart className="w-4 h-4 text-red-500 fill-red-500" />
              <span>by</span>
              <a
                href="https://creativism.id"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary-500 hover:text-primary-400 transition-colors font-medium inline-flex items-center gap-1"
              >
                Creativism
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>

            <div className="flex items-center gap-4 text-sm">
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                Terms
              </a>
              <a href="#" className="text-gray-400 hover:text-primary-500 transition-colors">
                Privacy
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
