import { useState, useEffect } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const location = useLocation()
  const navigate = useNavigate()

  useEffect(() => {
    const handleOpenModal = () => setIsModalOpen(true);
    window.addEventListener('open-booking-modal', handleOpenModal);
    return () => window.removeEventListener('open-booking-modal', handleOpenModal);
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen)
  }

  const handleBookPuja = () => {
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
  }

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/pujas?search=${encodeURIComponent(searchQuery)}`)
      setSearchQuery('')
      setIsOpen(false)
    }
  }

  const navLinks = [
    { label: 'Home', href: '/' },
    { label: 'Pujas', href: '/pujas' },
    { label: 'Samagri', href: '/samagri' },
    { label: 'Horoscope', href: '/horoscope' },
    { label: 'Panchang', href: '/panchang' },
    { label: 'About', href: '/about' },
  ]

  return (
    <>
      <nav className="sticky top-0 z-40 bg-white/90 backdrop-blur-md shadow-sm border-b border-orange-200/50">
        <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20 gap-4 lg:gap-8">
            {/* Logo */}
            <Link to="/" className="flex-shrink-0 flex items-center cursor-pointer hover:scale-105 transition-transform duration-300">
              <h1 className="text-2xl sm:text-3xl font-bold bg-gradient-to-r from-orange-600 to-yellow-500 bg-clip-text text-transparent">Pooja Elegance</h1>
              <span className="text-orange-500 ml-1 text-2xl">🙏</span>
            </Link>

            {/* Desktop Navigation Menu */}
            <div className="hidden xl:flex items-center gap-6 2xl:gap-8">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  className={`font-semibold text-sm hover:text-orange-600 transition-all duration-300 relative group ${
                    location.pathname === link.href ? 'text-orange-600' : 'text-slate-700'
                  }`}
                >
                  {link.label}
                  <span className={`absolute bottom-[-4px] left-0 h-0.5 bg-orange-500 transition-all duration-300 ${
                    location.pathname === link.href ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}></span>
                </Link>
              ))}
            </div>

            {/* Global Search Bar (Desktop/Tablet) */}
            <div className="hidden md:flex flex-1 max-w-md mx-auto xl:mx-0">
              <form onSubmit={handleSearch} className="w-full relative group">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400 group-focus-within:text-orange-500 transition-colors">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                </div>
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search for puja and rituals..."
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-full pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-orange-500/50 focus:bg-white focus:border-orange-500 transition-all shadow-inner"
                />
              </form>
            </div>

            {/* Right side CTA Button */}
            <div className="hidden md:flex flex-shrink-0 items-center gap-3">
              <button 
                onClick={handleBookPuja}
                className="bg-white border-2 border-orange-500 text-orange-600 hover:bg-orange-50 font-bold px-5 py-2 rounded-full transition-all duration-300 shadow-sm hover:shadow-md transform hover:-translate-y-0.5 whitespace-nowrap text-sm whitespace-nowrap"
              >
                Book Now
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden flex items-center gap-3">
              {/* Small Mobile Search toggle can go here later if needed, keeping simple for now */}
              <button
                onClick={toggleMenu}
                className="inline-flex items-center justify-center p-2 rounded-md text-orange-600 hover:text-orange-700 hover:bg-orange-50 focus:outline-none transition-all duration-300"
              >
                <span className="sr-only">Open main menu</span>
                {!isOpen ? (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                  </svg>
                ) : (
                  <svg className="block h-6 w-6" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                  </svg>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`md:hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-screen opacity-100' : 'max-h-0 opacity-0 overflow-hidden'}`}>
          <div className="px-4 pt-2 pb-6 space-y-1 sm:px-3 bg-white/95 backdrop-blur-md border-t border-orange-100 shadow-xl">
            
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="mb-4 mt-2">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search pujas..."
                  className="w-full bg-slate-50 border border-slate-200 text-slate-800 text-sm rounded-xl pl-10 pr-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                  <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/></svg>
                </div>
              </div>
            </form>

            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className={`block px-3 py-2 rounded-md text-base font-medium transition-all duration-300 ${
                  location.pathname === link.href
                    ? 'bg-orange-100 text-orange-700 font-bold'
                    : 'text-gray-700 hover:bg-orange-50 hover:text-orange-600'
                }`}
                onClick={toggleMenu}
              >
                {link.label}
              </Link>
            ))}
            <button 
              onClick={() => { handleBookPuja(); toggleMenu(); }}
              className="w-full mt-4 bg-gradient-to-r from-orange-600 to-orange-700 text-white font-bold px-4 py-3 rounded-xl shadow-md active:scale-95 transition-transform"
            >
              Book Puja Now
            </button>
          </div>
        </div>
      </nav>

      {/* Booking Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[9999] overflow-y-auto" aria-labelledby="modal-title" role="dialog" aria-modal="true">
          <div className="flex min-h-screen items-center justify-center p-4 text-center sm:p-0">
            <div className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm transition-opacity" aria-hidden="true" onClick={closeModal}></div>
            <span className="hidden sm:inline-block sm:align-middle sm:h-screen" aria-hidden="true">&#8203;</span>
            <div className="relative transform bg-white rounded-2xl text-left overflow-hidden shadow-2xl transition-all sm:my-8 sm:w-full sm:max-w-lg z-10 w-full mx-4 border border-gray-100">
              <button 
                onClick={closeModal} 
                className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors p-2 rounded-full hover:bg-gray-100"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
              </button>
              <div className="bg-white px-6 pt-6 pb-6 mt-2 sm:p-8">
                <div className="sm:flex sm:items-start">
                  <div className="mx-auto flex-shrink-0 flex items-center justify-center h-16 w-16 rounded-full bg-orange-50 sm:mx-0 sm:h-14 sm:w-14 shadow-inner border border-orange-100">
                    <span className="text-3xl">🕉️</span>
                  </div>
                  <div className="mt-4 text-center sm:mt-0 sm:ml-5 sm:text-left w-full">
                    <h3 className="text-2xl leading-7 font-extrabold text-gray-900 mb-1" id="modal-title">
                      Book a Sacred Puja
                    </h3>
                    <p className="text-sm text-gray-500 mb-6 font-medium">Fill in your details and we'll connect with you.</p>
                    <form className="space-y-5">
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Select Puja</label>
                        <select className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 px-4 py-3 shadow-sm transition-all pb-3 appearance-none">
                          <option>Ganesh Puja</option>
                          <option>Satyanarayan Puja</option>
                          <option>Rudrabhishek</option>
                          <option>Navagraha Shanti</option>
                          <option>Other</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">Preferred Date</label>
                        <input type="date" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 px-4 py-3 shadow-sm transition-all" />
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Full Name</label>
                          <input type="text" placeholder="John Doe" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 px-4 py-3 shadow-sm transition-all" />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold text-gray-700 mb-1.5">Phone Number</label>
                          <input type="tel" placeholder="+91 XXXXX XXXXX" className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 px-4 py-3 shadow-sm transition-all" />
                        </div>
                      </div>
                      <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-1.5">City / Location</label>
                        <input type="text" placeholder="Delhi, Mumbai, etc." className="w-full bg-gray-50 border border-gray-200 text-gray-900 rounded-xl focus:ring-2 focus:ring-orange-500/50 focus:border-orange-500 px-4 py-3 shadow-sm transition-all" />
                      </div>
                    </form>
                  </div>
                </div>
              </div>
              <div className="bg-gray-50/80 backdrop-blur-sm px-6 py-4 sm:px-8 sm:flex sm:flex-row-reverse border-t border-gray-100">
                <button
                  type="button"
                  onClick={() => {
                    alert("Demo: Booking Request Submitted!");
                    closeModal();
                  }}
                  className="w-full inline-flex justify-center items-center rounded-xl shadow-md px-6 py-3 bg-gradient-to-r from-orange-600 to-orange-500 text-base font-bold text-white hover:from-orange-700 hover:to-orange-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:ml-3 sm:w-auto sm:text-sm transition-all"
                >
                  Confirm Booking <span className="ml-2">→</span>
                </button>
                <button
                  type="button"
                  onClick={closeModal}
                  className="mt-3 w-full inline-flex justify-center rounded-xl border border-gray-300 shadow-sm px-6 py-3 bg-white text-base font-bold text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 sm:mt-0 sm:ml-3 sm:w-auto sm:text-sm transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
