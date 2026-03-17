export default function FooterSection() {
  const currentYear = new Date().getFullYear()

  const quickLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Pujas', href: '#pujas' },
    { name: 'Samagri', href: '#samagri' },
    { name: 'About', href: '#about' },
    { name: 'Contact', href: '#contact' },
  ]

  const contactInfo = [
    { icon: '📧', label: 'Email', value: 'info@poojaelegance.com' },
    { icon: '📞', label: 'Phone', value: '+91 1800-POOJA' },
    { icon: '📍', label: 'Address', value: 'Pan India Service' },
    { icon: '⏰', label: 'Hours', value: '24/7 Available' },
  ]

  const socialLinks = [
    { icon: '📘', name: 'Facebook', url: '#' },
    { icon: '🐦', name: 'Twitter', url: '#' },
    { icon: '📷', name: 'Instagram', url: '#' },
    { icon: '▶️', name: 'YouTube', url: '#' },
  ]

  return (
    <footer className="bg-orange-50 border-t border-orange-100 text-gray-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
          {/* About Section */}
          <div>
            <h3 className="text-lg font-bold text-orange-600 mb-1 flex items-center gap-2">
              🙏 Pooja Elegance
            </h3>
            <p className="text-gray-600 mb-1 leading-tight">
              Bringing authentic Vedic pujas and spiritual rituals to your home with certified pandits and premium samagri.
            </p>
            <div className="flex items-center gap-2 text-orange-500">
              <span>⭐⭐⭐⭐⭐</span>
              <span className="text-sm text-gray-500">(4.8/5 from 50K+ reviews)</span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">Quick Links</h4>
            <ul className="space-y-1">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a
                    href={link.href}
                    className="text-gray-600 hover:text-orange-600 transition-colors duration-300 flex items-center gap-2"
                  >
                    <span className="text-orange-500">→</span>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">Contact Us</h4>
            <div className="space-y-1">
              {contactInfo.map((contact, index) => (
                <div key={index} className="flex items-start gap-3">
                  <span className="text-lg mt-1">{contact.icon}</span>
                  <div className="flex flex-col">
                    <span className="text-gray-500 text-sm">{contact.label}</span>
                    <span className="text-gray-900 font-semibold">{contact.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Newsletter & Social */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-1">Stay Connected</h4>
            
            {/* Newsletter */}
            <div className="mb-8">
              <p className="text-gray-600 text-sm mb-1">Subscribe for exclusive offers and updates</p>
              <div className="flex shadow-sm rounded-lg overflow-hidden">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 border border-gray-200 border-r-0 text-gray-900 placeholder-gray-400 focus:outline-none flex-grow bg-white"
                />
                <button className="bg-orange-600 hover:bg-orange-700 text-white px-4 py-2 transition-colors duration-300 font-semibold border border-orange-600">
                  Join
                </button>
              </div>
            </div>

            {/* Social Links */}
            <h5 className="text-gray-900 font-bold mb-1">Follow Us</h5>
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.url}
                  className="w-8 h-8 bg-white border border-gray-200 hover:border-orange-600 hover:bg-orange-50 text-gray-600 hover:text-orange-600 rounded-full flex items-center justify-center transition-all duration-300 transform hover:scale-110 shadow-sm text-lg"
                  title={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-orange-200 py-4"></div>

        {/* Footer Bottom */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center">
          {/* Copyright */}
          <div className="text-center md:text-left">
            <p className="text-gray-600">
              &copy; {currentYear} <span className="text-orange-600 font-bold">Pooja Elegance</span>. All rights reserved.
            </p>
          </div>

          {/* Center Links */}
          <div className="flex justify-center gap-6 text-sm text-gray-500 text-center">
            <a href="#" className="hover:text-orange-600 transition-colors">Privacy Policy</a>
            <span>•</span>
            <a href="#" className="hover:text-orange-600 transition-colors">Terms of Service</a>
            <span>•</span>
            <a href="#" className="hover:text-orange-600 transition-colors">Sitemap</a>
          </div>

          {/* Trust Badge */}
          <div className="text-center md:text-right">
            <p className="text-gray-600 text-sm">
              <span className="text-orange-500">✓</span> Certified & Verified Platform
            </p>
          </div>
        </div>

        {/* Additional Info */}
        <div className="mt-8 p-6 bg-white rounded-xl border border-orange-100 shadow-sm hover:shadow-md transition-all duration-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="transform hover:scale-105 transition-all duration-300 p-4">
              <div className="text-lg font-bold text-orange-600 mb-1">500+</div>
              <p className="text-gray-600">Certified Pandits</p>
            </div>
            <div className="transform hover:scale-105 transition-all duration-300 p-4">
              <div className="text-lg font-bold text-orange-600 mb-1">50K+</div>
              <p className="text-gray-600">Happy Devotees</p>
            </div>
            <div className="transform hover:scale-105 transition-all duration-300 p-4">
              <div className="text-lg font-bold text-orange-600 mb-1">100+</div>
              <p className="text-gray-600">Types of Pujas</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
