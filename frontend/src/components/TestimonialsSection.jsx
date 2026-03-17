export default function TestimonialsSection() {
  const testimonials = [
    {
      id: 1,
      name: 'Rajesh Kumar',
      location: 'Mumbai',
      rating: 5,
      review: 'The puja was performed very professionally. The pandit was knowledgeable and performed all rituals with complete devotion. Highly recommended!',
      avatar: '👨‍💼'
    },
    {
      id: 2,
      name: 'Priya Sharma',
      location: 'Delhi',
      rating: 5,
      review: 'Excellent service from booking to execution. The samagri was pure and authentic. Our griha pravesh puja was absolutely divine. Thank you!',
      avatar: '👩‍💼'
    },
    {
      id: 3,
      name: 'Vikram Patel',
      location: 'Bangalore',
      rating: 4.5,
      review: 'Great experience with the team. The pandit arrived on time and performed the puja with utmost sincerity. Will definitely book again soon!',
      avatar: '👨‍💼'
    },
  ]

  const renderStars = (rating) => {
    return (
      <div className="flex items-center gap-1">
        {[...Array(5)].map((_, index) => (
          <span key={index} className={`text-xl ${index < Math.floor(rating) ? 'text-yellow-400' : index < rating ? 'text-yellow-300' : 'text-gray-300'}`}>
            ★
          </span>
        ))}
        <span className="text-sm text-gray-600 ml-2">({rating})</span>
      </div>
    )
  }

  return (
    <section id="testimonials" className="py-20 bg-gradient-to-b from-white to-orange-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-gray-900 mb-4">
            What Our <span className="text-orange-600">Customers Say</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Join thousands of satisfied customers who have experienced authentic pujas and received divine blessings
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.id}
              className="bg-white rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 p-8 border-t-4 border-orange-600"
            >
              {/* Quote Icon */}
              <div className="text-5xl text-orange-200 mb-4 leading-none">
                "
              </div>

              {/* Review Text */}
              <p className="text-gray-700 mb-6 text-base leading-relaxed italic">
                {testimonial.review}
              </p>

              {/* Divider */}
              <div className="border-b border-gray-200 mb-6"></div>

              {/* Customer Info */}
              <div className="flex items-center gap-4 mb-4">
                {/* Avatar */}
                <div className="text-4xl">{testimonial.avatar}</div>
                
                {/* Name and Location */}
                <div>
                  <h4 className="font-bold text-gray-900 text-lg">{testimonial.name}</h4>
                  <p className="text-gray-600 text-sm">{testimonial.location}</p>
                </div>
              </div>

              {/* Rating Stars */}
              <div className="flex items-center justify-between">
                {renderStars(testimonial.rating)}
              </div>
            </div>
          ))}
        </div>

        {/* Rating Summary */}
        <div className="bg-gradient-to-r from-orange-100 to-yellow-100 rounded-xl p-8 md:p-12 border border-orange-300">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">4.8/5</div>
              <div className="flex justify-center gap-1 mb-3">
                {[...Array(5)].map((_, index) => (
                  <span key={index} className="text-2xl text-yellow-400">★</span>
                ))}
              </div>
              <p className="text-gray-700 font-semibold">Average Rating</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">50K+</div>
              <p className="text-gray-700 font-semibold">Happy Customers</p>
            </div>
            <div>
              <div className="text-4xl font-bold text-orange-600 mb-2">99%</div>
              <p className="text-gray-700 font-semibold">Satisfaction Rate</p>
            </div>
          </div>
        </div>

        {/* Video Testimonial CTA */}
        <div className="mt-16 text-center">
          <h3 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
            See What Our Customers Say in Their Own Words
          </h3>
          <button className="bg-orange-600 hover:bg-orange-700 text-white font-bold px-10 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 hover:shadow-2xl text-lg shadow-lg active:scale-95">
            Watch Customer Stories
          </button>
        </div>

        {/* Trust Badges */}
        <div className="mt-16 grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <div className="text-4xl mb-3">✓</div>
            <h4 className="font-bold text-gray-900 mb-2">Verified Reviews</h4>
            <p className="text-gray-600 text-sm">All reviews from real customers</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <div className="text-4xl mb-3">🏆</div>
            <h4 className="font-bold text-gray-900 mb-2">Award Winning</h4>
            <p className="text-gray-600 text-sm">Recognized for excellence</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <div className="text-4xl mb-3">💬</div>
            <h4 className="font-bold text-gray-900 mb-2">Always Listening</h4>
            <p className="text-gray-600 text-sm">We value customer feedback</p>
          </div>
          <div className="text-center p-6 bg-white rounded-lg shadow-md hover:shadow-xl transition-all duration-300 transform hover:scale-105 hover:-translate-y-2">
            <div className="text-4xl mb-3">🤝</div>
            <h4 className="font-bold text-gray-900 mb-2">Community Driven</h4>
            <p className="text-gray-600 text-sm">Built by and for spirituality</p>
          </div>
        </div>
      </div>
    </section>
  )
}
