export default function HowItWorks() {
  const steps = [
    {
      number: '1',
      title: 'Select Your Puja',
      description: 'Browse our comprehensive collection of puja services and choose the one that best suits your needs and preferences.'
    },
    {
      number: '2',
      title: 'Choose a Priest',
      description: 'Select from our verified and experienced priests with excellent ratings and reviews from previous clients.'
    },
    {
      number: '3',
      title: 'Schedule & Confirm',
      description: 'Pick your preferred date and time, and confirm your booking with our team for final arrangements.'
    },
    {
      number: '4',
      title: 'Prepare Materials',
      description: 'We provide you with a detailed checklist or deliver curated samagri right to your doorstep.'
    },
    {
      number: '5',
      title: 'Perform the Puja',
      description: 'The priest arrives at your location and performs the puja with complete dedication and authenticity.'
    },
    {
      number: '6',
      title: 'Receive Blessings',
      description: 'After the puja, receive divine blessings and sacred offerings from your priest.'
    },
  ]

  return (
    <section id="how-it-works" className="section bg-gradient-to-b from-saffron-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">How It Works</h2>
          <p className="text-xl text-gray-600">
            Book your puja in 6 simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="flex items-center justify-center h-12 w-12 rounded-full bg-saffron-600 text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <div className="ml-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
                  <p className="text-gray-600">{step.description}</p>
                </div>
              </div>
              
              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-12 left-6 w-0.5 h-24 bg-saffron-200"></div>
              )}
            </div>
          ))}
        </div>

        {/* Additional Info */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg p-8 border-l-4 border-saffron-600 shadow-md">
            <h3 className="text-2xl font-bold text-saffron-600 mb-2">24/7 Support</h3>
            <p className="text-gray-600">Our customer support team is always available to assist you</p>
          </div>
          <div className="bg-white rounded-lg p-8 border-l-4 border-saffron-600 shadow-md">
            <h3 className="text-2xl font-bold text-saffron-600 mb-2">Verified Priests</h3>
            <p className="text-gray-600">All our priests are certified and thoroughly background checked</p>
          </div>
          <div className="bg-white rounded-lg p-8 border-l-4 border-saffron-600 shadow-md">
            <h3 className="text-2xl font-bold text-saffron-600 mb-2">Money-Back Guarantee</h3>
            <p className="text-gray-600">100% satisfaction guaranteed or your money back</p>
          </div>
        </div>
      </div>
    </section>
  )
}
