import Navbar from '../components/Navbar'
import ContactSection from '../components/ContactSection'
import FooterSection from '../components/FooterSection'
import { useEffect } from 'react'

export default function Contact() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const supportChannels = [
    {
      title: "WhatsApp Support",
      desc: "Fastest way to get help with ongoing pujas.",
      icon: "💬",
      action: "Chat Now",
      color: "bg-green-100 text-green-700",
      btnColor: "bg-green-600 hover:bg-green-700"
    },
    {
      title: "Talk to an Acharya",
      desc: "Free 15-minute consultation for Muhurat & Vidhi.",
      icon: "🕉️",
      action: "Book Call",
      color: "bg-orange-100 text-orange-700",
      btnColor: "bg-orange-600 hover:bg-orange-700"
    },
    {
      title: "Enterprise / Corporate",
      desc: "Bulk samagri or large corporate office havans.",
      icon: "🏢",
      action: "Email Us",
      color: "bg-blue-100 text-blue-700",
      btnColor: "bg-blue-600 hover:bg-blue-700"
    }
  ]

  return (
    <>
      <Navbar />
      <div className=" bg-gray-50 pb-12">
        
        {/* Contact Hero Banner */}
        <section className="bg-gradient-to-r from-orange-600 to-orange-500 pt-20 pb-32 px-4 relative overflow-hidden">
          {/* Decorative Background Elements */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-black opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
          
          <div className="max-w-4xl mx-auto text-center relative z-10">
            <span className="bg-orange-700/50 text-orange-50 px-4 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider mb-6 inline-block border border-orange-400">
              We are Here to Help
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              Let's Connect
            </h1>
            <p className="text-xl text-orange-100 max-w-2xl mx-auto leading-relaxed">
              Whether you have a question about our services, need help choosing the right puja, or want to consult a pandit, our team is always ready to assist you.
            </p>
          </div>
        </section>

        {/* Dedicated Support Channels - Overlapping the Hero Section */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 -mt-20">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {supportChannels.map((channel, idx) => (
              <div key={idx} className="bg-white rounded-2xl p-8 shadow-xl border border-gray-100 flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
                <div className={`w-16 h-16 rounded-full ${channel.color} flex items-center justify-center text-3xl mb-4`}>
                  {channel.icon}
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{channel.title}</h3>
                <p className="text-gray-600 mb-8 flex-grow">{channel.desc}</p>
                <button className={`w-full text-white font-bold py-3 rounded-lg transition-colors ${channel.btnColor} shadow-md`}>
                  {channel.action}
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Existing Contact Form & Info Component */}
        <div className="">
          <ContactSection />
        </div>

        {/* Detailed Map / Headquarters Section */}
        <section className="py-20 bg-white border-t border-gray-100 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our <span className="text-orange-600">Headquarters</span></h2>
                <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                  While our network of verified Pandits spans across 50+ cities in India, our central coordination and samagri dispatch operations happen from our sacred headquarters.
                </p>
                <div className="space-y-6">
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-orange-50 transition-colors">
                    <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-2xl flex-shrink-0 border border-orange-200 shadow-sm">🏢</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-xl mb-1">Central Hub</h4>
                      <p className="text-gray-600">New Delhi Municipal Council<br/>Connaught Place, New Delhi, India 110001</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-4 p-4 rounded-xl hover:bg-orange-50 transition-colors">
                    <div className="w-14 h-14 bg-orange-100 rounded-full flex items-center justify-center text-orange-600 text-2xl flex-shrink-0 border border-orange-200 shadow-sm">🕒</div>
                    <div>
                      <h4 className="font-bold text-gray-900 text-xl mb-1">Operating Hours</h4>
                      <p className="text-gray-600 leading-relaxed"><strong>Customer Support:</strong> 24/7 Available<br/><strong>HQ Office:</strong> Monday - Saturday (9:00 AM to 6:00 PM)</p>
                    </div>
                  </div>
                </div>
              </div>
              
              {/* Actual Embedded Google Map */}
              <div className="bg-gray-100 rounded-3xl h-[450px] w-full overflow-hidden shadow-2xl border-4 border-white ring-1 ring-gray-200">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14008.114827184245!2d77.2089851!3d28.6289016!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37b741d057%3A0xcdee88e47393c3f1!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1703698730420!5m2!1sen!2sin" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0 }} 
                  allowFullScreen="" 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Google Maps Location"
                ></iframe>
              </div>
            </div>
          </div>
        </section>

      </div>
      <FooterSection />
    </>
  )
}
