import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'
import FooterSection from '../components/FooterSection'

const zodiacSigns = [
  { name: 'Aries', icon: '♈', color: 'from-red-500 to-rose-600', text: 'text-red-500', element: 'Fire', planet: 'Mars', trait: 'Courageous & Energetic' },
  { name: 'Taurus', icon: '♉', color: 'from-emerald-500 to-green-600', text: 'text-emerald-600', element: 'Earth', planet: 'Venus', trait: 'Reliable & Patient' },
  { name: 'Gemini', icon: '♊', color: 'from-amber-400 to-yellow-500', text: 'text-amber-500', element: 'Air', planet: 'Mercury', trait: 'Adaptable & Smart' },
  { name: 'Cancer', icon: '♋', color: 'from-slate-400 to-gray-500', text: 'text-slate-500', element: 'Water', planet: 'Moon', trait: 'Loyal & Emotional' },
  { name: 'Leo', icon: '♌', color: 'from-orange-400 to-red-500', text: 'text-orange-500', element: 'Fire', planet: 'Sun', trait: 'Confident & Generous' },
  { name: 'Virgo', icon: '♍', color: 'from-teal-500 to-emerald-600', text: 'text-teal-600', element: 'Earth', planet: 'Mercury', trait: 'Analytical & Kind' },
  { name: 'Libra', icon: '♎', color: 'from-pink-400 to-rose-400', text: 'text-pink-500', element: 'Air', planet: 'Venus', trait: 'Diplomatic & Fair' },
  { name: 'Scorpio', icon: '♏', color: 'from-purple-600 to-indigo-700', text: 'text-purple-600', element: 'Water', planet: 'Pluto', trait: 'Passionate & Brave' },
  { name: 'Sagittarius', icon: '♐', color: 'from-violet-500 to-purple-600', text: 'text-violet-500', element: 'Fire', planet: 'Jupiter', trait: 'Optimistic & Funny' },
  { name: 'Capricorn', icon: '♑', color: 'from-stone-600 to-slate-800', text: 'text-stone-600', element: 'Earth', planet: 'Saturn', trait: 'Disciplined & Tenacious' },
  { name: 'Aquarius', icon: '♒', color: 'from-cyan-400 to-blue-500', text: 'text-cyan-500', element: 'Air', planet: 'Uranus', trait: 'Deep & Imaginative' },
  { name: 'Pisces', icon: '♓', color: 'from-sky-400 to-indigo-500', text: 'text-sky-500', element: 'Water', planet: 'Neptune', trait: 'Affectionate & Wise' },
]

const mantrasList = [
  "Om Namah Shivaya", "Om Shri Ganeshaya Namah", "Om Dum Durgayei Namah", 
  "Om Namo Narayanaya", "Gayatri Mantra", "Om Sham Shanaishcharaye Namah",
  "Om Hanumate Namah", "Om Shram Shreem Shroum Sah Ketave Namah"
]
const pujasList = [
  "Lord Ganesha Puja", "Navagraha Shanti Puja", "Rudra Abhishek", 
  "Goddess Saraswati Puja", "Maha Lakshmi Puja", "Hanuman Chalisa Path",
  "Satyanarayan Katha", "Kaal Sarp Dosh Nivaran"
]
const dosList = [
  "Wear your daily lucky color to attract prosperity", "Offer clean water or food to local birds", 
  "Meditate for 15 minutes facing the East", "Express gratitude to a mentor or elder today", 
  "Chant your ruling planet's mantra 108 times", "Light a ghee lamp or diya at dusk"
]
const dontsList = [
  "Avoid major arguments or ego clashes with family", "Refrain from taking massive uncalculated financial risks", 
  "Do not skip meals or neglect your hydration today", "Avoid signing highly critical legal papers post sunset", 
  "Resist the urge to overthink past failures", "Refrain from wearing completely dark or black clothing today"
]

