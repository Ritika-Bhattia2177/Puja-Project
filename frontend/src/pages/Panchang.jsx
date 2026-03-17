import React, { useState, useEffect } from 'react';
import Navbar from '../components/Navbar';
import FooterSection from '../components/FooterSection';

const Panchang = () => {
  const [selectedDate, setSelectedDate] = useState(() => {
    const today = new Date();
    return today.toISOString().split('T')[0];
  });
  
  const [panchangData, setPanchangData] = useState(null);

  useEffect(() => {
    // Simulated Panchang calculation based on selected date
    const d = new Date(selectedDate);
    const seed = d.getTime();
    
    // Pseudo-random generation for display purposes
    const tithis = ["Shukla Paksha Pratipada", "Shukla Paksha Dwitiya", "Krishna Paksha Ashtami", "Shukla Paksha Ekadashi", "Purnima", "Amavasya"];
    const nakshatras = ["Ashwini", "Bharani", "Krittika", "Rohini", "Mrigashira", "Ardra", "Punarvasu", "Pushya"];
    const yogas = ["Vishkumbha", "Priti", "Ayushman", "Saubhagya", "Shobhana", "Atiganda", "Sukarma"];
    const karanas = ["Bava", "Balava", "Kaulava", "Taitila", "Gara", "Vanija", "Vishti"];
    const rasis = ["Mesha (Aries)", "Vrishabha (Taurus)", "Mithuna (Gemini)", "Karka (Cancer)", "Simha (Leo)", "Kanya (Virgo)"];
    const aayanam = ["Uttarayan", "Dakshinayan"];
    const ritu = ["Vasant (Spring)", "Grishma (Summer)", "Varsha (Monsoon)", "Sharad (Autumn)", "Hemant (Pre-winter)", "Shishir (Winter)"];
    const paksha = ["Shukla Paksha", "Krishna Paksha"];

    // Select based on seed
    const pseudoRand = (arr, offset=0) => arr[(seed + offset) % arr.length];

    const sunrise = `0${6 + (seed%2)}:${10 + (seed%40)} AM`;
    const sunset = `${17 + (seed%2)}:${10 + (seed%40)} PM`;

    setPanchangData({
      tithi: pseudoRand(tithis, 0),
      nakshatra: pseudoRand(nakshatras, 1),
      yoga: pseudoRand(yogas, 2),
      karana: pseudoRand(karanas, 3),
      suryaRasi: pseudoRand(rasis, 4),
      chandraRasi: pseudoRand(rasis, 5),
      aayanam: pseudoRand(aayanam, 6),
      ritu: pseudoRand(ritu, 7),
      paksha: pseudoRand(paksha, 8),
      sunrise,
      sunset,
      moonrise: `0${7 + (seed%4)}:${10 + (seed%40)} PM`,
      moonset: `0${5 + (seed%3)}:${10 + (seed%40)} AM`,
      abhijitMuhurat: "11:45 AM - 12:35 PM",
      rahuKalam: "13:30 PM - 15:00 PM",
      yamaganda: "06:00 AM - 07:30 AM",
      gulikaiKalam: "09:00 AM - 10:30 AM",
      durMuhurtham: "15:00 PM - 15:45 PM",
      // Additional mock data for new sections
      tithiEnd: `0${8 + (seed%3)}:${10 + (seed%45)} AM`,
      nextTithi: pseudoRand(tithis, 1),
      nakshatraEnd: `0${5 + (seed%4)}:${10 + (seed%45)} AM`,
      nextNakshatra: pseudoRand(nakshatras, 2),
      yogaEnd: `0${7 + (seed%3)}:${10 + (seed%45)} AM`,
      nextYoga: pseudoRand(yogas, 3),
      tamilSeason: "Ilavenil",
      moonPhase: `${114 + (seed%150)}/360`,
      day: "Mangal vaara",
      nextFullMoon: "2 April 2026",
      nextNewMoon: "19 March 2026",
      dayName: d.toLocaleDateString('en-IN', { weekday: 'long' })
    });
  }, [selectedDate]);

  if (!panchangData) return <div className="min-h-screen flex items-center justify-center">Loading...</div>;

  return (
    <>
      <Navbar />
      <main className="flex-1 w-full bg-slate-50 min-h-screen">
      <div className="bg-gradient-to-r from-orange-400 to-red-500 py-12 md:py-20 text-white relative overflow-hidden">
        {/* Abstract Background Patterns */}
        <div className="absolute top-0 left-0 w-64 h-64 bg-white opacity-10 rounded-full mix-blend-overlay filter blur-3xl animate-blob"></div>
        <div className="absolute bottom-0 right-0 w-80 h-80 bg-yellow-300 opacity-20 rounded-full mix-blend-overlay filter blur-3xl animate-blob animation-delay-2000"></div>
        
        <div className="max-w-7xl mx-auto px-4 relative z-10 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-4 drop-shadow-md">Hindu Panchang</h1>
          <p className="text-xl text-orange-50 max-w-2xl mx-auto font-medium mb-8">
            Detailed daily planetary and astrological information based on Vedic Astrology
          </p>

          <div className="bg-white/20 backdrop-blur-md rounded-2xl p-4 inline-flex flex-col md:flex-row items-center gap-4 border border-white/30 shadow-xl">
            <span className="font-semibold text-lg drop-shadow-sm">Select Date:</span>
            <input 
              type="date" 
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="px-4 py-2 rounded-xl text-slate-800 font-bold focus:outline-none focus:ring-4 focus:ring-orange-300 transition-all cursor-pointer bg-white"
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-12">
        {/* Core Daily Overview */}
        <div className="bg-white rounded-3xl shadow-xl overflow-hidden mb-12 border border-orange-100">
          <div className="bg-orange-50 border-b border-orange-100 p-6 flex flex-col md:flex-row justify-between items-center bg-gradient-to-r from-orange-50 to-yellow-50">
            <div className="flex items-center gap-4">
              <div className="p-3 bg-white rounded-xl shadow-sm text-orange-500 text-3xl">🗓️</div>
              <div>
                <h2 className="text-2xl font-bold text-slate-800">
                  {new Date(selectedDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}
                </h2>
                <p className="text-orange-600 font-semibold">{panchangData.dayName} • {panchangData.paksha}</p>
              </div>
            </div>
            <div className="flex gap-6 mt-4 md:mt-0">
              <div className="text-center">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-1">Sunrise</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">🌅 {panchangData.sunrise}</span>
              </div>
              <div className="text-center">
                <span className="text-slate-500 text-xs font-bold uppercase tracking-wider block mb-1">Sunset</span>
                <span className="font-semibold text-slate-800 flex items-center gap-1">🌇 {panchangData.sunset}</span>
              </div>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 divide-y md:divide-y-0 md:divide-x divide-slate-100">
            {[
              { icon: '🌙', label: 'Tithi', value: panchangData.tithi, desc: 'Lunar Day' },
              { icon: '⭐', label: 'Nakshatra', value: panchangData.nakshatra, desc: 'Lunar Mansion' },
              { icon: '🧘', label: 'Yoga', value: panchangData.yoga, desc: 'Solar-Lunar Angle' },
              { icon: '⚖️', label: 'Karana', value: panchangData.karana, desc: 'Half-Lunar Day' }
            ].map((item, idx) => (
              <div key={idx} className="p-6 hover:bg-orange-50/50 transition-colors group">
                <div className="flex items-start gap-4">
                  <span className="text-3xl group-hover:scale-110 transition-transform">{item.icon}</span>
                  <div>
                    <h3 className="text-slate-500 font-medium text-sm">{item.label} (<span className="text-xs">{item.desc}</span>)</h3>
                    <p className="text-lg font-bold text-slate-800 mt-1">{item.value}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Detailed Grids */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Planetary Positions */}
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 lg:p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="p-2 bg-blue-100 text-blue-600 rounded-lg">🌎</span> 
              Planetary Positions
            </h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-600 font-medium flex items-center gap-2">☀️ Sun Sign (Surya Rasi)</span>
                <span className="font-bold text-slate-800">{panchangData.suryaRasi}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-600 font-medium flex items-center gap-2">🌕 Moon Sign (Chandra Rasi)</span>
                <span className="font-bold text-slate-800">{panchangData.chandraRasi}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-600 font-medium">Aayanam</span>
                <span className="font-bold text-slate-800">{panchangData.aayanam}</span>
              </div>
              <div className="flex justify-between items-center p-4 bg-slate-50 rounded-xl border border-slate-100">
                <span className="text-slate-600 font-medium">Ritu (Season)</span>
                <span className="font-bold text-slate-800">{panchangData.ritu}</span>
              </div>
            </div>
          </div>

          {/* Auspicious Timings */}
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 lg:p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="p-2 bg-green-100 text-green-600 rounded-lg">✨</span> 
              Auspicious Timings
            </h3>
            <div className="space-y-4">
              <div className="p-5 bg-green-50 rounded-xl border border-green-100 relative overflow-hidden group hover:shadow-md transition-all">
                <div className="absolute right-0 top-0 bottom-0 w-2 bg-green-500"></div>
                <h4 className="text-green-800 font-bold mb-1">Abhijit Muhurat</h4>
                <p className="text-green-600 text-sm">Most auspicious time of the day</p>
                <div className="mt-3 font-mono font-bold text-slate-800">{panchangData.abhijitMuhurat}</div>
              </div>
              
              <div className="p-4 border border-slate-100 rounded-xl flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Amrit Kalam</h4>
                  <p className="text-slate-500 text-xs">Good time for work</p>
                </div>
                <span className="font-mono text-sm font-semibold">10:45 AM - 12:15 PM</span>
              </div>
            </div>
          </div>

          {/* Inauspicious Timings */}
          <div className="bg-white rounded-3xl shadow-lg border border-slate-100 p-6 lg:p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
              <span className="p-2 bg-red-100 text-red-600 rounded-lg">⚠️</span> 
              Inauspicious Timings
            </h3>
            <div className="space-y-4">
              <div className="p-4 bg-red-50 rounded-xl border border-red-100 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-red-800 text-sm flex items-center gap-1">Rahu Kalam</h4>
                  <p className="text-red-600/70 text-xs mt-1">Avoid starting new work</p>
                </div>
                <span className="font-mono text-sm font-bold text-red-900">{panchangData.rahuKalam}</span>
              </div>

              <div className="p-4 bg-orange-50 rounded-xl border border-orange-100 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-orange-800 text-sm">Yamaganda</h4>
                  <p className="text-orange-600/70 text-xs mt-1">Death time</p>
                </div>
                <span className="font-mono text-sm font-bold text-orange-900">{panchangData.yamaganda}</span>
              </div>

              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">Gulikai Kalam</h4>
                  <p className="text-slate-500 text-xs mt-1">Blossoming time</p>
                </div>
                <span className="font-mono text-sm font-bold text-slate-700">{panchangData.gulikaiKalam}</span>
              </div>
            </div>
          </div>
        </div> {/* Close Detailed Grids! */}

        {/* NEW SECTIONS ADDED FROM SCREENSHOT */}
        
        {/* Daily Timings Summary */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 lg:p-8 mt-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Daily Timings Summary</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {/* Sunrise */}
            <div className="flex flex-col xl:flex-row items-center gap-3 lg:gap-4 bg-orange- text-center xl:text-left min-w-0 50/50 p-4 rounded-2xl border border-orange-100">
              <div className="w-12 h-12 flex-shrink-0 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-500 text-2xl">🌅</div>
              <div className="min-w-0 break-words w-full">
                <p className="text-sm font-bold text-slate-800">Sunrise</p>
                <p className="text-sm font-semibold text-slate-600">{panchangData.sunrise}</p>
              </div>
            </div>
            {/* Sunset */}
            <div className="flex flex-col xl:flex-row items-center gap-3 lg:gap-4 bg-orange- text-center xl:text-left min-w-0 100/50 p-4 rounded-2xl border border-orange-200">
              <div className="w-12 h-12 flex-shrink-0 bg-white rounded-xl shadow-sm flex items-center justify-center text-orange-600 text-2xl">🌇</div>
              <div className="min-w-0 break-words w-full">
                <p className="text-sm font-bold text-slate-800">Sunset</p>
                <p className="text-sm font-semibold text-slate-600">{panchangData.sunset}</p>
              </div>
            </div>
            {/* Moonrise */}
            <div className="flex flex-col xl:flex-row items-center gap-3 lg:gap-4 bg-indigo- text-center xl:text-left min-w-0 50 p-4 rounded-2xl border border-indigo-100">
              <div className="w-12 h-12 flex-shrink-0 bg-white rounded-xl shadow-sm flex items-center justify-center text-indigo-500 text-2xl">🌊</div>
              <div className="min-w-0 break-words w-full">
                <p className="text-sm font-bold text-slate-800">Moonrise</p>
                <p className="text-sm font-semibold text-slate-600">{panchangData.moonrise}</p>
              </div>
            </div>
            {/* Moonset */}
            <div className="flex flex-col xl:flex-row items-center gap-3 lg:gap-4 bg-blue- text-center xl:text-left min-w-0 50 p-4 rounded-2xl border border-blue-100">
              <div className="w-12 h-12 flex-shrink-0 bg-white rounded-xl shadow-sm flex items-center justify-center text-blue-500 text-2xl">🌙</div>
              <div className="min-w-0 break-words w-full">
                <p className="text-sm font-bold text-slate-800">Moonset</p>
                <p className="text-sm font-semibold text-slate-600">{panchangData.moonset}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Transition Timing */}
        <div className="bg-[#fcf7f2] rounded-3xl shadow-sm border border-[#faeade] p-6 lg:p-8 mt-8">
          <h3 className="text-xl font-bold text-slate-800 mb-6">Transition Timing</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-6">
            {/* Tithi Ends */}
            <div className="bg-white p-5 rounded-2xl border border-pink-200 flex flex-col xl:flex-row justify-between items-center text-center xl:text-left shadow-sm gap-2">
              <div>
                <p className="font-bold text-slate-800">Tithi Ends</p>
                <p className="text-xs text-slate-500 mt-1">Next: {panchangData.nextTithi}</p>
              </div>
              <span className="font-bold text-pink-600">{panchangData.tithiEnd}</span>
            </div>
            {/* Nakshatra */}
            <div className="bg-white p-5 rounded-2xl border border-orange-300 flex flex-col xl:flex-row justify-between items-center text-center xl:text-left shadow-sm gap-2">
              <div>
                <p className="font-bold text-slate-800">Nakshatra</p>
                <p className="text-xs text-slate-500 mt-1">Next: {panchangData.nextNakshatra}</p>
              </div>
              <span className="font-bold text-orange-600">{panchangData.nakshatraEnd}</span>
            </div>
            {/* Yoga Ends */}
            <div className="bg-white p-5 rounded-2xl border border-emerald-300 flex flex-col xl:flex-row justify-between items-center text-center xl:text-left shadow-sm gap-2">
              <div>
                <p className="font-bold text-slate-800">Yoga Ends</p>
                <p className="text-xs text-slate-500 mt-1">Next: {panchangData.nextYoga}</p>
              </div>
              <span className="font-bold text-emerald-600">{panchangData.yogaEnd}</span>
            </div>
          </div>
        </div>

        {/* Moon Phases & Quick Reference */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          
          {/* Upcoming Moon Phases */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-slate-800 mb-4">Upcoming Moon Phases</h3>
            
            <div className="bg-slate-900 rounded-2xl p-6 relative overflow-hidden flex justify-between items-center group">
              <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black pointer-events-none"></div>
              {/* Star dots */}
              <div className="absolute w-1 h-1 bg-white rounded-full top-4 left-10 opacity-50"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-8 left-1/4 opacity-80"></div>
              <div className="absolute w-1.5 h-1.5 bg-white rounded-full bottom-4 left-1/3 opacity-40"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-6 right-1/3 opacity-70"></div>
              
              <div className="relative z-10">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-1">NEXT FULL MOON</p>
                <p className="text-white font-medium">{panchangData.nextFullMoon}</p>
              </div>
              <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-white via-slate-100 to-slate-300 shadow-[0_0_20px_rgba(255,255,255,0.6)]"></div>
            </div>

            <div className="bg-slate-900 rounded-2xl p-6 relative overflow-hidden flex justify-between items-center group">
               <div className="absolute inset-0 opacity-40 mix-blend-screen bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-blue-900 via-slate-900 to-black pointer-events-none"></div>
              {/* Star dots */}
              <div className="absolute w-1 h-1 bg-white rounded-full top-4 left-10 opacity-50"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-8 left-1/4 opacity-80"></div>
              <div className="absolute w-1.5 h-1.5 bg-white rounded-full bottom-4 left-1/3 opacity-40"></div>
              <div className="absolute w-1 h-1 bg-white rounded-full top-6 right-1/3 opacity-70"></div>
              
              <div className="relative z-10">
                <p className="text-xs font-bold text-slate-300 uppercase tracking-widest mb-1">NEXT NEW MOON</p>
                <p className="text-white font-medium">{panchangData.nextNewMoon}</p>
              </div>
              <div className="relative z-10 w-10 h-10 rounded-full border-l-4 border-b-4 border-white transform -rotate-45 ml-2"></div>
            </div>

          </div>

          {/* Quick Reference */}
          <div className="bg-white rounded-3xl shadow-sm border border-slate-100 p-6 lg:p-8">
            <h3 className="text-xl font-bold text-slate-800 mb-6">Quick Reference</h3>
            <div className="grid grid-cols-2 gap-y-6 gap-x-4">
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Season (Ritu)</p>
                <p className="font-bold text-slate-800">{panchangData.ritu.split(' ')[0]}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Paksha</p>
                <p className="font-bold text-slate-800">{panchangData.paksha}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Tamil Season</p>
                <p className="font-bold text-slate-800">{panchangData.tamilSeason}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Moon Phase</p>
                <p className="font-bold text-slate-800">{panchangData.moonPhase}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Ayana</p>
                <p className="font-bold text-slate-800">{panchangData.aayanam}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 mb-1">Day</p>
                <p className="font-bold text-slate-800">{panchangData.day}</p>
              </div>
            </div>
          </div>

        </div>
        
        {/* End of Main Core Container */}
      </div>
    </main>
    <FooterSection />
    </>
  );
};

export default Panchang;
