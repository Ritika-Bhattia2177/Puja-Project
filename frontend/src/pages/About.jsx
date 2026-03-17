import Navbar from '../components/Navbar'
import FooterSection from '../components/FooterSection'
import AboutSection from '../components/AboutSection'
import { useEffect, useState } from 'react'

export default function About() {
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  const coreValues = [
    {
      icon: "🧘‍♂️",
      title: "Authenticity",
      description: "We strictly adhere to Vedic traditions and scriptures to ensure every ritual is performed with absolute purity and correctness."
    },
    {
      icon: "🤝",
      title: "Trust & Transparency",
      description: "No hidden charges, authentic samagri, and clear communication. We build lasting relationships through honesty."
    },
    {
      icon: "🎓",
      title: "Expertise",
      description: "Our platform partners only with verified, highly educated, and experienced pandits from renowned gurukuls."
    },
    {
      icon: "🕊️",
      title: "Devotion",
      description: "We handle all the stressful logistics so you can immerse yourself completely in prayers and spiritual connection."
    }
  ]

  const milestones = [
    { year: "2020", title: "The Beginning", description: "Started with a small group of 5 pandits serving local communities." },
    { year: "2021", title: "Digital Launch", description: "Launched our first online booking platform to help devotees during the pandemic." },
    { year: "2022", title: "Pan-India Expansion", description: "Expanded our network to 50+ cities across India." },
    { year: "2023", title: "Premium Samagri", description: "Introduced our own line of 100% pure, lab-tested puja samagri bundles." },
  ]

  const teamMembers = [
    { name: "Acharya Ramashankar", role: "Head of Spiritual Affairs", bg: "bg-orange-100", icon: "🙏" },
    { name: "Dr. Vidya Prakash", role: "Chief Vedic Scholar", bg: "bg-yellow-100", icon: "📖" },
    { name: "Pandit Hariom Mishra", role: "Lead Coordinator (North)", bg: "bg-amber-100", icon: "📿" },
    { name: "Acharya Dev Shastri", role: "Lead Coordinator (South)", bg: "bg-red-100", icon: "🌺" }
  ]

  const faqs = [
    { q: "How do you verify your Pandits?", a: "All our pandits go through a stringent 5-step verification process, including background checks, scriptural knowledge testing by our Head Acharyas, and prior experience validation." },
    { q: "Do I need to arrange anything for the Puja?", a: "No! If you book a 'Puja with Samagri' package, our pandits will bring 100% of the required authentic materials. You just need to arrange basic household items like bowls and spoons." },
    { q: "Can I consult a Pandit before booking?", a: "Absolutely. We provide free introductory consultations to help you determine the exact puja, muhurat, and process needed for your specific situation." }
  ]

  return (
    <>
      <Navbar />
      <div className=" bg-orange-50/30">
        {/* The main About overview (reusing the component) */}
        <AboutSection />

        {/* Our Story / Vision Section */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="bg-orange-100 text-orange-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block">The Journey</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Our <span className="text-orange-600">Story & Vision</span></h2>
              <p className="text-lg text-gray-600 leading-relaxed">
                In today's fast-paced contemporary world, staying connected to our spiritual roots can be challenging. Finding authentic samagri, seeking out knowledgeable pandits, and organizing rituals often becomes a stressful logistical task rather than a peaceful spiritual experience. 
                <br/><br/>
                Pooja Elegance was founded with a single, clear vision: <strong>To bridge the gap between modern lifestyles and ancient traditions.</strong> We want every household to experience the divine energy and positivity of Vedic rituals without the hassle of unorganized planning.
              </p>
            </div>

            {/* Timeline / Milestones */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {milestones.map((milestone, idx) => (
                <div key={idx} className="bg-orange-50 rounded-2xl p-8 border border-orange-100 relative group hover:-translate-y-2 transition-transform duration-300">
                  <div className="text-4xl font-black text-orange-200 absolute top-4 right-4 group-hover:text-orange-300 transition-colors">{milestone.year}</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3 relative z-10">{milestone.title}</h3>
                  <p className="text-gray-600 relative z-10">{milestone.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Core Values */}
        <section className="py-20 bg-gradient-to-b from-orange-50 to-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="bg-orange-200 text-orange-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block">Our Pillars</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Core <span className="text-orange-600">Values</span></h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">The principles that guide us in delivering spiritual excellence.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
              {coreValues.map((value, idx) => (
                <div key={idx} className="flex gap-6 bg-white p-8 rounded-2xl shadow-sm hover:shadow-lg transition-shadow border border-gray-100">
                  <div className="flex-shrink-0 w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center text-3xl">
                    {value.icon}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                    <p className="text-gray-600 leading-relaxed">{value.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet Our Spiritual Leaders */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <span className="bg-orange-100 text-orange-800 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mb-4 inline-block">Expertise</span>
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Meet Our <span className="text-orange-600">Spiritual Leaders</span></h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">Guided by profound knowledge and decades of Vedic practice.</p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {teamMembers.map((member, idx) => (
                <div key={idx} className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6 text-center hover:shadow-xl transition-all duration-300">
                  <div className={`w-32 h-32 mx-auto rounded-full ${member.bg} flex items-center justify-center text-5xl mb-6 shadow-inner border-4 border-white ring-2 ring-gray-50`}>
                    {member.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1">{member.name}</h3>
                  <p className="text-orange-600 font-medium text-sm">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FAQ Section */}
        <section className="py-20 bg-gray-50/50 border-t border-gray-100">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            </div>
            
            <div className="space-y-6">
              {faqs.map((faq, idx) => (
                <div key={idx} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <h4 className="text-lg font-bold text-gray-900 mb-3 flex items-start gap-3">
                    <span className="text-orange-500">Q.</span> {faq.q}
                  </h4>
                  <p className="text-gray-600 pl-7 leading-relaxed">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="py-16 bg-white">
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center bg-gradient-to-r from-orange-600 to-orange-500 rounded-3xl p-12 shadow-xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-black opacity-10 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2"></div>
            
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6 relative z-10">Experience the Divine Assuarance</h2>
            <p className="text-orange-100 text-lg mb-10 max-w-2xl mx-auto relative z-10">
              Join the Pooja Elegance family and let us bring peace, prosperity, and divine blessings directly to your home with complete authenticity.
            </p>
            <button 
              onClick={() => window.dispatchEvent(new Event('open-booking-modal'))}
              className="bg-white text-orange-600 font-bold py-4 px-10 rounded-xl text-lg shadow-lg hover:bg-gray-50 hover:scale-105 transition-all duration-300 relative z-10"
            >
              Consult an Expert Pandit Now
            </button>
          </div>
        </section>
      </div>
      <FooterSection />
    </>
  )
}