const categoriesData = {
  health: [
    "A sense of poor health or weakness could pervade your day. Investigate underlying causes and consider appropriate medical intervention.",
    "Your vitality is high today! Channel this energy into a productive workout or a refreshing outdoor walk.",
    "Be mindful of your posture and physical strain. Take small breaks to stretch and relax your muscles to avoid tension."
  ],
  career: [
    "While your eagerness to work is high, avoid rushing into tasks; hasty actions might yield undesired outcomes. Proceed with careful planning.",
    "A unique opportunity for leadership may present itself today. Don't hesitate to share your innovative ideas with superiors.",
    "Teamwork is your greatest asset right now. Collaborating closely with diverse colleagues will help you overcome a major hurdle."
  ],
  finances: [
    "Credit card transactions might lead to complications, including card malfunctions or extended processing delays. Be cautious.",
    "An unexpected avenue of minor income could brighten your day. It’s a good time to review your immediate savings goals.",
    "Avoid making impulsive purchases. Focusing on long-term value over short-term gratification will protect your wealth."
  ],
  relationship: [
    "Previous misunderstandings with your love partner will dissolve, paving the way for a fresh start. Rekindling positive relations is heavily favored.",
    "Communication is exceptionally smooth today. It’s the perfect moment to discuss future plans and align your deeply held visions.",
    "Give your partner some space while maintaining emotional warmth. Independent growth will strengthen your bond."
  ],
  family: [
    "Prepare for minor friction at home. Patience and a calm demeanor will be required to restore the natural harmony of your household.",
    "A joyous family gathering or a simple shared meal will bring immense comfort and remind you of your invaluable roots.",
    "An elder family member may offer profound advice. Listen intently, as their wisdom holds the key to a dilemma you face."
  ],
  friends: [
    "Reconciliation with a long-lost friend could be on the horizon, rekindling a cherished bond you've deeply missed.",
    "Your social circle is buzzing with vibrant energy. Step out and enjoy the lively company—it will lift your spirits immensely.",
    "A friend may lean on you for support today. Your empathetic listening ear will provide them with exactly what they need."
  ],
  travel: [
    "There is a strong possibility that you will finally go for a long-distance trip you had planned to some exotic destination.",
    "Short commutes could be slightly frustrating today. Plan your routes carefully and allow extra time to prevent unnecessary stress.",
    "It’s an excellent day to explore your own city. Be a tourist in your hometown and discover hidden local gems."
  ],
  personalGrowth: [
    "Improved communication skills will enable you to understand people and appeal to their emotions, creating a stronger connection.",
    "A sudden moment of spiritual clarity will help you release past resentments. Embrace this mental freedom wholeheartedly.",
    "You will find immense satisfaction in learning a new complex skill or hobby today. Your mind is highly receptive."
  ],
  physique: [
    "Bask in the joy of being fit and fabulous, knowing that your external radiance perfectly mirrors your inner vitality.",
    "Experimenting with a fresh, bold style or a new grooming routine will successfully boost your self-confidence to new heights.",
    "Focus on restorative practices today. A gentle skincare routine or a relaxing bath will do wonders for your physical aura."
  ]
};

