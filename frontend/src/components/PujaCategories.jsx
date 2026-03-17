export default function PujaCategories() {
  const categories = [
    { icon: '💍', name: 'Wedding', description: 'Marriage rituals and ceremonies' },
    { icon: '🎉', name: 'Celebration', description: 'Birthday and anniversary pujas' },
    { icon: '🏡', name: 'Griha Pravesh', description: 'Home entry and blessing' },
    { icon: '👶', name: 'Naming Ceremony', description: 'Newborn naming rituals' },
    { icon: '🎓', name: 'Saraswati', description: 'Education and knowledge blessings' },
    { icon: '💼', name: 'Business', description: 'Business opening and success pujas' },
  ]

  return (
    <section id="categories" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Our Puja Categories</h2>
          <p className="text-xl text-gray-600">
            Explore our wide range of authentic puja services
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-saffron-50 to-white border-2 border-saffron-200 rounded-lg p-8 hover:shadow-lg transition-shadow duration-300 cursor-pointer"
            >
              <div className="text-5xl mb-4">{category.icon}</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{category.name}</h3>
              <p className="text-gray-600">{category.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
