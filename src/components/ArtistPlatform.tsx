import { useState, useEffect } from "react";
import { Play, Film, Shirt, Mic, PenTool, Check, Instagram, Twitter, Youtube, Music } from "lucide-react";
import { motion } from "motion/react";

/**
 * ArtistPlatform Component
 * Refactored to use Tailwind CSS utility classes.
 */

const PLATFORMS = [
  { id: "spotify", name: "Spotify", color: "bg-[#1DB954]", streams: 2840000, rate: 0.004 },
  { id: "soundcloud", name: "SoundCloud", color: "bg-[#FF5500]", streams: 980000, rate: 0.0025 },
  { id: "apple", name: "Apple Music", color: "bg-[#FC3C44]", streams: 620000, rate: 0.007 },
  { id: "youtube", name: "YouTube Music", color: "bg-[#FF0000]", streams: 1200000, rate: 0.002 },
  { id: "tidal", name: "TIDAL", color: "bg-[#00FFFF]", streams: 210000, rate: 0.01284 },
];

const REVENUE_STREAMS = [
  {
    id: "streaming",
    icon: Play,
    title: "Streaming Royalties",
    monthly: 18420,
    desc: "Per-stream payments from DSPs. Master recording rights earn you ~70% of platform payouts via your distributor.",
    tips: ["Use a distributor (DistroKid, TuneCore) to keep 80–100% of royalties", "Register compositions with a PRO (ASCAP, BMI) to collect performance royalties separately", "Streaming pays both master and publishing royalties — make sure you own both"]
  },
  {
    id: "sync",
    icon: Film,
    title: "Sync Licensing",
    monthly: 4200,
    desc: "Licensing your music to film, TV, ads, and games. A single sync deal can pay more than a year of streaming.",
    tips: ["Register with a sync agency (Musicbed, Artlist, Epidemic Sound)", "Create instrumental versions of all tracks for easier placement", "Clear all samples before pitching — uncleared music is unlicensable"]
  },
  {
    id: "merch",
    icon: Shirt,
    title: "Merchandise",
    monthly: 3800,
    desc: "Physical and digital goods. Merch margins can hit 60–80% and deepen fan relationships.",
    tips: ["Use print-on-demand (Printful, Printify) to avoid inventory risk", "Bundle merch with album presales to boost conversion", "Limited drops create urgency — don't restock too quickly"]
  },
  {
    id: "live",
    icon: Mic,
    title: "Live Performance",
    monthly: 9500,
    desc: "Touring, residencies, and private events. For most artists, live is the primary income source.",
    tips: ["File with SoundExchange if playing venues with digital broadcasts", "Negotiate merchandise rights at venues — standard is 80/20 to artist", "Collect PRO performance royalties from every live show setlist"]
  },
  {
    id: "publishing",
    icon: PenTool,
    title: "Publishing",
    monthly: 2900,
    desc: "Mechanical and performance royalties from your compositions. Often left uncollected by independent artists.",
    tips: ["Register every song with your PRO before release", "Consider a publishing admin deal for global collection", "Co-writing splits should be agreed in writing before recording begins"]
  },
  {
    id: "membership",
    icon: Mic,
    title: "Crowdfunding / Membership",
    monthly: 1200,
    desc: "Direct support from your biggest fans via Patreon, Bandcamp, or Ko-fi. Highly stable recurring income.",
    tips: ["Offer exclusive behind-the-scenes content that isn't on social media", "Create tiered rewards for different support levels", "Engage with members directly to build community"]
  },
];

type PitchTemplate = {
  type: string;
  icon: string;
  fields: string[];
  template: string; // Keep as string for now, we'll process it dynamically
};

