import { useState, useEffect } from 'react'
import { Menu, X, PawPrint, Phone } from 'lucide-react'

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Services', href: '#services' },
    { name: 'Grooming', href: '#grooming' },
    { name: 'Pet Hotel', href: '#hotel' },
    { name: 'Pet Shop', href: '#shop' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ]

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/95 backdrop-blur-md shadow-soft' : 'bg-transparent'
    }`}>
      <div className="container-custom mx-auto px-4 md:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a href="#" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <PawPrint className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-heading font-bold text-gray-800">
              Paw<span className="text-primary-500">radise</span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="font-medium text-gray-600 hover:text-primary-500 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary-500 transition-all group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <a href="tel:021555PAWS" className="flex items-center gap-2 text-gray-600 hover:text-primary-500 transition-colors">
              <Phone className="w-4 h-4" />
              <span className="font-medium">021-555-PAWS</span>
            </a>
            <a href="#booking" className="btn-primary">
              Book Now
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-gray-600 hover:text-primary-500 transition-colors"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        <div className={`lg:hidden overflow-hidden transition-all duration-300 ${
          isOpen ? 'max-h-96 pb-6' : 'max-h-0'
        }`}>
          <div className="flex flex-col gap-4 pt-4 border-t border-gray-100">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="font-medium text-gray-600 hover:text-primary-500 transition-colors py-2"
              >
                {link.name}
              </a>
            ))}
            <div className="flex flex-col gap-3 pt-4 border-t border-gray-100">
              <a href="tel:021555PAWS" className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4" />
                <span className="font-medium">021-555-PAWS</span>
              </a>
              <a href="#booking" className="btn-primary text-center" onClick={() => setIsOpen(false)}>
                Book Now
              </a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
