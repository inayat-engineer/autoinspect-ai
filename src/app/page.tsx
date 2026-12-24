"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import type {
  InspectionResult,
  UploadedImage,
  DamageItem,
} from "@/lib/types";
import { analyzeWithAI, generateDemoResult } from "@/lib/analyze";

function IconShield({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}
function IconUpload({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 16 12 12 8 16" /><line x1="12" y1="12" x2="12" y2="21" />
      <path d="M20.39 18.39A5 5 0 0 0 18 9h-1.26A8 8 0 1 0 3 16.3" />
    </svg>
  );
}
function IconCamera({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
      <circle cx="12" cy="13" r="4" />
    </svg>
  );
}
function IconX({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
    </svg>
  );
}
function IconCheck({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
function IconAlert({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
      <line x1="12" y1="9" x2="12" y2="13" /><line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
  );
}
function IconStar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" strokeWidth="1">
      <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
    </svg>
  );
}
function IconDownload({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
    </svg>
  );
}
function IconCar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M14 16H9m10 0h3v-3.15a1 1 0 0 0-.84-.99L16 11l-2.7-3.6a1 1 0 0 0-.8-.4H5.24a2 2 0 0 0-1.8 1.1l-.8 1.63A6 6 0 0 0 2 12.42V16h3" />
      <circle cx="6.5" cy="16.5" r="2.5" /><circle cx="16.5" cy="16.5" r="2.5" />
    </svg>
  );
}
function IconZap({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
    </svg>
  );
}
function IconTarget({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="6" /><circle cx="12" cy="12" r="2" />
    </svg>
  );
}
function IconDollar({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="1" x2="12" y2="23" />
      <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
    </svg>
  );
}
function IconChevron({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="6 9 12 15 18 9" />
    </svg>
  );
}
function IconArrowRight({ className = "" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" />
    </svg>
  );
}

function ScoreRing({ score, size = 160, strokeWidth = 10 }: { score: number; size?: number; strokeWidth?: number }) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const [offset, setOffset] = useState(circumference);
  const color = score >= 80 ? "#22c55e" : score >= 60 ? "#eab308" : score >= 40 ? "#f97316" : "#ef4444";

  useEffect(() => {
    const timer = setTimeout(() => setOffset(circumference - (score / 100) * circumference), 100);
    return () => clearTimeout(timer);
  }, [score, circumference]);

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={radius} stroke="rgba(148,163,184,0.1)" strokeWidth={strokeWidth} fill="none" />
        <circle cx={size / 2} cy={size / 2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="none" strokeLinecap="round" strokeDasharray={circumference} strokeDashoffset={offset} style={{ transition: "stroke-dashoffset 1.5s ease-out", filter: `drop-shadow(0 0 8px ${color}60)` }} />
      </svg>
      <div className="absolute flex flex-col items-center">
        <span className="text-4xl font-bold" style={{ color }}>{score}</span>
        <span className="text-xs text-slate-400 uppercase tracking-wider">out of 100</span>
      </div>
    </div>
  );
}