const DEFAULT_TEMPLATES: PitchTemplate[] = [
  {
    type: "Label",
    icon: "🏷",
    fields: ["Artist name", "Genre", "Monthly listeners", "Key achievements", "Sound-alike artists"],
    template: `ARTIST BRIEF — {Artist name}\n\nGenre: {Genre}\nMonthly Listeners: {Monthly listeners}\n\nWHY NOW\n{Key achievements}\n\nSOUND\nFor fans of {Sound-alike artists}\n\nWHAT WE'RE LOOKING FOR\nWe're seeking a partner for [specific project/album]. Current trajectory and release schedule available on request.\n\nContact: [your email]`
  },
  {
    type: "Brand/Sync",
    icon: "📺",
    fields: ["Artist name", "Genre/vibe", "Audience demographics", "Previous placements", "Catalogue size"],
    template: `SYNC & BRAND PARTNERSHIP INQUIRY — {Artist name}\n\nVIBE: {Genre/vibe}\nAUDIENCE: {Audience demographics}\n\nCATALOGUE\n{Catalogue size} fully cleared, release-ready tracks across [moods/tempos].\n\nPREVIOUS PLACEMENTS\n{Previous placements}\n\nAll masters and publishing are independently owned and cleared for immediate licensing.\n\nFor licensing inquiries: [your email]`
  },
  {
    type: "Booking Agent",
    icon: "🎸",
    fields: ["Artist name", "Genre", "Draw size", "Regions active", "Upcoming releases"],
    template: `BOOKING INQUIRY — {Artist name}\n\nGenre: {Genre}\nRegions: {Regions active}\nTypical Draw: {Draw size} per show\n\nACTIVITY\nUpcoming release: {Upcoming releases}\n\nI'm actively touring and looking for representation in [market]. Recent show history and tech rider available on request.\n\nContact: [your email]`
  },
];

const monthlyData = [
  { month: "Nov", earnings: 22400 },
  { month: "Dec", earnings: 31200 },
  { month: "Jan", earnings: 28600 },
  { month: "Feb", earnings: 24800 },
  { month: "Mar", earnings: 33100 },
  { month: "Apr", earnings: 38820 },
];

function AnimatedNumber({ value, prefix = "", suffix = "" }: {value: number, prefix?: string, suffix?: string}) {
  const [display, setDisplay] = useState(0);
  useEffect(() => {
    let start = 0;
    const duration = 1200;
    const step = value / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= value) { setDisplay(value); clearInterval(timer); }
      else setDisplay(Math.floor(start));
    }, 16);
    return () => clearInterval(timer);
  }, [value]);
  return <span>{prefix}{display.toLocaleString()}{suffix}</span>;
}

function MiniBarChart({ data }: {data: any[]}) {
  const max = Math.max(...data.map(d => d.earnings));
  return (
    <div className="flex items-end gap-2 h-20">
      {data.map((d, i) => (
        <div key={i} className="flex flex-1 flex-col items-center gap-1">
          <div style={{ height: `${(d.earnings / max) * 64}px` }} className={`w-full ${i === data.length - 1 ? "bg-linear-to-b from-[#C8F04C] to-[#9BC235]" : "bg-[#C8F04C]/20"} rounded-t-sm transition-all duration-600`} />
          <span className="text-[9px] text-[#6B7563] font-mono">{d.month}</span>
        </div>
      ))}
    </div>
  );
}

function StreamBar(props: { platform: any; key?: string }) {
  const { platform } = props;
  const pct = (platform.streams / 3000000) * 100;
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-2">
        <span className="text-xs font-semibold text-[#E8F0DC]">{platform.name}</span>
        <span className="text-[11px] text-[#9BAD8C] font-mono">
          {(platform.streams / 1000000).toFixed(2)}M streams · ${(platform.streams * platform.rate).toLocaleString(undefined, {maximumFractionDigits: 0})}
        </span>
      </div>
      <div className="h-1.5 bg-[#1E2518] rounded-full overflow-hidden">
        <div style={{ width: `${pct}%` }} className={`h-full ${platform.color} rounded-full transition-all duration-1000 shadow-md`} />
      </div>
    </div>
  );
}

