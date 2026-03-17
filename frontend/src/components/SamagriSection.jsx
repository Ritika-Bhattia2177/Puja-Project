export default function SamagriSection() {
  const samagri = [
    {
      category: 'Flowers & Garlands',
      items: ['Marigold Garlands', 'Rose Petals', 'Jasmine Flowers', 'Hibiscus Flowers'],
      icon: '🌸'
    },
    {
      category: 'Holy Items',
      items: ['Incense Sticks', 'Holy Water', 'Ghee Lamps', 'Holy Ash'],
      icon: '🕯️'
    },
    {
      category: 'Dry Ingredients',
      items: ['Sandalwood Powder', 'Kumkum', 'Turmeric', 'Camphor'],
      icon: '🌾'
    },
    {
      category: 'Ritual Items',
      items: ['Sacred Beads', 'Mudra Items', 'Prayer Bells', 'Holy Thread'],
      icon: '📿'
    },
  ]

  return (
    <section id="samagri" className="section bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="section-title">Puja Samagri (Materials)</h2>
          <p className="text-xl text-gray-600">
            Everything you need for a complete and authentic puja experience
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {samagri.map((category, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-white to-saffron-50 rounded-lg p-6 border-2 border-saffron-200 hover:border-saffron-500 transition-all duration-300"
            >
              <div className="text-4xl mb-4">{category.icon}</div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">{category.category}</h3>
              <ul className="space-y-2">
                {category.items.map((item, itemIndex) => (
                  <li key={itemIndex} className="flex items-center text-gray-700">
                    <span className="text-saffron-600 mr-2">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <button className="btn-secondary w-full mt-6">Buy Bundle</button>
            </div>
          ))}
        </div>

        {/* Bulk Order CTA */}
        <div className="mt-12 bg-gradient-to-r from-saffron-100 to-gold-100 rounded-lg p-8 text-center border-2 border-saffron-300">
          <h3 className="text-2xl font-bold text-gray-900 mb-2">Need Custom Samagri Bundles?</h3>
          <p className="text-gray-700 mb-6">We offer customized samagri packages for bulk orders</p>
          <button className="btn-primary">Contact Us for Bulk Orders</button>
        </div>
      </div>
    </section>
  )
}