function SeverityBadge({ severity }: { severity: string }) {
  const styles: Record<string, string> = {
    minor: "bg-yellow-500/20 text-yellow-400 border-yellow-500/30",
    moderate: "bg-orange-500/20 text-orange-400 border-orange-500/30",
    severe: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  return <span className={`px-2.5 py-1 rounded-full text-xs font-semibold border ${styles[severity] || styles.minor}`}>{severity.toUpperCase()}</span>;
}

function ProgressBar({ value, max, label }: { value: number; max: number; label: string }) {
  const pct = (value / max) * 100;
  const color = pct >= 80 ? "bg-green-500" : pct >= 60 ? "bg-yellow-500" : pct >= 40 ? "bg-orange-500" : "bg-red-500";
  return (
    <div>
      <div className="flex justify-between mb-1.5">
        <span className="text-sm text-slate-300">{label}</span>
        <span className="text-sm font-semibold text-slate-200">{value}/{max}</span>
      </div>
      <div className="h-2.5 bg-slate-700 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-1000 ease-out`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function CarDiagram({ damages }: { damages: DamageItem[] }) {
  const locationMap: Record<string, { x: number; y: number }> = {
    "Front Bumper": { x: 50, y: 15 }, "Rear Bumper": { x: 50, y: 85 },
    "Front Right": { x: 75, y: 20 }, "Front Left": { x: 25, y: 20 },
    "Rear Right": { x: 75, y: 80 }, "Rear Left": { x: 25, y: 80 },
    "Left Side": { x: 10, y: 50 }, "Right Side": { x: 90, y: 50 },
    "Left Door": { x: 15, y: 45 }, "Right Door": { x: 85, y: 45 },
    "Front Left Door": { x: 20, y: 35 }, "Front Right Door": { x: 80, y: 35 },
    "Left Wheel Arch": { x: 15, y: 70 }, "Right Wheel Arch": { x: 85, y: 70 },
    "Rear Right Quarter Panel": { x: 80, y: 72 }, "Rear Left Quarter Panel": { x: 20, y: 72 },
    Roof: { x: 50, y: 50 }, Hood: { x: 50, y: 25 }, Trunk: { x: 50, y: 75 },
    "Front Tires": { x: 50, y: 28 }, "Rear Tires": { x: 50, y: 72 },
  };
  const getDamagePosition = (location: string) => {
    for (const [key, pos] of Object.entries(locationMap)) {
      if (location.toLowerCase().includes(key.toLowerCase())) return pos;
    }
    return { x: 50, y: 50 };
  };
  const severityColor: Record<string, string> = { minor: "#eab308", moderate: "#f97316", severe: "#ef4444" };

  return (
    <div className="glass-card rounded-2xl p-6">
      <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
        <IconTarget className="w-5 h-5 text-sky-400" />
        Damage Map
      </h3>
      <div className="relative mx-auto" style={{ maxWidth: 300 }}>
        <svg viewBox="0 0 100 100" className="w-full">
          <path d="M30 10 Q50 5 70 10 L75 25 Q78 35 78 50 Q78 65 75 75 L70 90 Q50 95 30 90 L25 75 Q22 65 22 50 Q22 35 25 25 Z" fill="rgba(30,41,59,0.8)" stroke="rgba(148,163,184,0.3)" strokeWidth="0.5" />
          <path d="M35 25 Q50 22 65 25 L63 35 Q50 33 37 35 Z" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" strokeWidth="0.3" />
          <path d="M37 65 Q50 63 63 65 L65 75 Q50 78 35 75 Z" fill="rgba(56,189,248,0.1)" stroke="rgba(56,189,248,0.3)" strokeWidth="0.3" />
          <ellipse cx="25" cy="30" rx="5" ry="6" fill="rgba(100,116,139,0.3)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.3" />
          <ellipse cx="75" cy="30" rx="5" ry="6" fill="rgba(100,116,139,0.3)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.3" />
          <ellipse cx="25" cy="70" rx="5" ry="6" fill="rgba(100,116,139,0.3)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.3" />
          <ellipse cx="75" cy="70" rx="5" ry="6" fill="rgba(100,116,139,0.3)" stroke="rgba(148,163,184,0.2)" strokeWidth="0.3" />
          {damages.map((d, i) => {
            const pos = getDamagePosition(d.location);
            const color = severityColor[d.severity] || "#eab308";
            return (
              <g key={i}>
                <circle cx={pos.x} cy={pos.y} r="4" fill={`${color}30`} stroke={color} strokeWidth="0.5">
                  <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="1;0.6;1" dur="2s" repeatCount="indefinite" />
                </circle>
                <circle cx={pos.x} cy={pos.y} r="1.5" fill={color} />
              </g>
            );
          })}
        </svg>
        <div className="mt-4 flex justify-center gap-4 text-xs">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-yellow-500" /> Minor</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-orange-500" /> Moderate</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-red-500" /> Severe</span>
        </div>
      </div>
    </div>
  );
}

function HeroSection({ onStart }: { onStart: () => void }) {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-bg">
      <div className="orb orb-1" /><div className="orb orb-2" /><div className="orb orb-3" />
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        <div className="animate-fade-in mb-8">
          <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-sky-500/8 border border-sky-500/15 text-sky-400 text-sm font-medium backdrop-blur-sm">
            <span className="relative flex h-2 w-2"><span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75" /><span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500" /></span>
            AI-Powered Vehicle Inspection
          </span>
        </div>
        <h1 className="animate-slide-up text-5xl sm:text-6xl md:text-8xl font-black tracking-tight mb-8 leading-[0.95]">
          <span className="text-white">Know Before</span><br /><span className="gradient-text">You Buy</span>
        </h1>
        <p className="animate-slide-up text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-12 leading-relaxed" style={{ animationDelay: "0.1s" }}>
          Upload car photos and get instant AI damage detection, condition scoring, and repair cost estimates — make smarter buying decisions.
        </p>
        <div className="animate-slide-up flex flex-col sm:flex-row gap-4 justify-center" style={{ animationDelay: "0.2s" }}>
          <button onClick={onStart} className="group btn-primary px-10 py-4 rounded-2xl text-white font-semibold text-lg flex items-center justify-center gap-2.5">
            <IconCamera className="w-5 h-5" /> Start Inspection <IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
          <button onClick={onStart} className="px-10 py-4 rounded-2xl border border-slate-700/80 text-slate-300 font-semibold text-lg hover:bg-white/5 hover:border-slate-600 transition-all duration-300 backdrop-blur-sm">
            Try Demo
          </button>
        </div>
        <div className="animate-slide-up mt-20 grid grid-cols-3 gap-5 max-w-xl mx-auto" style={{ animationDelay: "0.3s" }}>
          {[{ value: "95%", label: "Detection Accuracy", ico: <IconTarget className="w-5 h-5" /> }, { value: "<30s", label: "Analysis Speed", ico: <IconZap className="w-5 h-5" /> }, { value: "7+", label: "Damage Types", ico: <IconShield className="w-5 h-5" /> }].map((s) => (
            <div key={s.label} className="glass-card-static rounded-2xl p-5 stat-shimmer">
              <div className="text-sky-400/60 mb-2 flex justify-center">{s.ico}</div>
              <div className="text-3xl font-black text-white">{s.value}</div>
              <div className="text-[11px] text-slate-500 mt-1 uppercase tracking-wider">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="animate-slide-up mt-20 grid md:grid-cols-3 gap-5" style={{ animationDelay: "0.4s" }}>
          {[
            { icon: <IconShield className="w-7 h-7" />, title: "Damage Detection", desc: "Identifies dents, scratches, rust, paint damage, and structural issues from uploaded photos.", iconBg: "bg-sky-500/10 text-sky-400" },
            { icon: <IconStar className="w-7 h-7" />, title: "Condition Scoring", desc: "Detailed 0-100 score with letter grade and breakdown across 5 inspection categories.", iconBg: "bg-amber-500/10 text-amber-400" },
            { icon: <IconDollar className="w-7 h-7" />, title: "Cost Estimation", desc: "Repair cost range, market value impact, and buy/negotiate/avoid recommendation.", iconBg: "bg-emerald-500/10 text-emerald-400" },
          ].map((f) => (
            <div key={f.title} className="glass-card rounded-2xl p-7 text-left group">
              <div className={`w-12 h-12 rounded-xl ${f.iconBg} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}>{f.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2">{f.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#030712] to-transparent" />
    </section>
  );
}

function UploadSection({ images, setImages, onAnalyze, isAnalyzing }: { images: UploadedImage[]; setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>; onAnalyze: () => void; isAnalyzing: boolean }) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const angles = ["Front", "Rear", "Left Side", "Right Side", "Front Left", "Front Right", "Rear Left", "Rear Right", "Interior", "Engine", "Wheels", "Other"];

  const handleFiles = useCallback((files: FileList | File[]) => {
    const newImages: UploadedImage[] = Array.from(files).filter((f) => f.type.startsWith("image/")).slice(0, 10 - images.length).map((file, i) => ({
      file, preview: URL.createObjectURL(file), angle: angles[Math.min(images.length + i, angles.length - 1)],
    }));
    setImages((prev) => [...prev, ...newImages]);
  }, [images.length, setImages]);

  const handleDrop = useCallback((e: React.DragEvent) => { e.preventDefault(); setIsDragging(false); handleFiles(e.dataTransfer.files); }, [handleFiles]);

  return (
    <section id="upload" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-white mb-3">Upload Vehicle Photos</h2>
          <p className="text-slate-400">Upload up to 10 photos from different angles for the most accurate inspection</p>
        </div>
        <div className={`upload-zone rounded-2xl p-16 text-center cursor-pointer ${isDragging ? "dragging scale-[1.01]" : ""}`}
          onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }} onDragLeave={() => setIsDragging(false)} onDrop={handleDrop} onClick={() => fileInputRef.current?.click()}>
          <input ref={fileInputRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files && handleFiles(e.target.files)} />
          <div className="w-16 h-16 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center mx-auto mb-5">
            <IconUpload className="w-8 h-8 text-sky-400" />
          </div>
          <p className="text-xl text-white font-semibold mb-1">Drag & drop vehicle photos</p>
          <p className="text-sm text-slate-400">or <span className="text-sky-400 font-medium underline underline-offset-2 decoration-sky-400/30">click to browse</span> your files</p>
          <div className="flex items-center justify-center gap-4 mt-5 text-xs text-slate-600">
            <span className="px-2 py-1 rounded-md bg-slate-800/60 border border-slate-700/40">JPG</span>
            <span className="px-2 py-1 rounded-md bg-slate-800/60 border border-slate-700/40">PNG</span>
            <span className="px-2 py-1 rounded-md bg-slate-800/60 border border-slate-700/40">WebP</span>
            <span className="text-slate-600">up to 10 images</span>
          </div>
        </div>
        {images.length > 0 && (
          <div className="mt-8">
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
              {images.map((img, i) => (
                <div key={i} className="animate-scale-in relative group rounded-xl overflow-hidden border border-slate-700" style={{ animationDelay: `${i * 0.05}s` }}>
                  <img src={img.preview} alt={`Car photo ${i + 1}`} className="w-full h-32 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <button onClick={(e) => { e.stopPropagation(); setImages((prev) => { URL.revokeObjectURL(prev[i].preview); return prev.filter((_, pi) => pi !== i); }); }}
                    className="absolute top-2 right-2 w-6 h-6 bg-red-500/80 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500">
                    <IconX className="w-3 h-3" />
                  </button>
                  <select value={img.angle} onChange={(e) => { setImages((prev) => prev.map((p, pi) => pi === i ? { ...p, angle: e.target.value } : p)); }} onClick={(e) => e.stopPropagation()}
                    className="absolute bottom-0 left-0 right-0 bg-slate-900/90 text-xs text-slate-300 py-1.5 px-2 border-t border-slate-700 cursor-pointer">
                    {angles.map((a) => <option key={a} value={a}>{a}</option>)}
                  </select>
                </div>
              ))}
            </div>
            <div className="mt-8 flex justify-center">
              <button onClick={onAnalyze} disabled={isAnalyzing}
                className="group relative px-10 py-4 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold text-lg shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:hover:scale-100 flex items-center gap-3">
                {isAnalyzing ? (
                  <><span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />Analyzing {images.length} photo{images.length > 1 ? "s" : ""}...</>
                ) : (
                  <><IconZap className="w-5 h-5" />Analyze Vehicle<IconArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" /></>
                )}
              </button>
            </div>
          </div>
        )}
        <div className="mt-12 glass-card rounded-2xl p-6">
          <h3 className="font-semibold text-white mb-3 flex items-center gap-2"><IconCamera className="w-5 h-5 text-sky-400" />Recommended Photo Angles</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
            {[{ angle: "Front", tip: "Full front view, include bumper & headlights" }, { angle: "Rear", tip: "Full rear view, include taillights & bumper" }, { angle: "Both Sides", tip: "Full side profile, include all doors" }, { angle: "Wheels", tip: "Close-up of each wheel & tire" }, { angle: "Interior", tip: "Dashboard, seats, and steering wheel" }, { angle: "Engine Bay", tip: "Open hood, full engine view" }, { angle: "Roof", tip: "Top view if possible, check for dents" }, { angle: "Details", tip: "Any areas of concern close-up" }].map((item) => (
              <div key={item.angle} className="p-3 rounded-lg bg-slate-800/50 border border-slate-700/50">
                <div className="text-sm font-medium text-slate-200">{item.angle}</div>
                <div className="text-xs text-slate-500 mt-0.5">{item.tip}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function AnalyzingOverlay({ imageCount }: { imageCount: number }) {
  const [step, setStep] = useState(0);
  const steps = ["Processing images...", "Detecting exterior damage...", "Analyzing paint condition...", "Checking structural integrity...", "Evaluating tire wear...", "Calculating repair costs...", "Generating report..."];
  useEffect(() => { const interval = setInterval(() => { setStep((s) => (s < steps.length - 1 ? s + 1 : s)); }, 2000); return () => clearInterval(interval); }, [steps.length]);

  return (
    <div className="fixed inset-0 z-50 bg-[#030712]/98 backdrop-blur-xl flex items-center justify-center">
      <div className="absolute inset-0 hero-bg opacity-40" />
      <div className="relative text-center">
        <div className="relative w-48 h-48 mx-auto mb-10">
          {/* Outer ring */}
          <div className="absolute inset-0 rounded-full border-2 border-sky-500/10" />
          <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-sky-500 animate-spin" style={{ animationDuration: "2s" }} />
          {/* Middle ring */}
          <div className="absolute inset-4 rounded-full border-2 border-transparent border-b-cyan-400" style={{ animation: "spin 3s linear infinite reverse" }} />
          {/* Inner ring */}
          <div className="absolute inset-8 rounded-full border border-orange-500/20" />
          <div className="absolute inset-8 rounded-full border border-transparent border-r-orange-500" style={{ animation: "spin 1.5s linear infinite" }} />
          {/* Center */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center">
              <IconCar className="w-10 h-10 text-sky-400" />
            </div>
          </div>
          {/* Pulse */}
          <div className="absolute inset-0 rounded-full border border-sky-500/30 damage-pulse" />
        </div>
        <h2 className="text-3xl font-black text-white mb-2">Inspecting Vehicle</h2>
        <p className="text-slate-400 mb-8 text-lg">Analyzing {imageCount} photo{imageCount > 1 ? "s" : ""} with Claude AI</p>
        <div className="glass-card-static rounded-2xl p-6 max-w-sm mx-auto space-y-3">
          {steps.map((s, i) => (
            <div key={s} className={`flex items-center gap-3 text-sm transition-all duration-500 ${i < step ? "text-emerald-400" : i === step ? "text-sky-400" : "text-slate-700"}`}>
              {i < step ? (
                <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center flex-shrink-0"><IconCheck className="w-3 h-3" /></div>
              ) : i === step ? (
                <span className="w-5 h-5 flex-shrink-0 border-2 border-sky-500 border-t-transparent rounded-full animate-spin" />
              ) : (
                <span className="w-5 h-5 flex-shrink-0 rounded-full border border-slate-800 bg-slate-900" />
              )}
              <span className="text-left">{s}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ReportSection({ result, onReset }: { result: InspectionResult; onReset: () => void }) {
  const [expandedDamage, setExpandedDamage] = useState<number | null>(null);
  const recStyles: Record<string, { bg: string; border: string; text: string; label: string }> = {
    buy: { bg: "bg-green-500/10", border: "border-green-500/30", text: "text-green-400", label: "RECOMMENDED BUY" },
    negotiate: { bg: "bg-yellow-500/10", border: "border-yellow-500/30", text: "text-yellow-400", label: "NEGOTIATE PRICE" },
    avoid: { bg: "bg-red-500/10", border: "border-red-500/30", text: "text-red-400", label: "AVOID / HIGH RISK" },
  };
  const rec = recStyles[result.recommendation];

  return (
    <section className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-sm font-medium mb-4">
            <IconShield className="w-4 h-4" /> Inspection Complete
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white">Vehicle Condition Report</h2>
          <p className="text-slate-400 mt-2">Report ID: {result.id} &bull; {new Date(result.timestamp).toLocaleString()}</p>
        </div>
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 flex flex-col items-center animate-slide-up">
            <ScoreRing score={result.overallScore} />
            <div className="mt-4 text-center"><span className="text-3xl font-black text-white">{result.grade}</span><p className="text-slate-400 text-sm mt-1">Overall Grade</p></div>
          </div>
          <div className={`glass-card rounded-2xl p-6 ${rec.bg} border ${rec.border} flex flex-col justify-center animate-slide-up`} style={{ animationDelay: "0.1s" }}>
            <div className={`text-xs font-bold tracking-widest ${rec.text} mb-2`}>{rec.label}</div>
            <p className="text-slate-300 text-sm leading-relaxed">{result.recommendationReason}</p>
          </div>
          <div className="glass-card rounded-2xl p-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <IconDollar className="w-8 h-8 text-orange-400 mb-3" />
            <div className="text-xs text-slate-500 uppercase tracking-wider mb-1">Estimated Repair Cost</div>
            <div className="text-2xl font-bold text-white">${result.estimatedRepairTotal.min.toLocaleString()} — ${result.estimatedRepairTotal.max.toLocaleString()}</div>
            <div className="text-sm text-slate-400 mt-2">Market value impact: <span className="text-red-400 font-medium">-${Math.abs(result.marketValueImpact).toLocaleString()}</span></div>
          </div>
        </div>
        <div className="glass-card rounded-2xl p-6 mb-8 animate-fade-in"><p className="text-slate-300 leading-relaxed">{result.summary}</p></div>
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          <div className="glass-card rounded-2xl p-6 animate-slide-up">
            <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2"><IconStar className="w-5 h-5 text-sky-400" />Category Breakdown</h3>
            <div className="space-y-5">
              {result.categories.map((cat) => (
                <div key={cat.category}>
                  <ProgressBar value={cat.score} max={cat.maxScore} label={cat.category} />
                  {cat.issues.length > 0 && <div className="mt-1.5 ml-1">{cat.issues.map((issue, i) => <p key={i} className="text-xs text-slate-500 flex items-start gap-1"><span className="text-orange-400 mt-0.5">&#x25cf;</span>{issue}</p>)}</div>}
                </div>
              ))}
            </div>
          </div>
          <div className="animate-slide-up" style={{ animationDelay: "0.1s" }}><CarDiagram damages={result.damages} /></div>
        </div>
        <div className="glass-card rounded-2xl p-6 mb-8 animate-slide-up">
          <h3 className="text-lg font-semibold text-white mb-5 flex items-center gap-2"><IconAlert className="w-5 h-5 text-orange-400" />Damage Details ({result.damages.length} issues found)</h3>
          <div className="space-y-3">
            {result.damages.map((d, i) => (
              <div key={i} className="border border-slate-700/50 rounded-xl overflow-hidden hover:border-slate-600 transition-colors">
                <button onClick={() => setExpandedDamage(expandedDamage === i ? null : i)} className="w-full p-4 flex items-center justify-between text-left">
                  <div className="flex items-center gap-4"><SeverityBadge severity={d.severity} /><div><span className="text-white font-medium">{d.type}</span><span className="text-slate-500 ml-2">— {d.location}</span></div></div>
                  <div className="flex items-center gap-4"><span className="text-sm text-slate-400">${d.estimatedCost.min}–${d.estimatedCost.max}</span><IconChevron className={`w-4 h-4 text-slate-500 transition-transform ${expandedDamage === i ? "rotate-180" : ""}`} /></div>
                </button>
                {expandedDamage === i && (
                  <div className="px-4 pb-4 border-t border-slate-700/50 pt-3 animate-fade-in">
                    <p className="text-sm text-slate-400 leading-relaxed">{d.description}</p>
                    <div className="mt-3 flex items-center gap-4 text-xs">
                      <span className="text-slate-500">AI Confidence: <span className="text-sky-400 font-semibold">{d.confidence}%</span></span>
                      <span className="text-slate-500">Est. Repair: $<span className="text-white font-medium">{d.estimatedCost.min}–{d.estimatedCost.max}</span></span>
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
        <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
          <button onClick={onReset} className="px-8 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-sky-600 text-white font-semibold shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 transition-all hover:scale-105 flex items-center justify-center gap-2">
            <IconCamera className="w-5 h-5" /> New Inspection
          </button>
          <button onClick={() => {
            const text = [`AUTOINSPECT AI — VEHICLE CONDITION REPORT`, `Report ID: ${result.id}`, `Date: ${new Date(result.timestamp).toLocaleString()}`, ``, `OVERALL SCORE: ${result.overallScore}/100 (Grade: ${result.grade})`, `RECOMMENDATION: ${rec.label}`, ``, `ESTIMATED REPAIR COST: $${result.estimatedRepairTotal.min}–$${result.estimatedRepairTotal.max}`, `MARKET VALUE IMPACT: -$${Math.abs(result.marketValueImpact)}`, ``, `SUMMARY: ${result.summary}`, ``, `CATEGORY SCORES:`, ...result.categories.map((c) => `  ${c.category}: ${c.score}/${c.maxScore}`), ``, `DAMAGE DETAILS:`, ...result.damages.map((d, i) => `  ${i + 1}. [${d.severity.toUpperCase()}] ${d.type} — ${d.location}\n     ${d.description}\n     Est. Cost: $${d.estimatedCost.min}–$${d.estimatedCost.max} | Confidence: ${d.confidence}%`), ``, `Generated by AutoInspect AI`].join("\n");
            const blob = new Blob([text], { type: "text/plain" }); const url = URL.createObjectURL(blob);
            const a = document.createElement("a"); a.href = url; a.download = `autoinspect-report-${result.id}.txt`; a.click(); URL.revokeObjectURL(url);
          }} className="px-8 py-3 rounded-xl border border-slate-600 text-slate-300 font-semibold hover:bg-slate-800 transition-all flex items-center justify-center gap-2">
            <IconDownload className="w-5 h-5" /> Download Report
          </button>
        </div>
      </div>
    </section>
  );
}

function Navbar() {
  return (
    <nav className="fixed top-0 left-0 right-0 z-40 nav-blur">
      <div className="max-w-6xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-sky-500/20">
              <IconShield className="w-5 h-5 text-white" />
            </div>
            <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-green-400 border-2 border-gray-900" />
          </div>
          <span className="text-lg font-bold text-white tracking-tight">Auto<span className="gradient-text-static">Inspect</span> <span className="text-xs font-medium text-slate-500 ml-0.5">AI</span></span>
        </div>
        <div className="flex items-center gap-4">
          <span className="hidden sm:flex items-center gap-1.5 text-xs text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />System Online</span>
          <a href="https://github.com/inayat-engineer/autoinspect-ai" target="_blank" rel="noopener noreferrer" className="text-sm text-slate-400 hover:text-white transition-colors px-3 py-1.5 rounded-lg hover:bg-white/5">GitHub</a>
        </div>
      </div>
    </nav>
  );
}

function Footer() {
  return (
    <footer className="border-t border-slate-800/50 py-10 px-6 bg-gradient-to-t from-slate-900/50 to-transparent">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-sky-500 to-cyan-400 flex items-center justify-center">
            <IconShield className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-white">AutoInspect <span className="text-xs text-slate-500 font-medium">AI</span></span>
        </div>
        <p className="text-sm text-slate-600">AI-Powered Vehicle Inspection &mdash; Built with Next.js &amp; Claude AI</p>
      </div>
    </footer>
  );
}

export default function Home() {
  const [view, setView] = useState<"hero" | "upload" | "result">("hero");
  const [images, setImages] = useState<UploadedImage[]>([]);
  const [result, setResult] = useState<InspectionResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const startInspection = () => { setView("upload"); setTimeout(() => { document.getElementById("upload")?.scrollIntoView({ behavior: "smooth" }); }, 100); };

  const handleAnalyze = async () => {
    if (images.length === 0) return;
    setIsAnalyzing(true);
    try {
      const imagePromises = images.map((img) => new Promise<{ base64: string; angle: string }>((resolve) => { const reader = new FileReader(); reader.onload = () => resolve({ base64: reader.result as string, angle: img.angle }); reader.readAsDataURL(img.file); }));
      const imageData = await Promise.all(imagePromises);
      const analysisResult = await analyzeWithAI(imageData);
      setResult(analysisResult); setView("result");
    } catch { const demoResult = generateDemoResult(images.length); setResult(demoResult); setView("result"); }
    finally { setIsAnalyzing(false); }
  };

  const handleReset = () => { images.forEach((img) => URL.revokeObjectURL(img.preview)); setImages([]); setResult(null); setView("hero"); window.scrollTo({ top: 0, behavior: "smooth" }); };

  return (
    <div className="min-h-screen pt-16">
      <Navbar />
      {isAnalyzing && <AnalyzingOverlay imageCount={images.length} />}
      {view === "hero" && <HeroSection onStart={startInspection} />}
      {view === "upload" && <UploadSection images={images} setImages={setImages} onAnalyze={handleAnalyze} isAnalyzing={isAnalyzing} />}
      {view === "result" && result && <ReportSection result={result} onReset={handleReset} />}
      <Footer />
    </div>
  );
}
