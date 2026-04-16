

"use client";
import { useState, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Search, MapPin, Globe, Server, Crosshair, LocateFixed, Coffee, X, ExternalLink } from 'lucide-react';
import Image from 'next/image';

const MapComponent = dynamic(() => import('@/components/MapComponent'), { ssr: false, loading: () => <div className="w-full h-full flex items-center justify-center animate-pulse">Loading Map...</div> });

interface IPData { ip: string; city: string; region: string; country_name: string; latitude: number; longitude: number; org: string; asn: string; error?: boolean; reason?: string; }
export default function Home() {
  const [ipData, setIpData] = useState<IPData | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [isDonateModalOpen, setIsDonateModalOpen] = useState(false);

  const fetchIPInfo = async (ip: string = "") => {
    setLoading(true); setErrorMsg("");
    try {
      const url = ip ? `/api/ip?ip=${ip}` : '/api/ip';
      const response = await fetch(url);
      const data = await response.json();
      if (data.error) { setErrorMsg(data.reason || "Target not found."); setIpData(null); } 
      else { setIpData(data); }
    } catch (err) { setErrorMsg("Network anomaly."); } 
    finally { setLoading(false); }
  };
  useEffect(() => { fetchIPInfo(); }, []);
  const handleSearch = (e: React.FormEvent) => { e.preventDefault(); if (searchQuery.trim()) fetchIPInfo(searchQuery.trim()); else fetchIPInfo(); };

  return (
    <main className="min-h-screen bg-[#fafafa] flex flex-col md:flex-row text-slate-800">
      {isDonateModalOpen && (
  <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 backdrop-blur-md px-4">
    <div className="bg-slate-900 border border-slate-500/50 rounded-3xl p-6 shadow-2xl relative max-w-sm w-full animate-in fade-in zoom-in-95 duration-200">
      <button onClick={() => setIsDonateModalOpen(false)} className="absolute top-4 right-4 text-slate-400 hover:text-white bg-slate-800 p-1 rounded-full"><X className="w-5 h-5" /></button>
      <div className="flex flex-col items-center text-center">
        <div className="w-14 h-14 bg-[#ffdd00]/10 rounded-full flex items-center justify-center mb-4"><Coffee className="w-7 h-7 text-[#ffdd00]" /></div>
        <h3 className="text-2xl font-black text-white mb-2">Buy me a coffee</h3>
        <p className="text-sm text-slate-400 mb-6 font-medium">Support the project and keep the geospatial data flowing.</p>
        <div className="p-3 bg-white rounded-2xl mb-6 shadow-[0_0_20px_rgba(255,221,0,0.15)] flex flex-col items-center gap-2">
          <Image unoptimized src="https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=https://buymeacoffee.com/trong" alt="Donate" width={200} height={200} className="rounded-xl" />
          <span className="text-[10px] font-bold text-slate-400 uppercase">Scan to support</span>
        </div>
        <a href="https://buymeacoffee.com/trong" target="_blank" rel="noreferrer" className="w-full py-4 bg-[#ffdd00] hover:bg-[#ffc800] text-black font-extrabold rounded-xl transition-all duration-300 flex items-center justify-center gap-2">
          buymeacoffee.com/trong <ExternalLink className="w-4 h-4 text-black/80" />
        </a>
      </div>
    </div>
  </div>
)}
      <div className="w-full md:w-[450px] bg-white border-r border-slate-200 shadow-xl flex flex-col p-8 z-10 relative overflow-y-auto">
        <div className="flex items-center gap-4 mb-12">
           <Image src="/logo.png" alt="L" width={40} height={40} className="invert" />
           <h1 className="text-3xl font-serif text-slate-900 border-b-2 border-slate-900 pb-1">LexiGraph</h1>
        </div>
        <form onSubmit={handleSearch} className="mb-12">
          <label className="block text-sm font-bold tracking-widest text-slate-400 uppercase mb-3">Geographic Inquiry</label>
          <div className="flex border-b border-slate-300 pb-2">
            <input type="text" className="w-full bg-transparent outline-none text-xl font-serif" placeholder="Insert IP Address..." value={searchQuery} onChange={(e)=>setSearchQuery(e.target.value)} />
            <button type="submit" className="text-slate-900 hover:opacity-50 transition"><Search className="w-6 h-6"/></button>
          </div>
        </form>
        <div className="flex-1">
          {loading ? <p className="text-slate-400 italic font-serif">Analyzing topology...</p> : ipData ? (
             <div className="space-y-8 animate-in slide-in-from-left-4 duration-700">
               <div><p className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">Subject</p><p className="text-4xl font-serif">{ipData.ip}</p></div>
               <div className="h-px w-12 bg-slate-200"></div>
               <div><p className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">Region</p><p className="text-xl font-serif">{ipData.city}, {ipData.country_name}</p></div>
               <div><p className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">Coordinates</p><p className="text-xl font-serif italic text-slate-500">{ipData.latitude}, {ipData.longitude}</p></div>
               <div><p className="text-sm font-bold tracking-widest text-slate-400 uppercase mb-2">Organization</p><p className="text-xl font-serif">{ipData.org}</p></div>
             </div>
          ) : null}
        </div>
        <div className="mt-8 border-t border-slate-200 pt-8">
           <button onClick={()=>setIsDonateModalOpen(true)} className="text-sm font-bold uppercase tracking-wider text-slate-500 hover:text-slate-900 flex items-center gap-2 transition"><Coffee className="w-4 h-4"/> Patronage</button>
        </div>
      </div>
      <div className="flex-1 relative bg-slate-100 min-h-[50vh]">
         {ipData && ipData.latitude ? <MapComponent lat={ipData.latitude} lng={ipData.longitude} mapUrl="light_all" /> : <div className="absolute inset-0 flex items-center justify-center font-serif text-3xl opacity-10">Map renders here</div>}
      </div>
    </main>
  );
}