export default function PujaCards() {
  const pujas = [
    {
      id: 1,
      name: 'Ganesh Puja',
      priest: 'Pandit Sharma',
      duration: '1 Hour',
      price: '₹2,500',
      rating: 4.8,
      reviews: 156,
      description: 'Worship of Lord Ganesh for new beginnings'
    },
    {
      id: 2,
      name: 'Lakshmi Puja',
      priest: 'Pandit Mishra',
      duration: '2 Hours',
      price: '₹3,500',
      rating: 4.9,
      reviews: 234,
      description: 'Puja for prosperity and wealth'
    },
    {
      id: 3,
      name: 'Saraswati Puja',
      priest: 'Pandit Gupta',
      duration: '1.5 Hours',
      price: '₹2,800',
      rating: 4.7,
      reviews: 189,
      description: 'Blessing for education and knowledge'
    },
    {
      id: 4,
      name: 'Durga Puja',
      priest: 'Pandit Singh',
      duration: '3 Hours',
      price: '₹4,500',
      rating: 5.0,
      reviews: 312,
      description: 'Powerful ritual for protection and strength'
    },
    {
      id: 5,
      name: 'Shiva Puja',
      priest: 'Pandit Verma',
      duration: '2.5 Hours',
      price: '₹3,800',
      rating: 4.8,
      reviews: 278,
      description: 'Meditation and spiritual awakening'
    },
    {
      id: 6,
      name: 'Navagraha Puja',
      priest: 'Pandit Kumar',
      duration: '2 Hours',
      price: '₹3,200',
      rating: 4.7,
      reviews: 201,
      description: 'Planetary alignment for wellness'
    },
  ]

  return (
    <section className="section bg-gradient-to-b from-white to-saffron-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Featured Puja Services</h2>
          <p className="text-xl text-gray-600">
            Select from our curated list of authentic puja services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {pujas.map((puja) => (
            <div 
              key={puja.id}
              className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-300 overflow-hidden border-b-4 border-saffron-500"
            >
              <div className="bg-gradient-to-r from-saffron-400 to-gold-400 h-32 flex items-center justify-center">
                <span className="text-5xl">🙏</span>
              </div>
              <div className="p-6">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{puja.name}</h3>
                <p className="text-gray-600 mb-4">{puja.description}</p>
                
                <div className="space-y-2 mb-4">
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Priest:</span> {puja.priest}
                  </p>
                  <p className="text-sm text-gray-700">
                    <span className="font-semibold">Duration:</span> {puja.duration}
                  </p>
                </div>

                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl font-bold text-saffron-600">{puja.price}</span>
                  <div className="flex items-center">
                    <span className="text-yellow-500 mr-1">★</span>
                    <span className="font-semibold">{puja.rating}</span>
                    <span className="text-gray-500 text-sm ml-1">({puja.reviews})</span>
                  </div>
                </div>

                <button className="btn-primary w-full">Book Now</button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