export default function ArtistPlatform() {
  const [tab, setTab] = useState("earnings");
  const [expandedStream, setExpandedStream] = useState<string | null>(null);
  const [templates, setTemplates] = useState<PitchTemplate[]>(() => {
    const saved = localStorage.getItem('mentalArtsTemplates');
    return saved ? JSON.parse(saved) : DEFAULT_TEMPLATES;
  });

  const [payoutDetails, setPayoutDetails] = useState(() => {
    const saved = localStorage.getItem('mentalArtsPayoutDetails');
    return saved ? JSON.parse(saved) : { bankName: '', accountNumber: '', routingNumber: '', paymentMethod: 'direct' };
  });

  const [mediaFiles, setMediaFiles] = useState<{ id: string, name: string, url: string, type: string }[]>([]);
  const [websiteLink, setWebsiteLink] = useState(() => localStorage.getItem('mentalArtsWebsite') || "https://");
  const [subscribers, setSubscribers] = useState(() => {
    const saved = localStorage.getItem('mentalArtsSubscribers');
    return saved ? JSON.parse(saved) : [{email: "fan1@example.com", name: "Fan 1"}];
  });

  useEffect(() => {
    localStorage.setItem('mentalArtsTemplates', JSON.stringify(templates));
  }, [templates]);

  useEffect(() => {
    localStorage.setItem('mentalArtsPayoutDetails', JSON.stringify(payoutDetails));
  }, [payoutDetails]);

  useEffect(() => {
    localStorage.setItem('mentalArtsWebsite', websiteLink);
  }, [websiteLink]);

  useEffect(() => {
    localStorage.setItem('mentalArtsSubscribers', JSON.stringify(subscribers));
  }, [subscribers]);

  const [pitchType, setPitchType] = useState(0);
  const [pitchData, setPitchData] = useState<Record<string, string>>({});
  const [savedPitches, setSavedPitches] = useState<{id: string, templateIndex: number, data: Record<string, string>, createdAt: string}[]>(() => {
      const saved = localStorage.getItem('mentalArtsSavedPitches');
      return saved ? JSON.parse(saved) : [];
  });
  const [copied, setCopied] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(false);

  useEffect(() => {
    localStorage.setItem('mentalArtsSavedPitches', JSON.stringify(savedPitches));
  }, [savedPitches]);

  const saveCurrentPitch = () => {
      const pitchToSave = {
          id: Date.now().toString(),
          templateIndex: pitchType,
          data: pitchData,
          createdAt: new Date().toISOString()
      };
      setSavedPitches(prev => [...prev, pitchToSave]);
  };

  const [marketingSuggestions, setMarketingSuggestions] = useState<string[]>([]);
  const [loadingSuggestions, setLoadingSuggestions] = useState(false);

  const totalMonthly = REVENUE_STREAMS.reduce((s, r) => s + r.monthly, 0);
  const totalStreams = PLATFORMS.reduce((s, p) => s + p.streams, 0);

  const fetchSuggestions = async () => {
    setLoadingSuggestions(true);
    try {
        const { getMarketingSuggestions } = await import('../services/geminiService');
        const suggestions = await getMarketingSuggestions({
            name: "The Artist",
            genre: "Indie Pop",
            achievements: "1M streams on last EP, featured on Spotify Discover Weekly",
            soundalikes: "Tame Impala, Beach House"
        });
        setMarketingSuggestions(suggestions);
    } catch (error) {
        console.error(error);
    } finally {
        setLoadingSuggestions(false);
    }
  };

  const getProcessedTemplate = (templateObj: PitchTemplate) => {
      let result = templateObj.template;
      templateObj.fields.forEach(field => {
         const placeholder = `{${field}}`;
         result = result.split(placeholder).join(pitchData[field] || `[${field}]`);
      });
      return result;
    };

  const exportToPDF = () => {
    window.print();
  };

  const exportToCSV = (data: any[], filename: string, headers: string[]) => {
      const csvContent = [
          headers.join(','),
          ...data.map(row => headers.map(header => row[header.toLowerCase()] || '').join(','))
      ].join('\n');
      const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
      const link = document.createElement('a');
      link.href = URL.createObjectURL(blob);
      link.setAttribute('download', filename);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  };

  const copyPitch = () => {
    const template = getProcessedTemplate(templates[pitchType]);
    navigator.clipboard.writeText(template);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const tabs = [
    { id: "earnings", label: "Earnings" },
    { id: "streams", label: "Streams" },
    { id: "revenue", label: "Revenue Streams" },
    { id: "pitch", label: "Pitch Tools" },
    { id: "marketing", label: "Marketing" },
    { id: "payout", label: "Payout" },
    { id: "media", label: "Media" },
    { id: "website", label: "Website" },
    { id: "subscribers", label: "Subscribers" },
    { id: "profile", label: "Profile" },
    { id: "collab", label: "Collab" },
    { id: "legal", label: "Legal" },
    { id: "ai", label: "AI Assistant" },
    { id: "messages", label: "Messages" },
    { id: "about", label: "About" },
  ];

  return (
    <div className="min-h-screen bg-[#0D1109] font-sans text-[#E8F0DC] pb-10">
      <div className="no-print border-b border-[#1E2518] px-8 py-5 flex items-center justify-between bg-[#0A0E07]">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-linear-to-br from-[#C8F04C] to-[#4A7A1E] rounded-lg flex items-center justify-center text-base">♪</div>
          <div>
            <div className="text-[15px] font-bold tracking-tight">Mental Arts</div>
            <div className="text-[10px] text-[#4A5C3E] tracking-widest uppercase">Artist Platform</div>
          </div>
        </div>
        <div className="flex items-center gap-4 text-[#9BAD8C]">
            <a href="#" className="hover:text-[#C8F04C]"><Music size={18} /></a>
            <a href="#" className="hover:text-[#C8F04C]"><Youtube size={18} /></a>
            <a href="#" className="hover:text-[#C8F04C]"><Instagram size={18} /></a>
            <a href="#" className="hover:text-[#C8F04C]"><Twitter size={18} /></a>
        </div>
        <div className="text-[11px] text-[#C8F04C] font-mono bg-[#1A2212] px-3 py-1 rounded-md border border-[#2A3820]">● LIVE</div>
      </div>

      <div className="no-print flex gap-1 border-b border-[#1E2518] px-8 bg-[#0A0E07]">
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} className={`px-5 py-3.5 text-[13px] font-medium border-b-2 transition-all ${tab === t.id ? "text-[#C8F04C] border-[#C8F04C]" : "text-[#4A5C3E] border-transparent"}`}>
            {t.label}
          </button>
        ))}
      </div>

      <div className="p-8 max-w-[900px] mx-auto">
        {tab === "earnings" && (
          <div>
            <div className="flex justify-between items-center mb-8">
              <div>
                <h2 className="text-[13px] text-[#4A5C3E] tracking-widest uppercase mb-1">Total Monthly Revenue</h2>
                <div className="text-5xl font-extrabold tracking-tighter text-[#C8F04C]">$<AnimatedNumber value={totalMonthly} /></div>
                <div className="text-xs text-[#4A5C3E] mt-1.5">Across all revenue streams · Updated Apr 2026</div>
              </div>
              <button onClick={() => exportToCSV(monthlyData, 'earnings.csv', ['Month', 'Earnings'])} className="no-print bg-[#1E2518] text-[#E8F0DC] px-4 py-2 rounded-md text-sm hover:bg-[#2A3423]">Export Data</button>
              <button onClick={exportToPDF} className="no-print bg-[#1E2518] text-[#E8F0DC] px-4 py-2 rounded-md text-sm hover:bg-[#2A3423]">Export PDF</button>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { label: "Total Streams", value: (totalStreams / 1000000).toFixed(1) + "M", sub: "This month" },
                { label: "Avg per Stream", value: "$0.0041", sub: "Blended rate" },
                { label: "YoY Growth", value: "+34%", sub: "vs last year", accent: true },
              ].map((s, i) => (
                <div key={i} className="bg-[#111608] border border-[#1E2518] rounded-xl p-5">
                  <div className="text-[11px] text-[#4A5C3E] tracking-wider uppercase mb-2">{s.label}</div>
                  <div className={`text-3xl font-bold ${s.accent ? "text-[#C8F04C]" : "text-[#E8F0DC]"} tracking-tight`}>{s.value}</div>
                  <div className="text-xs text-[#4A5C3E] mt-1">{s.sub}</div>
                </div>
              ))}
            </div>

            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">
              <div className="text-[11px] text-[#4A5C3E] tracking-wider uppercase mb-5">6-Month Earnings Trend</div>
              <MiniBarChart data={monthlyData} />
              <div className="flex justify-between mt-5 pt-5 border-t border-[#1A2010]">
                <span className="text-[11px] text-[#4A5C3E]">6-month total</span>
                <span className="text-sm font-semibold text-[#C8F04C] font-mono">${monthlyData.reduce((s, d) => s + d.earnings, 0).toLocaleString()}</span>
              </div>
            </div>
          </div>
        )}

        {tab === "revenue" && (
          <>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-lg font-bold">Revenue Streams</h3>
              <button onClick={exportToPDF} className="no-print bg-[#1E2518] text-[#E8F0DC] px-4 py-2 rounded-md text-sm hover:bg-[#2A3423]">Export PDF</button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {REVENUE_STREAMS.map((stream) => (
              <div key={stream.id} className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">
                <div className="flex items-center gap-3 mb-4">
                   <div className="w-10 h-10 rounded-full bg-[#1E2518] flex items-center justify-center text-[#C8F04C]">
                      <stream.icon size={20} />
                   </div>
                   <h3 className="text-lg font-bold">{stream.title}</h3>
                </div>
                <div className="text-xl font-bold text-[#C8F04C] mb-2">${stream.monthly.toLocaleString()}</div>
                <p className="text-sm text-[#9BAD8C] mb-4">{stream.desc}</p>
                <div className="text-xs text-[#4A5C3E] space-y-2">
                  <p className="font-semibold text-[#E8F0DC]">Pro Tips:</p>
                  <ul className="list-disc list-inside space-y-1">
                    {stream.tips.map((tip, i) => <li key={i}>{tip}</li>)}
                  </ul>
                </div>
              </div>
            ))}
          </div>
          </>
        )}
        {tab === "streams" && (
          <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">
               <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">Platform Streams</h3>
                <div className="flex gap-2">
                  <button onClick={() => exportToCSV(PLATFORMS, 'streams.csv', ['Name', 'Streams'])} className="no-print bg-[#1E2518] text-[#E8F0DC] px-4 py-2 rounded-md text-sm hover:bg-[#2A3423]">Export Data</button>
                  <button onClick={exportToPDF} className="no-print bg-[#1E2518] text-[#E8F0DC] px-4 py-2 rounded-md text-sm hover:bg-[#2A3423]">Export PDF</button>
                </div>
              </div>
              {PLATFORMS.map(p => <StreamBar key={p.id} platform={p} />)}
          </div>
        )}

        {tab === "pitch" && (
          <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">
            {!editingTemplate ? (
              <>
                <div className="flex justify-between items-center mb-6">
                  <h3 className="text-lg font-bold flex items-center gap-2">
                    <span>{templates[pitchType].icon}</span>
                    {templates[pitchType].type} Pitch
                  </h3>
                  <div className="flex gap-2">
                     <select className="bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-1 text-sm" value={pitchType} onChange={e => setPitchType(Number(e.target.value))}>
                         {templates.map((t, idx) => <option key={t.type} value={idx}>{t.type}</option>)}
                     </select>
                     <button className="bg-[#1E2518] text-[#E8F0DC] px-3 py-1 rounded-md text-sm hover:bg-[#2A3423] transition-colors" onClick={() => setEditingTemplate(true)}>Edit</button>
                     <button className="bg-[#1E2518] text-[#E8F0DC] px-3 py-1 rounded-md text-sm hover:bg-[#2A3423] transition-colors" onClick={() => {
                         const newTemplate = { type: "New Template", icon: "✨", fields: [], template: "" };
                         setTemplates([...templates, newTemplate]);
                         setPitchType(templates.length);
                         setEditingTemplate(true);
                     }}>Add</button>
                  </div>
                </div>                
                <div className="grid grid-cols-2 gap-4 mb-6">
                  {templates[pitchType].fields.map(field => (
                    <div key={field}>
                      <label className="block text-xs text-[#4A5C3E] uppercase mb-1">{field}</label>
                      <input type="text" className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" onChange={e => setPitchData({...pitchData, [field]: e.target.value})} />
                    </div>
                  ))}
                </div>
                <button onClick={copyPitch} className="w-full bg-[#C8F04C] text-[#0D1109] font-bold py-2 rounded-md hover:bg-[#A9D12D] transition-colors flex items-center justify-center gap-2 mb-2">
                  {copied ? <Check size={16} /> : null}
                  {copied ? "Copied to Clipboard" : "Copy Template"}
                </button>
                <button onClick={saveCurrentPitch} className="w-full bg-[#1E2518] text-[#E8F0DC] font-bold py-2 rounded-md hover:bg-[#2A3423] transition-colors mb-4">
                  Save Pitch
                </button>
                <div className="mt-6 p-4 bg-[#0D1109] border border-[#1E2518] rounded-md">
                   <h4 className="text-sm font-bold text-[#C8F04C] mb-2">Preview</h4>
                   <pre className="text-xs text-[#9BAD8C] whitespace-pre-wrap">{getProcessedTemplate(templates[pitchType])}</pre>
                </div>
                {savedPitches.length > 0 && (
                  <div className="mt-8">
                      <h4 className="text-sm font-bold text-[#E8F0DC] mb-3">Saved Pitches</h4>
                      <div className="space-y-2">
                        {savedPitches.map(pitch => (
                          <div key={pitch.id} className="p-3 bg-[#111608] border border-[#1E2518] rounded-md flex justify-between items-center text-xs">
                             <span>{templates[pitch.templateIndex].type} Pitch - {new Date(pitch.createdAt).toLocaleDateString()}</span>
                             <button className="text-[#C8F04C]" onClick={() => {
                                 setPitchType(pitch.templateIndex);
                                 setPitchData(pitch.data);
                             }}>Load</button>
                          </div>
                        ))}
                      </div>
                  </div>
                )}
              </>
            ) : (
                <div className="space-y-4">
                  <h3 className="text-lg font-bold">Edit Template</h3>
                  <label className="block text-xs uppercase text-[#4A5C3E]">Select Icon</label>
                  <div className="flex flex-wrap gap-2 mb-2">
                    {['🏷', '✨', '🎙', '🎧', '🎸', '🎹', '📁', '📈', '📣'].map(icon => (
                        <button
                            key={icon}
                            className={`p-2 rounded ${templates[pitchType].icon === icon ? 'bg-[#1E2518] border border-[#C8F04C]' : 'bg-[#0D1109] border border-[#1E2518]'}`}
                            onClick={() => {
                                const newT = [...templates];
                                newT[pitchType].icon = icon;
                                setTemplates(newT);
                            }}
                        >
                            {icon}
                        </button>
                    ))}
                  </div>
                  <input type="text" value={templates[pitchType].type} className="w-full bg-[#0D1109] border-[#1E2518] rounded-md px-3 py-2" onChange={e => {
                      const newT = [...templates];
                      newT[pitchType].type = e.target.value;
                      setTemplates(newT);
                  }} placeholder="Type" />
                  <textarea value={templates[pitchType].template} className="w-full h-40 bg-[#0D1109] border-[#1E2518] rounded-md px-3 py-2" onChange={e => {
                      const newT = [...templates];
                      newT[pitchType].template = e.target.value;
                      setTemplates(newT);
                  }} placeholder="Template with {fields}" />
                  <input type="text" value={templates[pitchType].fields.join(', ')} className="w-full bg-[#0D1109] border-[#1E2518] rounded-md px-3 py-2" onChange={e => {
                      const newT = [...templates];
                      newT[pitchType].fields = e.target.value.split(',').map(f => f.trim());
                      setTemplates(newT);
                  }} placeholder="Fields (comma separated)" />
                  <button className="bg-[#C8F04C] text-[#0D1109] font-bold py-2 px-6 rounded-md" onClick={() => setEditingTemplate(false)}>Save</button>
                </div>
            )}
          </div>
        )}

        {tab === "profile" && <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">Profile Builder & Containers (Coming Soon)</div>}
        {tab === "collab" && <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6">Collaboration Requests Form (Coming Soon)</div>}
        {tab === "legal" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold">Copyright & Terms of Agreement</h3>
                <p className="text-sm text-[#9BAD8C]">By using the Mental Arts Artist Platform, you acknowledge that you own or have cleared all rights to the music and media uploaded to your profile. You agree to our Terms of Service regarding data usage and royalty collection.</p>
                <div className="p-4 bg-[#0D1109] border border-[#1E2518] rounded-md text-xs text-[#9BAD8C] h-40 overflow-y-auto">
                    [Full Legal Terms Document Here...]
                </div>
            </div>
        )}
        {tab === "about" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold">About Mental Arts</h3>
                <p className="text-sm text-[#9BAD8C]">Mental Arts is a platform for artists to manage their web design, online marketing, and software development needs.</p>
                <h3 className="text-lg font-bold">Privacy Settings</h3>
                <p className="text-sm text-[#9BAD8C]">Your data is secure in the Deep Vault. We do not sell your personal information.</p>
            </div>
        )}
        
        {tab === "subscribers" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold">Subscribers</h3>
                <div className="space-y-4">
                    {subscribers.map((sub, i) => (
                        <div key={i} className="flex justify-between items-center p-3 bg-[#0D1109] border border-[#1E2518] rounded-md text-sm">
                            <span>{sub.name}</span>
                            <span className="text-[#9BAD8C]">{sub.email}</span>
                        </div>
                    ))}
                </div>
            </div>
        )}

        {tab === "website" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold">Primary Website</h3>
                <p className="text-sm text-[#9BAD8C]">Manage your primary artist website link.</p>
                <div>
                  <label className="block text-xs uppercase text-[#4A5C3E] mb-1">Website URL</label>
                  <input type="text" className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" value={websiteLink} onChange={e => setWebsiteLink(e.target.value)} />
                </div>
                <button className="bg-[#C8F04C] text-[#0D1109] font-bold py-2 px-6 rounded-md">Save Link</button>
            </div>
        )}

        {tab === "media" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-6">
                <h3 className="text-lg font-bold">Media Manager</h3>
                <input type="file" accept="audio/*,video/*" className="text-sm" onChange={e => {
                    if (e.target.files && e.target.files[0]) {
                        const file = e.target.files[0];
                        const url = URL.createObjectURL(file);
                        setMediaFiles([...mediaFiles, { id: Date.now().toString(), name: file.name, url, type: file.type }]);
                    }
                }} />
                <div className="space-y-4">
                    {mediaFiles.map(file => (
                        <div key={file.id} className="p-4 bg-[#0D1109] border border-[#1E2518] rounded-md">
                            <div className="flex justify-between items-center mb-2">
                                <p className="text-sm font-semibold">{file.name}</p>
                                <a href={file.url} download={file.name} className="text-xs text-[#C8F04C] hover:underline">Download</a>
                            </div>
                            {file.type.startsWith('video/') ? (
                                <video controls src={file.url} className="w-full rounded-md border border-[#1E2518]" />
                            ) : (
                                <div className="flex items-center justify-between p-3 bg-[#0D1109] rounded-lg border border-[#1E2518]">
                                    <span className="text-xs text-[#9BAD8C] truncate max-w-[200px]">{file.name}</span>
                                    <audio controls src={file.url} className="h-8" />
                                </div>
                            )}
                        </div>
                    ))}
                </div>
                <div className="mt-8">
                    <h4 className="text-md font-bold mb-4">Pipeline Links</h4>
                    <div className="grid grid-cols-2 gap-4">
                        {['Spotify', 'SoundCloud', 'YouTube'].map(p => (
                            <div key={p} className="p-4 bg-[#0D1109] border border-[#1E2518] rounded-md">
                                <p className="font-semibold">{p} Upload Link</p>
                                <button className="text-[12px] text-[#C8F04C] mt-2 underline">Add {p} URL</button>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        )}

        {tab === "payout" && (
            <div className="bg-[#111608] border border-[#1E2518] rounded-xl p-6 space-y-4">
                <h3 className="text-lg font-bold">Payout & Bank Details</h3>
                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-xs uppercase text-[#4A5C3E] mb-1">Bank Name</label>
                        <input type="text" className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" value={payoutDetails.bankName} onChange={e => setPayoutDetails({...payoutDetails, bankName: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-[#4A5C3E] mb-1">Account Number</label>
                        <input type="text" className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" value={payoutDetails.accountNumber} onChange={e => setPayoutDetails({...payoutDetails, accountNumber: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-[#4A5C3E] mb-1">Routing Number</label>
                        <input type="text" className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" value={payoutDetails.routingNumber} onChange={e => setPayoutDetails({...payoutDetails, routingNumber: e.target.value})} />
                    </div>
                    <div>
                        <label className="block text-xs uppercase text-[#4A5C3E] mb-1">Payment Method</label>
                        <select className="w-full bg-[#0D1109] border border-[#1E2518] rounded-md px-3 py-2 text-sm" value={payoutDetails.paymentMethod} onChange={e => setPayoutDetails({...payoutDetails, paymentMethod: e.target.value})}>
                            <option value="direct">Direct Deposit</option>
                            <option value="wire">Wire Transfer</option>
                        </select>
                    </div>
                </div>
                <button className="bg-[#C8F04C] text-[#0D1109] font-bold py-2 px-6 rounded-md">Save Bank Details</button>
            </div>
        )}

        {tab === "marketing" && (
            <div className="space-y-6">
                <button 
                  onClick={fetchSuggestions}
                  disabled={loadingSuggestions}
                  className="bg-[#C8F04C] text-[#0D1109] font-bold py-2 px-4 rounded-md hover:bg-[#A9D12D] transition-colors"
                >
                    {loadingSuggestions ? "Getting Recommendations..." : "Get Marketing Suggestions"}
                </button>
                
                {marketingSuggestions.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5 }}
                    className="bg-[#111608] border border-[#1E2518] rounded-xl p-6"
                  >
                    <h3 className="text-lg font-bold mb-4">Marketing Outreach Suggestions</h3>
                    <ul className="list-decimal list-inside space-y-2 text-sm text-[#9BAD8C]">
                      {marketingSuggestions.map((suggestion, i) => (
                          <li key={i}>{suggestion}</li>
                      ))}
                    </ul>
                  </motion.div>
                )}
            </div>
        )}
      </div>
    </div>
  );
}
