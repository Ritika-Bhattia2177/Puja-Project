export default function Footer() {
  return (
    <footer className="bg-gray-50 text-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 mb-2">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-orange-600 mb-2">🙏 Pooja Elegance</h2>
            <p className="text-gray-600">
              Your trusted platform for authentic puja services and spiritual guidance
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Quick Links</h3>
            <ul className="space-y-1">
              <li><a href="#home" className="text-gray-600 hover:text-orange-600 transition">Home</a></li>
              <li><a href="#categories" className="text-gray-600 hover:text-orange-600 transition">Categories</a></li>
              <li><a href="#samagri" className="text-gray-600 hover:text-orange-600 transition">Samagri</a></li>
              <li><a href="#how-it-works" className="text-gray-600 hover:text-orange-600 transition">How It Works</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Services</h3>
            <ul className="space-y-1">
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition">Book a Puja</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition">Find Priests</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition">Buy Samagri</a></li>
              <li><a href="#" className="text-gray-600 hover:text-orange-600 transition">Subscription</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">Contact Us</h3>
            <ul className="space-y-1 text-gray-600">
              <li>📧 info@poojaelegance.com</li>
              <li>📞 1800-POOJA</li>
              <li>📍 All India Service</li>
              <li>🕐 24/7 Support</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center">
            {/* Social Media */}
            <div className="flex gap-4 justify-center md:justify-start">
              <a href="#" className="text-gray-600 hover:text-orange-600 transition">
                <span className="text-2xl">📘</span>
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition">
                <span className="text-2xl">🐦</span>
              </a>
              <a href="#" className="text-gray-600 hover:text-orange-600 transition">
                <span className="text-2xl">📷</span>
              </a>
            </div>

            {/* Newsletter */}
            <div className="flex">
              <input 
                type="email" 
                placeholder="Enter your email"
                className="px-4 py-2 rounded-l-lg bg-white border text-gray-900 placeholder-gray-500 focus:outline-none"
              />
              <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded-r-lg transition">
                Subscribe
              </button>
            </div>

            {/* Legal */}
            <div className="flex gap-4 justify-center md:justify-end text-sm text-gray-600">
              <a href="#" className="hover:text-orange-600 transition">Privacy</a>
              <a href="#" className="hover:text-orange-600 transition">Terms</a>
              <a href="#" className="hover:text-orange-600 transition">Sitemap</a>
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="text-center text-gray-500 text-sm border-t border-gray-200 pt-4">
          <p>&copy; 2024 Pooja Elegance. All rights reserved. Bringing spirituality closer to you.</p>
        </div>
      </div>
    </footer>
  )
}
