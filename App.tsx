
import React, { useState, useEffect } from 'react';
import { Language, GalleryItem, Room } from './types';
import { TRANSLATIONS, ROOMS, GALLERY, LANDMARKS, POPULAR_FACILITIES, ALL_FACILITIES } from './constants';
import { generateVideoFromImage, hasApiKey, openKeySelector } from './services/geminiService';

// --- Sub-components ---

const Header: React.FC<{ lang: Language, setLang: (l: Language) => void }> = ({ lang, setLang }) => {
  const t = TRANSLATIONS[lang];
  
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-zinc-900/95 backdrop-blur-md border-b border-zinc-800">
      {/* Premium Gold Line at the very top */}
      <div className="h-[2px] w-full gold-bg"></div>
      
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between py-1.5 px-4 md:px-6 gap-2 md:gap-6">
        {/* Logo - Sleek and compact */}
        <div className="flex items-center">
          <img 
            src="https://i.ibb.co/VWDwbM7t/313136553-removebg-preview.png" 
            alt="Benelux Hotel Logo" 
            className="h-10 md:h-16 w-auto transform transition-transform hover:scale-105 object-contain"
          />
        </div>

        <div className="flex flex-col md:flex-row items-center gap-3 md:gap-6 w-full md:w-auto pb-1.5 md:pb-0">
          {/* Language Selector */}
          <div className="flex gap-4 bg-zinc-800/80 px-4 py-1 rounded-full border border-zinc-700 shadow-inner">
            {(['sq', 'en', 'de'] as Language[]).map(l => (
              <button
                key={l}
                onClick={() => setLang(l)}
                className={`text-[9px] uppercase font-black tracking-widest transition-all ${
                  lang === l ? 'gold-gradient' : 'text-zinc-500 hover:text-zinc-300'
                }`}
              >
                {l}
              </button>
            ))}
          </div>

          {/* Socials and Call */}
          <div className="flex items-center justify-center gap-4 md:gap-6">
            <div className="flex gap-4">
              <a href="https://www.facebook.com/share/1JUkniPNBn/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-zinc-400 hover:text-[#bf953f]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M9 8h-3v4h3v12h5v-12h3.642l.358-4h-4v-2.21c0-.837.39-1.79 1.816-1.79h2.184v-4h-3.93c-3.52 0-5.07 1.74-5.07 4.54v2.46z"/></svg>
              </a>
              <a href="https://www.instagram.com/benelux.hotel?igsh=MWs2cnZmeDVqZ3dmcQ==" target="_blank" rel="noopener noreferrer" className="hover:scale-125 transition-transform text-zinc-400 hover:text-[#bf953f]">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
              </a>
            </div>
            <div className="flex gap-2">
              <a href="tel:048505222" className="flex items-center gap-2 gold-bg text-black px-4 py-1.5 rounded-full font-bold text-[9px] uppercase hover:scale-105 transition-all gold-shadow">
                <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24"><path d="M6.62 10.79a15.15 15.15 0 006.59 6.59l2.2-2.2a1 1 0 011.11-.27c1.12.45 2.33.69 3.58.69a1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1c0 1.25.24 2.46.69 3.58a1 1 0 01-.27 1.11z"/></svg>
                <span className="hidden sm:inline">{t.callNow}</span>
              </a>
              <a href="https://wa.me/38348505222" target="_blank" rel="noopener noreferrer" className="flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-[#25D366] rounded-full text-white hover:scale-110 transition-transform shadow-lg">
                <svg className="w-5 h-5 md:w-6 md:h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              </a>
            </div>
          </div>
        </div>
      </div>
      {/* Bottom accent gold line */}
      <div className="h-[1px] w-full bg-zinc-800"></div>
    </header>
  );
};

