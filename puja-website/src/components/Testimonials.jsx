export default function Testimonials() {
  const testimonials = [
    {
      name: 'Rajesh Kumar',
      city: 'Mumbai',
      category: 'Wedding Puja',
      rating: 5,
      text: 'The puja was absolutely beautiful and meaningful. Pandit Sharma\'s expertise made our special day even more divine. Highly recommended!'
    },
    {
      name: 'Priya Sharma',
      city: 'Delhi',
      category: 'Griha Pravesh',
      rating: 5,
      text: 'Outstanding service! The team handled everything perfectly. Our new home felt blessed after the ceremony. Thank you so much!'
    },
    {
      name: 'Amit Patel',
      city: 'Bangalore',
      category: 'Business Opening',
      rating: 4.5,
      text: 'Professional and authentic. The business puja was conducted with great care and precision. Our business has been thriving since!'
    },
    {
      name: 'Sneha Gupta',
      city: 'Pune',
      category: 'Saraswati Puja',
      rating: 5,
      text: 'Best decision for my child\'s education. The puja was very peaceful and my child felt blessed. Great service overall!'
    },
    {
      name: 'Vikram Singh',
      city: 'Hyderabad',
      category: 'Navagraha Puja',
      rating: 4.8,
      text: 'Extremely knowledgeable priests and seamless coordination. Everything was perfect. A truly spiritual experience!'
    },
    {
      name: 'Anjali Mehta',
      city: 'Ahmedabad',
      category: 'Lakshmi Puja',
      rating: 5,
      text: 'The puja materials were pure and of highest quality. Pandit Kumar\'s chanting was mesmerizing. Absolutely worth it!'
    },
  ]

  return (
    <section id="testimonials" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">What Our Clients Say</h2>
          <p className="text-xl text-gray-600">
            Join thousands of satisfied customers who found their perfect spiritual experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-saffron-50 to-white rounded-lg p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 border-t-4 border-saffron-500"
            >
              {/* Stars */}
              <div className="flex items-center mb-4">
                {[...Array(5)].map((_, i) => (
                  <span 
                    key={i}
                    className={`text-xl ${i < Math.floor(testimonial.rating) ? 'text-yellow-400' : 'text-gray-300'}`}
                  >
                    ★
                  </span>
                ))}
              </div>

              {/* Quote */}
              <p className="text-gray-700 mb-6 italic">"{testimonial.text}"</p>

              {/* Author Info */}
              <div className="border-t border-saffron-200 pt-4">
                <p className="font-bold text-gray-900">{testimonial.name}</p>
                <p className="text-sm text-gray-600">{testimonial.city}</p>
                <p className="text-sm text-saffron-600 font-semibold">{testimonial.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