export default function Horoscope() {
  const [selectedSign, setSelectedSign] = useState(zodiacSigns[4])
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0])
  const [prediction, setPrediction] = useState(null)
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 600)
    return () => clearTimeout(timer)
  }, [selectedSign, selectedDate])

  useEffect(() => {
    const seed = selectedSign.name.length + selectedDate.replace(/-/g, '').length;
    
    // Seeded random pseudo-generator
    const random = (min, max, offset) => {
      const x = Math.sin(seed + offset) * 10000;
      return Math.floor((x - Math.floor(x)) * (max - min + 1)) + min;
    }

    const getCategoryData = (key, minScore, maxScore, offset) => {
      const score = random(minScore, maxScore, offset);
      const texts = categoriesData[key];
      const textIndex = random(0, texts.length - 1, offset + 100);
      return { score, text: texts[textIndex] };
    };

    const colors = ['Crimson Red', 'Pale Blue', 'Emerald Green', 'Golden Yellow', 'Pure White', 'Silver', 'Magenta', 'Navy Blue', 'Saffron', 'Lavender']
    
    setPrediction({
      overall: random(65, 98, 1),
      luckyColor: colors[random(0, colors.length - 1, 2)],
      luckyNumbers: `${random(1, 9, 3)}, ${random(10, 30, 4)}, ${random(31, 60, 5)}`,
      luckyTime: `${random(1, 11, 6)}:00 ${random(0, 1, 7) ? 'AM' : 'PM'} - ${random(1, 11, 8)}:00 ${random(0, 1, 9) ? 'AM' : 'PM'}`,
      compatibility: zodiacSigns[random(0, 11, 10)].name,
      overview: `The cosmos is aligning uniquely in your favor today. You're entering a phase of reflection and sudden momentum! Efforts in your personal endeavors will gather praise from peers and superiors alike. Keep up your positive spirit and stay open to sudden spiritual encounters. Trust your intuition entirely today—it will guide you towards something highly rewarding.`,
      
      health: getCategoryData('health', 20, 98, 11),
      career: getCategoryData('career', 30, 98, 12),
      finances: getCategoryData('finances', 20, 98, 13),
      relationship: getCategoryData('relationship', 40, 98, 14),
      family: getCategoryData('family', 10, 98, 15),
      friends: getCategoryData('friends', 50, 98, 16),
      travel: getCategoryData('travel', 10, 98, 17),
      personalGrowth: getCategoryData('personalGrowth', 60, 98, 18),
      physique: getCategoryData('physique', 40, 98, 19),

      spiritualAdvice: {
        mantra: mantrasList[random(0, mantrasList.length - 1, 20)],
        puja: pujasList[random(0, pujasList.length - 1, 21)],
        do: dosList[random(0, dosList.length - 1, 22)],
        dont: dontsList[random(0, dontsList.length - 1, 23)]
      }
    })
  }, [selectedSign, selectedDate])

  const formatDate = (dateString) => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' }
    return new Date(dateString).toLocaleDateString('en-US', options)
  }

  const shareHoroscope = () => alert(`Successfully copied your daily horoscope link for ${selectedSign.name}!`)

  const getScoreColor = (score) => {
    if (score < 40) return 'text-red-500';
    if (score < 70) return 'text-orange-500';
    if (score < 85) return 'text-blue-500';
    return 'text-emerald-500';
  }

  // Icons array matched to categories
  const categoriesRender = prediction ? [
    { title: "Health", data: prediction.health, icon: "❤️", bg: "bg-red-50" },
    { title: "Career", data: prediction.career, icon: "💼", bg: "bg-blue-50" },
    { title: "Finances", data: prediction.finances, icon: "💸", bg: "bg-emerald-50" },
    { title: "Relationship", data: prediction.relationship, icon: "👫", bg: "bg-pink-50" },
    { title: "Family", data: prediction.family, icon: "🏠", bg: "bg-orange-50" },
    { title: "Friends", data: prediction.friends, icon: "👥", bg: "bg-yellow-50" },
    { title: "Travel", data: prediction.travel, icon: "✈️", bg: "bg-indigo-50" },
    { title: "Personal Growth", data: prediction.personalGrowth, icon: "🌱", bg: "bg-purple-50" },
    { title: "Physique & Style", data: prediction.physique, icon: "✨", bg: "bg-teal-50" },
  ] : [];

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col font-sans transition-colors duration-500">
      <Navbar />

      <main className="flex-1 w-full flex flex-col items-center">
        
        {/* HERO BANNER */}
        <section className="relative w-full pt-16 pb-36 overflow-hidden flex flex-col items-center justify-center">
          <div className="absolute inset-0 bg-gradient-to-b from-orange-100/60 via-yellow-50/30 to-slate-50 pointer-events-none"></div>
          <div className="absolute top-[-10%] right-[-5%] w-[40vw] h-[40vw] bg-gradient-to-bl from-orange-300/30 to-yellow-200/30 rounded-full blur-[100px] mix-blend-multiply animate-pulse"></div>
          <div className="absolute top-[20%] left-[-10%] w-[35vw] h-[35vw] bg-gradient-to-tr from-rose-200/30 to-orange-200/30 rounded-full blur-[100px] mix-blend-multiply animate-pulse" style={{ animationDelay: '2s' }}></div>

          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto w-full">
            <div className="mb-6 inline-flex items-center justify-center space-x-2 bg-white/60 backdrop-blur-md px-5 py-2 rounded-full border border-orange-200 shadow-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-orange-500"></span>
              </span>
              <span className="text-orange-700 font-bold text-xs uppercase tracking-widest">Free Daily Insights</span>
            </div>
            
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-extrabold text-slate-800 tracking-tight drop-shadow-sm mb-6">
              Your Daily <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-500 via-red-500 to-yellow-500">Horoscope</span>
            </h1>
            <p className="text-lg md:text-xl text-slate-600 font-medium mb-12 max-w-2xl mx-auto leading-relaxed">
              Align with the cosmos. Discover your daily astrological insights, lucky elements, and personalized spiritual guidance.
            </p>

            <div className="flex flex-col sm:flex-row justify-center items-center gap-6 w-full max-w-3xl mx-auto bg-white/80 backdrop-blur-xl p-4 rounded-3xl shadow-[0_8px_30px_rgb(0,0,0,0.06)] border border-white">
              <div className="w-full sm:w-1/2 text-left relative group">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-2">Select Zodiac Sign</label>
                <div className="relative">
                  <select
                    value={selectedSign.name}
                    onChange={(e) => setSelectedSign(zodiacSigns.find(s => s.name === e.target.value))}
                    className="w-full appearance-none bg-slate-50/50 hover:bg-slate-50 border border-slate-200 text-slate-800 py-3.5 px-5 pr-10 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-bold text-lg cursor-pointer transition-all"
                  >
                    {zodiacSigns.map(sign => <option key={sign.name} value={sign.name}>{sign.icon} {sign.name}</option>)}
                  </select>
                  <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-5 text-slate-400 group-hover:text-orange-500 transition-colors">
                    <svg className="fill-current h-5 w-5" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
                  </div>
                </div>
              </div>

              <div className="w-full sm:w-1/2 text-left relative group">
                <label className="block text-xs font-bold text-slate-400 uppercase tracking-widest mb-1.5 ml-2">Select Date</label>
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full bg-slate-50/50 hover:bg-slate-50 border border-slate-200 text-slate-800 py-3.5 px-5 rounded-2xl focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 font-bold text-lg cursor-pointer transition-all"
                />
              </div>
            </div>
          </div>
        </section>

        {/* MAIN CONTENT BODY */}
        <section className={`relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-20 w-full pb-24 transition-opacity duration-500 ${isAnimating ? 'opacity-50 scale-[0.98]' : 'opacity-100 scale-100'}`}>
          {prediction && (
            <div className="space-y-8">
              
              {/* Identity Card */}
              <div className="bg-white rounded-[2rem] shadow-[0_8px_40px_rgb(0,0,0,0.06)] border border-slate-100 p-6 sm:p-10 relative overflow-hidden">
                <div className="flex flex-col lg:flex-row justify-between items-center gap-10 relative z-10">
                  <div className="flex items-center gap-6 w-full lg:w-1/3">
                    <div className={`w-28 h-28 bg-gradient-to-br ${selectedSign.color} rounded-3xl flex items-center justify-center text-white text-5xl shadow-xl shadow-slate-200 transform hover:scale-105 transition-transform duration-300`}>
                      {selectedSign.icon}
                    </div>
                    <div>
                      <h2 className="text-4xl font-extrabold text-slate-800 mb-1">{selectedSign.name}</h2>
                      <p className="text-slate-500 font-medium tracking-wide">{formatDate(selectedDate)}</p>
                    </div>
                  </div>
                  <div className="flex justify-center gap-4 sm:gap-8 w-full lg:w-1/3 lg:border-x border-slate-100 lg:px-8">
                    <div className="text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Element</p>
                      <p className="font-bold text-slate-800">{selectedSign.element}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Planet</p>
                      <p className="font-bold text-slate-800">{selectedSign.planet}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1">Trait</p>
                      <p className="font-bold text-slate-800 truncate px-1 max-w-[100px]">{selectedSign.trait}</p>
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-y-6 gap-x-8 w-full lg:w-1/3">
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><span className="text-orange-500">★</span> Overall Luck</p>
                      <p className="text-3xl font-black text-orange-500">{prediction.overall}%</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><span className="text-orange-500">🎨</span> Color</p>
                      <p className="text-xl font-bold text-slate-800 capitalize">{prediction.luckyColor}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><span className="text-orange-500">🔢</span> Numbers</p>
                      <p className="text-xl font-bold text-slate-800">{prediction.luckyNumbers}</p>
                    </div>
                    <div>
                      <p className="text-[11px] font-bold text-slate-400 uppercase tracking-widest mb-1 flex items-center gap-1"><span className="text-orange-500">❤️</span> Match</p>
                      <p className="text-xl font-bold text-slate-800">{prediction.compatibility}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 2-Column Overview + Spiritual Section */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2 bg-white rounded-[2rem] shadow-sm border border-slate-100 p-8 sm:p-10 relative">
                  <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-3">
                    <span className="bg-orange-100 text-orange-600 w-10 h-10 rounded-xl flex items-center justify-center">✧</span> Today's Overview
                  </h3>
                  <p className="text-slate-600 leading-relaxed text-lg mb-8 relative z-10 text-justify">
                    {prediction.overview}
                  </p>
                  <div className="bg-gradient-to-r from-slate-50 to-orange-50/30 rounded-2xl p-5 border border-slate-100 flex gap-5 items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-white rounded-full shadow-sm flex items-center justify-center text-xl shrink-0">⏱️</div>
                      <div>
                        <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Auspicious Time (Muhurat)</p>
                        <p className="font-bold text-slate-800 text-lg">{prediction.luckyTime}</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-slate-800 via-slate-900 to-black rounded-[2rem] p-8 overflow-hidden relative shadow-xl">
                  <div className="absolute -top-10 -right-10 w-40 h-40 bg-orange-500 rounded-full blur-[50px] opacity-30"></div>
                  <div className="relative z-10 flex flex-col h-full justify-between">
                    <div>
                      <div className="flex gap-2 mb-3">
                        <span className="bg-white/10 text-orange-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest backdrop-blur-sm border border-white/5">Spiritual Path</span>
                      </div>
                      <h4 className="text-2xl font-bold text-white mb-2 leading-tight">Remedy Puja: <br/><span className="text-orange-400">{prediction.spiritualAdvice.puja}</span></h4>
                      <p className="text-slate-400 text-sm leading-relaxed mb-6">
                        Counter planetary blockages. Book this recommended authentic vedic puja online inside our platform.
                      </p>
                    </div>
                    <button onClick={() => window.dispatchEvent(new Event("open-booking-modal"))} className="w-full bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white font-bold py-4 px-6 rounded-xl transition-all shadow-lg transform hover:-translate-y-0.5 flex items-center justify-center gap-2">
                       Book Puja Now
                    </button>
                  </div>
                </div>
              </div>

              {/* 9-GRID CATEGORIES (NEW) */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pt-4">
                {categoriesRender.map((cat, idx) => (
                  <div key={idx} className="bg-white rounded-3xl shadow-[0_4px_20px_rgb(0,0,0,0.03)] border border-slate-100 p-6 sm:p-7 hover:shadow-lg transition-shadow duration-300 relative overflow-hidden group">
                    {/* Hover Top Border line */}
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-orange-300 to-orange-500 transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500"></div>
                    
                    <div className="flex justify-between items-center mb-5">
                      <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center text-lg ${cat.bg}`}>
                          {cat.icon}
                        </div>
                        <h4 className="text-lg font-bold text-slate-800">{cat.title}</h4>
                      </div>
                      <span className={`text-xl font-black ${getScoreColor(cat?.data?.score || 0)}`}>
                        {cat?.data?.score || 0}%
                      </span>
                    </div>
                    
                    <p className="text-sm text-slate-600 leading-relaxed min-h-[60px]">
                      {cat.data?.text || "..."}
                    </p>
                  </div>
                ))}
              </div>

            </div>
          )}
        </section>
      </main>

      <FooterSection />
    </div>
  )
}