const RoomCard: React.FC<{ room: Room, lang: Language }> = ({ room, lang }) => {
  const t = TRANSLATIONS[lang];
  const bookingLink = "https://www.booking.com/hotel/xk/benelux.html?aid=1188619";
  
  return (
    <div className="bg-zinc-800 rounded-3xl overflow-hidden vip-border group hover:shadow-2xl hover:shadow-amber-500/10 transition-all duration-500">
      <div className="relative h-64 overflow-hidden">
        <img 
          src={room.image} 
          alt={room.name[lang]} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent opacity-60"></div>
      </div>
      <div className="p-8">
        <h3 className="font-premium text-2xl mb-2">{room.name[lang]}</h3>
        <p className="text-zinc-400 text-sm mb-4 flex items-center gap-2">
          <span className="gold-gradient font-bold">{room.size}</span>
          <span className="w-1 h-1 bg-zinc-600 rounded-full"></span>
          <span>Max {room.maxAdults} adults</span>
        </p>
        <div className="flex flex-wrap gap-2 mb-6">
          {room.features.slice(0, 4).map(f => (
            <span key={f} className="text-[10px] uppercase tracking-widest px-3 py-1 bg-zinc-700 rounded-full text-zinc-300 font-semibold border border-zinc-600">
              {f}
            </span>
          ))}
        </div>
        <a 
          href={bookingLink} 
          target="_blank" 
          rel="noopener noreferrer"
          className="w-full py-4 gold-bg text-black font-bold uppercase tracking-widest rounded-xl hover:brightness-110 transition-all flex items-center justify-center gap-2 group/btn"
        >
          {t.reserveNow}
          <svg className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
        </a>
      </div>
    </div>
  );
};

