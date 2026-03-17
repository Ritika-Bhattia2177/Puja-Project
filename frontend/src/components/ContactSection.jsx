export default function ContactSection() {
  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you! Your message has been sent successfully. We will get back to you shortly.')
  }

  return (
    <section id="contact" className="section bg-gradient-to-b from-orange-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            Get in <span className="text-orange-600">Touch</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Have questions about a specific puja or need help with a booking? Our spiritual guides are here to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          {/* Contact Info blocks */}
          <div className="lg:col-span-1 space-y-6">
            <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-orange-600 hover:shadow-lg transition-all transform hover:-translate-y-1">
              <span className="text-4xl mb-4 block">📍</span>
              <h4 className="font-bold text-gray-900 text-xl mb-2">Head Office</h4>
              <p className="text-gray-600 leading-relaxed">Pooja Elegance Spiritual Services<br/>Pan India Service Location</p>
            </div>
            
            <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-orange-600 hover:shadow-lg transition-all transform hover:-translate-y-1">
              <span className="text-4xl mb-4 block">📞</span>
              <h4 className="font-bold text-gray-900 text-xl mb-2">Call Us</h4>
              <p className="text-gray-600 leading-relaxed">+91 1800-POOJA<br/>Available Mon - Sun, 8am to 8pm</p>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md border-t-4 border-orange-600 hover:shadow-lg transition-all transform hover:-translate-y-1">
              <span className="text-4xl mb-4 block">✉️</span>
              <h4 className="font-bold text-gray-900 text-xl mb-2">Email Us</h4>
              <p className="text-gray-600 leading-relaxed">info@poojaelegance.com<br/>support@poojaelegance.com</p>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2 bg-white rounded-3xl shadow-xl p-8 md:p-10 border border-gray-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">Send Us a Message</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name</label>
                  <input 
                    type="text" 
                    required
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" 
                    placeholder="John Doe" 
                  />
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                  <input 
                    type="tel" 
                    required
                    className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" 
                    placeholder="+91 98765 43210" 
                  />
                </div>
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  required
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white" 
                  placeholder="john@example.com" 
                />
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">How can we help you?</label>
                <textarea 
                  rows="4" 
                  required
                  className="w-full px-5 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-orange-600 focus:border-transparent outline-none transition-all bg-gray-50 focus:bg-white resize-none" 
                  placeholder="Tell us about the puja you want to book or any questions you have..."
                ></textarea>
              </div>

              <button 
                type="submit" 
                className="w-full bg-gradient-to-r from-orange-600 to-orange-700 hover:from-orange-700 hover:to-orange-800 text-white font-bold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg hover:shadow-xl transform active:scale-95 text-lg"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  )
}