const VeoSection: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [prompt, setPrompt] = useState('');

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleGenerate = async () => {
    if (!selectedFile) return;
    
    setLoading(true);
    try {
      const isConfigured = await hasApiKey();
      if (!isConfigured) {
        await openKeySelector();
      }

      const reader = new FileReader();
      reader.readAsDataURL(selectedFile);
      reader.onloadend = async () => {
        const base64 = (reader.result as string).split(',')[1];
        const url = await generateVideoFromImage(base64, prompt);
        setVideoUrl(url);
        setLoading(false);
      };
    } catch (error) {
      console.error(error);
      alert("Something went wrong. Please check your API key and try again.");
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-6 bg-zinc-900 border-y border-zinc-800 overflow-hidden">
      <div className="max-w-4xl mx-auto text-center mb-12">
        {/* VIP EXPERIENCE CROP LINE BAR */}
        <div className="flex items-center justify-center gap-4 mb-4">
           <div className="h-[2px] w-20 md:w-40 gold-bg"></div>
           <span className="gold-gradient font-premium uppercase tracking-[0.4em] text-xs md:text-sm font-bold whitespace-nowrap">VIP Experience</span>
           <div className="h-[2px] w-20 md:w-40 gold-bg"></div>
        </div>
        <h2 className="text-4xl md:text-6xl font-premium mb-6 uppercase tracking-wider">{t.animatedFeature}</h2>
        <p className="text-zinc-400 max-w-2xl mx-auto italic">{t.animatedDesc}</p>
      </div>

      <div className="max-w-3xl mx-auto bg-zinc-800/50 rounded-[2.5rem] p-8 vip-border shadow-2xl backdrop-blur-sm">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="space-y-3">
              <label className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.3em]">Select Photo</label>
              <input 
                type="file" 
                accept="image/*"
                onChange={handleFileChange}
                className="block w-full text-xs text-zinc-400 file:mr-4 file:py-2.5 file:px-5 file:rounded-full file:border-0 file:text-[10px] file:font-black file:uppercase file:tracking-widest file:bg-zinc-700 file:text-amber-400 hover:file:bg-zinc-600 transition-all cursor-pointer"
              />
            </div>
            <div className="space-y-3">
              <label className="text-[10px] uppercase font-black text-zinc-500 tracking-[0.3em]">Animation Prompt (Optional)</label>
              <textarea 
                placeholder="Cinematic camera pan showing luxury materials..."
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                className="w-full bg-zinc-900/50 border border-zinc-700 rounded-2xl p-5 text-sm focus:ring-1 focus:ring-amber-500 outline-none h-28 placeholder:text-zinc-700 transition-all"
              />
            </div>
            <button 
              onClick={handleGenerate}
              disabled={loading || !selectedFile}
              className={`w-full py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs transition-all shadow-xl ${
                loading || !selectedFile ? 'bg-zinc-800 text-zinc-600 cursor-not-allowed border border-zinc-700' : 'gold-bg text-black hover:scale-[1.02] hover:shadow-amber-500/20'
              }`}
            >
              {loading ? 'Processing Magic...' : 'Bring to Life'}
            </button>
          </div>
          
          <div className="aspect-square md:h-full bg-zinc-950 rounded-[2rem] border border-zinc-800 flex items-center justify-center overflow-hidden relative group">
            <div className="absolute inset-0 bg-gradient-to-br from-zinc-800/10 to-transparent pointer-events-none"></div>
            {videoUrl ? (
              <video src={videoUrl} controls autoPlay loop className="w-full h-full object-cover" />
            ) : loading ? (
              <div className="text-center">
                <div className="w-14 h-14 border-2 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto mb-6 shadow-lg shadow-amber-500/20"></div>
                <p className="text-[10px] text-amber-500/60 uppercase font-black tracking-[0.3em] animate-pulse">Wait for Magic...</p>
              </div>
            ) : (
              <div className="text-center px-6">
                <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6 border border-zinc-800 group-hover:border-amber-500/30 transition-all">
                  <svg className="w-8 h-8 text-zinc-700 group-hover:text-amber-500/50 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1" d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"></path></svg>
                </div>
                <p className="text-[10px] text-zinc-600 uppercase font-black tracking-[0.3em]">Preview Area</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

// --- Main App ---

export default function App() {
  const [lang, setLang] = useState<Language>('sq');
  const [galleryFilter, setGalleryFilter] = useState<string>('all');
  const t = TRANSLATIONS[lang];

  const filteredGallery = galleryFilter === 'all' 
    ? GALLERY 
    : GALLERY.filter(item => item.category === galleryFilter);

  const categories = [
    { id: 'all', label: 'All', count: GALLERY.length },
    { id: 'rooms', label: 'Rooms', count: GALLERY.filter(i => i.category === 'rooms').length },
    { id: 'views', label: 'Property views', count: GALLERY.filter(i => i.category === 'views').length },
    { id: 'facilities', label: 'Facilities', count: GALLERY.filter(i => i.category === 'facilities').length },
    { id: 'dining', label: 'Dining', count: GALLERY.filter(i => i.category === 'dining').length },
  ];

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen pt-14 md:pt-20"> {/* Adjusted padding for sleeker header */}
      <Header lang={lang} setLang={setLang} />

      {/* Hero Section - Updated as per screenshot */}
      <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
        <img 
          src="https://i.ibb.co/Rp9LJ0tT/313034953.jpg" 
          alt="Benelux Hotel Interior" 
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/60"></div>
        <div className="relative z-10 text-center px-6">
          {/* Hotel Name Badge */}
          <div className="flex items-center justify-center gap-4 mb-8">
             <div className="h-[1px] w-8 md:w-20 bg-[#bf953f]/50"></div>
             <div className="px-6 py-1 gold-bg text-white text-[10px] md:text-xs font-black tracking-[0.4em] uppercase shadow-lg">
                Benelux Hotel
             </div>
             <div className="h-[1px] w-8 md:w-20 bg-[#bf953f]/50"></div>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-premium mb-10 leading-tight text-white uppercase tracking-wider drop-shadow-2xl">
             {t.heroTitle}
          </h1>
          
          <p className="text-sm md:text-base text-zinc-300 font-light mb-16 tracking-[0.2em] max-w-3xl mx-auto uppercase">
             {t.heroSubtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center items-center">
            <button 
              onClick={scrollToBooking}
              className="px-14 py-4 gold-bg text-black font-black uppercase tracking-[0.2em] text-[10px] md:text-xs rounded-full hover:scale-110 transition-all gold-shadow"
            >
              {t.reserveNow}
            </button>
            <button className="px-14 py-4 bg-transparent border border-zinc-400 text-white font-black uppercase tracking-[0.2em] text-[10px] md:text-xs rounded-full hover:bg-white/10 transition-all">
              {t.about}
            </button>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 px-6 bg-zinc-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <span className="gold-gradient font-premium uppercase tracking-[0.3em] text-[10px] mb-4 block font-black">Luxury Amenities</span>
            <h2 className="text-4xl font-premium mb-6">{t.facilities}</h2>
            <div className="h-[1px] w-20 bg-zinc-800 mx-auto mt-4"></div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-16">
            {POPULAR_FACILITIES.map((fac, idx) => (
              <div key={idx} className="bg-zinc-900/50 p-8 rounded-[2rem] border border-zinc-800 text-center hover:border-amber-500/40 transition-all duration-500 group">
                <div className="text-5xl mb-5 transform group-hover:scale-110 transition-transform duration-500">{fac.icon}</div>
                <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-zinc-400 group-hover:text-amber-400 transition-colors">{fac.name[lang]}</h4>
              </div>
            ))}
          </div>

          <div className="bg-zinc-900/40 p-10 md:p-16 rounded-[3.5rem] border border-zinc-800/80 shadow-[0_20px_50px_rgba(0,0,0,0.5)]">
            <div className="flex items-center gap-6 mb-12">
               <h3 className="text-xs font-black text-zinc-500 uppercase tracking-[0.4em] whitespace-nowrap">
                 {t.additionalFacilities}
               </h3>
               <div className="h-[1px] w-full bg-zinc-800"></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-12">
              {ALL_FACILITIES.map((item, idx) => (
                <div key={idx} className="flex items-center gap-4 text-zinc-500 hover:text-zinc-200 transition-all group">
                  <span className="text-amber-500/60 font-black text-xl group-hover:text-amber-500 transition-colors">✓</span>
                  <span className="text-sm md:text-base font-medium tracking-wide">{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Dining Section */}
      <section className="py-24 px-6 bg-zinc-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="relative group overflow-hidden rounded-[3.5rem] border border-zinc-800 shadow-2xl">
             <img src="https://i.ibb.co/xqFCcpbf/313130926.jpg" alt="Dining at Pascucci" className="w-full h-[650px] object-cover transition-transform duration-1000 group-hover:scale-105" />
             <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
             <div className="absolute bottom-12 left-12 right-12">
               <div className="h-[2px] w-12 gold-bg mb-4"></div>
               <div className="gold-gradient font-premium text-4xl mb-3">Caffe Pascucci</div>
               <div className="text-zinc-400 text-[10px] font-black uppercase tracking-[0.4em]">The Finest Italian Cuisine in Peja</div>
             </div>
          </div>
          <div>
            <span className="gold-gradient font-premium uppercase tracking-[0.4em] text-[10px] mb-6 block font-black">Gastronomy Experience</span>
            <h2 className="text-4xl md:text-5xl font-premium mb-12 leading-tight">{t.diningTitle}</h2>
            
            <div className="space-y-8">
              <div className="bg-zinc-800/40 p-8 rounded-[2rem] border border-zinc-700/30 hover:bg-zinc-800/60 transition-colors">
                <h4 className="text-amber-500 font-black uppercase text-[10px] tracking-[0.3em] mb-4 flex items-center gap-4">
                   <span className="w-10 h-px bg-amber-500"></span> {t.cuisine}
                </h4>
                <p className="text-zinc-200 text-2xl font-premium">Authentic Italian</p>
              </div>

              <div className="bg-zinc-800/40 p-8 rounded-[2rem] border border-zinc-700/30">
                <h4 className="text-amber-500 font-black uppercase text-[10px] tracking-[0.3em] mb-4 flex items-center gap-4">
                   <span className="w-10 h-px bg-amber-500"></span> {t.openFor}
                </h4>
                <div className="flex flex-wrap gap-x-4 gap-y-2 text-zinc-400 text-xs font-bold uppercase tracking-widest">
                  <span>Breakfast</span> <span className="text-zinc-700">•</span>
                  <span>Brunch</span> <span className="text-zinc-700">•</span>
                  <span>Lunch</span> <span className="text-zinc-700">•</span>
                  <span>Dinner</span> <span className="text-zinc-700">•</span>
                  <span>High tea</span> <span className="text-zinc-700">•</span>
                  <span>Cocktails</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="bg-zinc-800/40 p-8 rounded-[2rem] border border-zinc-700/30">
                  <h4 className="text-amber-500 font-black uppercase text-[10px] tracking-[0.3em] mb-4">{t.ambience}</h4>
                  <p className="text-zinc-300 text-sm font-medium">Family-friendly<br/>Modern Interior</p>
                </div>
                <div className="bg-zinc-800/40 p-8 rounded-[2rem] border border-zinc-700/30">
                  <h4 className="text-amber-500 font-black uppercase text-[10px] tracking-[0.3em] mb-4">{t.dietary}</h4>
                  <p className="text-zinc-300 text-sm font-medium">Halal Certified<br/>Vegetarian Options</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Info & Rating */}
      <section className="py-24 px-6 max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center border-t border-zinc-800/40">
        <div>
          <div className="flex items-center gap-6 mb-10">
            <div className="text-7xl font-premium gold-gradient">10.0</div>
            <div>
              <div className="text-3xl font-premium text-white tracking-wide">{t.exceptional}</div>
              <div className="text-zinc-600 text-[10px] font-black uppercase tracking-[0.4em]">{t.locationRating}</div>
            </div>
          </div>
          <p className="text-zinc-400 leading-relaxed text-xl mb-12 italic font-light tracking-wide">
            "{t.aboutText}"
          </p>
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-4">
               <div className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.3em]">Check-In</div>
               <div className="flex items-center gap-3">
                 <span className="w-2.5 h-2.5 rounded-full gold-bg shadow-sm shadow-amber-500/30"></span>
                 <span className="text-sm font-bold tracking-widest uppercase">{t.checkIn}</span>
               </div>
            </div>
            <div className="space-y-4">
               <div className="text-[10px] uppercase font-black text-zinc-600 tracking-[0.3em]">Check-Out</div>
               <div className="flex items-center gap-3">
                 <span className="w-2.5 h-2.5 rounded-full gold-bg shadow-sm shadow-amber-500/30"></span>
                 <span className="text-sm font-bold tracking-widest uppercase">{t.checkOut}</span>
               </div>
            </div>
          </div>
        </div>
        <div className="bg-zinc-800/30 p-10 rounded-[3rem] vip-border shadow-2xl backdrop-blur-sm">
          <h3 className="font-premium text-2xl mb-10 flex items-center gap-4">
            <svg className="w-7 h-7 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>
            {t.landmarks}
          </h3>
          <ul className="space-y-6">
            {LANDMARKS.map((l, i) => (
              <li key={i} className="flex justify-between items-center pb-5 border-b border-zinc-800/50 last:border-0 last:pb-0">
                <span className="text-zinc-400 font-medium tracking-wide">{l.name}</span>
                <span className="text-amber-500 font-black text-sm tracking-widest">{l.distance}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Rooms Section */}
      <section id="rooms" className="py-24 px-6 bg-zinc-900 border-t border-zinc-800/40">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <div className="h-[2px] w-20 gold-bg mx-auto mb-6"></div>
            <span className="gold-gradient font-premium uppercase tracking-[0.3em] text-[10px] mb-4 block font-black">Exclusive Accommodations</span>
            <h2 className="text-4xl md:text-6xl font-premium uppercase tracking-wider">{t.rooms}</h2>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-4 gap-8">
            {ROOMS.map(room => (
              <RoomCard key={room.id} room={room} lang={lang} />
            ))}
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="py-24 px-6 bg-zinc-950 border-t border-zinc-800/40">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-center justify-between mb-16 gap-8">
            <h2 className="text-4xl font-premium uppercase tracking-[0.2em]">{t.gallery}</h2>
            <div className="flex flex-wrap gap-4 bg-zinc-900/50 p-2.5 rounded-[2rem] border border-zinc-800">
              {categories.map(cat => (
                <button
                  key={cat.id}
                  onClick={() => setGalleryFilter(cat.id)}
                  className={`px-8 py-3 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all ${
                    galleryFilter === cat.id 
                      ? 'gold-bg text-black shadow-[0_5px_15px_rgba(179,135,40,0.3)]' 
                      : 'text-zinc-500 hover:text-zinc-300'
                  }`}
                >
                  {cat.label} ({cat.count})
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filteredGallery.map(item => (
              <div key={item.id} className="aspect-square rounded-[2rem] overflow-hidden group border border-zinc-800/60 shadow-lg">
                <img 
                  src={item.url} 
                  alt="Gallery Item" 
                  className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 group-hover:scale-110 transition-all duration-1000 cursor-pointer"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Veo Animator */}
      <VeoSection lang={lang} />

      {/* Partners Section */}
      <section id="booking" className="py-24 px-6 bg-zinc-900 overflow-hidden border-t border-zinc-800/40">
        <div className="max-w-7xl mx-auto text-center">
          <span className="gold-gradient font-premium uppercase tracking-[0.4em] text-[10px] mb-6 block font-black">Plan Your Stay</span>
          <h2 className="text-4xl md:text-5xl font-premium mb-20 uppercase tracking-widest italic">{t.partners}</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { 
                name: 'Agoda', 
                bg: 'bg-blue-900/5', 
                text: 'text-blue-400', 
                link: 'https://www.agoda.com/benelux-hotel/hotel/all/peje-xk.html?cid=1833981' 
              },
              { 
                name: 'Booking.com', 
                bg: 'bg-zinc-800/40', 
                text: 'gold-gradient', 
                border: 'vip-border', 
                link: 'https://www.booking.com/hotel/xk/benelux.html?aid=1188619' 
              },
              { 
                name: 'Priceline', 
                bg: 'bg-zinc-100/5', 
                text: 'text-zinc-400', 
                link: 'https://www.priceline.com/relax/at/174700803' 
              }
            ].map((p, i) => (
              <a 
                key={i} 
                href={p.link} 
                target="_blank" 
                rel="noopener noreferrer"
                className={`p-16 rounded-[4rem] flex flex-col items-center justify-center gap-10 transition-all hover:scale-[1.03] duration-500 shadow-2xl ${p.bg} ${p.border || 'border border-zinc-800/50'} group`}
              >
                <div className={`text-4xl font-premium italic transition-transform duration-500 group-hover:scale-110 ${p.text}`}>{p.name}</div>
                <div className="h-[1px] w-24 bg-zinc-700 group-hover:w-40 group-hover:bg-amber-500/50 transition-all duration-700"></div>
                <div className="text-[10px] font-black uppercase tracking-[0.4em] flex items-center gap-4 gold-gradient group-hover:brightness-125 transition-all">
                  {t.reserveNow}
                  <svg className="w-5 h-5 group-hover:translate-x-3 transition-transform duration-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path></svg>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-zinc-950 py-24 px-6 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 text-center md:text-left">
          <div className="col-span-1 md:col-span-2 flex flex-col items-center md:items-start">
            <img src="https://i.ibb.co/VWDwbM7t/313136553-removebg-preview.png" alt="Benelux Logo" className="h-16 md:h-24 w-auto mb-10 transform hover:scale-105 transition-transform" />
            <p className="text-zinc-500 max-sm leading-loose mb-10 text-lg font-light tracking-wide text-center md:text-left">
              Benelux Hotel defines elite hospitality in Peja. Experience a perfect synthesis of local heritage and modern VIP luxury.
            </p>
            <div className="flex gap-6">
               <a href="https://www.facebook.com/share/1JUkniPNBn/?mibextid=wwXIfr" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-amber-500 hover:text-amber-500 hover:scale-110 transition-all shadow-xl bg-zinc-900/30">FB</a>
               <a href="https://www.instagram.com/benelux.hotel?igsh=MWs2cnZmeDVqZ3dmcQ==" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-amber-500 hover:text-amber-500 hover:scale-110 transition-all shadow-xl bg-zinc-900/30">IG</a>
               <a href="https://wa.me/38348505222" target="_blank" rel="noopener noreferrer" className="w-14 h-14 rounded-full border border-zinc-800 flex items-center justify-center text-zinc-500 hover:border-amber-500 hover:text-amber-500 hover:scale-110 transition-all shadow-xl bg-zinc-900/30">WA</a>
            </div>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-premium text-xl mb-10 uppercase tracking-[0.3em] text-white">Quick Access</h4>
            <ul className="space-y-6 text-zinc-500 font-bold uppercase text-[11px] tracking-widest">
              <li><a href="#rooms" className="hover:text-amber-500 transition-colors">{t.rooms}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{t.gallery}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">{t.about}</a></li>
              <li><a href="#" className="hover:text-amber-500 transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
          <div className="flex flex-col items-center md:items-start">
            <h4 className="font-premium text-xl mb-10 uppercase tracking-[0.3em] text-white">{t.contact}</h4>
            <ul className="space-y-6 text-zinc-500 text-sm font-medium tracking-wide">
              <li className="flex items-center justify-center md:justify-start gap-4">📍 <span className="text-zinc-400 font-bold">Pejë, Kosovë</span></li>
              <li className="flex items-center justify-center md:justify-start gap-4">📞 <span className="text-zinc-400 font-bold">048-505-222</span></li>
              <li className="flex items-center justify-center md:justify-start gap-4">💬 <span className="text-zinc-400 font-bold">+383 48 505 222</span></li>
              <li className="flex items-center justify-center md:justify-start gap-4">✉️ <span className="text-zinc-400 font-bold">info@beneluxhotel.com</span></li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-zinc-900/80 text-center text-zinc-800 text-[10px] font-black uppercase tracking-[0.5em]">
          &copy; {new Date().getFullYear()} Benelux Hotel. All Rights Reserved. Exquisite VIP Design.
        </div>
      </footer>
      
      <style>{`
        html {
          scroll-behavior: smooth;
        }
        body {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }
      `}</style>
    </div>
  );
}
