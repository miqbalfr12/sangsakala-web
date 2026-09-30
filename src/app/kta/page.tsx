"use client";

import { useState } from "react";
import Link from "next/link";
import { TacticalOutline } from "@/components/tactical/TacticalOutline";
import { verifyKtaApi, type KtaVerificationResult } from "@/lib/kta";
import { 
  ShieldCheck, 
  Search, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  ArrowRight, 
  UserPlus, 
  RefreshCw,
  Award,
  Calendar,
  Building,
  User,
  Sparkles
} from "lucide-react";

export default function KtaPortalPage() {
  const [ktaInput, setKtaInput] = useState("");
  const [nameInput, setNameInput] = useState("");
  const [isSearching, setIsSearching] = useState(false);
  const [result, setResult] = useState<KtaVerificationResult | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleanKta = ktaInput.trim();
    if (!cleanKta) return;

    setIsSearching(true);
    setHasSearched(true);
    try {
      const res = await verifyKtaApi(cleanKta, nameInput.trim());
      setResult(res);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#080B10] text-[#ECE8E1] relative overflow-hidden select-none pb-24">
      {/* Background Grid & Watermark */}
      <div className="absolute inset-0 tactical-grid opacity-30 pointer-events-none" />
      <div className="absolute right-6 top-20 hidden lg:block text-right pointer-events-none">
        <span className="text-9xl font-display font-bold text-white/[0.03] tracking-widest uppercase block">
          MEMBERSHIP
        </span>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 max-w-4xl relative z-10 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-[#FF4655] tracking-widest uppercase border border-[#FF4655]/30 bg-[#FF4655]/10 px-3 py-1">
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>PORTAL KEANGGOTAAN FESPATI GARUT // KTA RESMI</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold uppercase tracking-tight text-white">
            PUSAT LAYANAN & CEK KTA
          </h1>
          <p className="text-white/60 text-xs sm:text-sm font-mono max-w-xl mx-auto">
            Verifikasi status keaktifan KTA, perpanjangan masa berlaku 1 tahun, atau registrasi atlet/anggota baru FESPATI Kabupaten Garut.
          </p>
        </div>

        {/* Action Quick Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <Link
            href="/kta/register"
            className="p-6 bg-[#0F141E]/90 border border-white/10 hover:border-[#FF4655]/50 transition-all clip-chamfer-card group relative block"
          >
            <TacticalOutline variant="card" className="text-white/10 group-hover:text-[#FF4655]/30" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-[#FF4655]/10 border border-[#FF4655]/30 flex items-center justify-center text-[#FF4655]">
                <UserPlus className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-white uppercase group-hover:text-[#FF4655] transition-colors">
                  Daftar KTA Baru
                </h3>
                <span className="text-[11px] font-mono text-white/50">Biaya: Rp 125.000 / 1 Tahun</span>
              </div>
            </div>
            <p className="text-xs font-mono text-white/60 leading-relaxed">
              Pendaftaran anggota resmi baru FESPATI Garut. Pengajuan nomor KTA langsung diteruskan ke Pengurus Pusat.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono text-[#FF4655] font-bold mt-4">
              <span>ISI FORMULIR PENDAFTARAN</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>

          <Link
            href="/kta/renew"
            className="p-6 bg-[#0F141E]/90 border border-white/10 hover:border-amber-500/50 transition-all clip-chamfer-card group relative block"
          >
            <TacticalOutline variant="card" className="text-white/10 group-hover:text-amber-500/30" />
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
                <RefreshCw className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-heading font-bold text-base text-white uppercase group-hover:text-amber-400 transition-colors">
                  Perpanjang KTA
                </h3>
                <span className="text-[11px] font-mono text-white/50">Biaya: Rp 80.000 / 1 Tahun</span>
              </div>
            </div>
            <p className="text-xs font-mono text-white/60 leading-relaxed">
              Perpanjang masa berlaku KTA yang telah kedaluwarsa atau mendekati masa berakhir agar tetap aktif di jalur SELEKCAB.
            </p>
            <div className="flex items-center gap-1.5 text-xs font-mono text-amber-400 font-bold mt-4">
              <span>PERPANJANG KTA SEKARANG</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </div>
          </Link>
        </div>

        {/* Search / Verification Form */}
        <div className="bg-[#0F141E]/95 border border-white/15 p-6 sm:p-8 clip-chamfer-card relative">
          <TacticalOutline variant="card" className="text-white/15" />
          
          <div className="relative z-10 space-y-5">
            <div className="flex items-center gap-2 text-xs font-mono text-[#FF4655] uppercase tracking-wider">
              <Search className="w-4 h-4" />
              <span>// CEK DATA ANGGOTA & VALIDASI KTA</span>
            </div>

            <form onSubmit={handleSearch} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="text-[11px] font-mono text-white/60 uppercase block mb-1">
                    Nomor KTA Resmi:
                  </label>
                  <input
                    type="text"
                    value={ktaInput}
                    onChange={(e) => setKtaInput(e.target.value)}
                    placeholder="Contoh: 2030200834"
                    required
                    className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655] transition-colors"
                  />
                </div>
                <div>
                  <label className="text-[11px] font-mono text-white/60 uppercase block mb-1">
                    Nama Pemilik (Opsional untuk cek nama):
                  </label>
                  <input
                    type="text"
                    value={nameInput}
                    onChange={(e) => setNameInput(e.target.value)}
                    placeholder="Masukkan nama untuk kecocokan..."
                    className="w-full bg-[#141A24] border border-white/20 text-white px-3.5 py-2.5 text-sm font-mono outline-none focus:border-[#FF4655] transition-colors"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isSearching || !ktaInput.trim()}
                className="w-full py-3.5 bg-[#FF4655] hover:bg-[#FF5E6D] disabled:opacity-40 text-white font-heading font-bold text-xs uppercase tracking-widest clip-chamfer-btn transition-all flex items-center justify-center gap-2"
              >
                {isSearching ? (
                  <>MEMERIKSA DATABASE RESMI...</>
                ) : (
                  <>
                    <Search className="w-4 h-4" />
                    PERIKSA STATUS KTA SEKARANG
                  </>
                )}
              </button>
            </form>

            {/* Result Box */}
            {hasSearched && result && (
              <div className="pt-4 border-t border-white/10 space-y-4">
                <div
                  className={`p-4 border ${
                    result.code === "ACTIVE_MATCH"
                      ? "border-emerald-500/40 bg-emerald-950/20 text-emerald-300"
                      : result.code === "EXPIRED"
                      ? "border-amber-500/40 bg-amber-950/20 text-amber-300"
                      : "border-red-500/40 bg-red-950/20 text-red-300"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-heading font-bold text-sm tracking-wider uppercase flex items-center gap-2">
                      {result.code === "ACTIVE_MATCH" ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                      ) : result.code === "EXPIRED" ? (
                        <AlertTriangle className="w-4 h-4 text-amber-400" />
                      ) : (
                        <XCircle className="w-4 h-4 text-red-400" />
                      )}
                      {result.badgeLabel}
                    </span>
                    <span className="text-[10px] font-mono border px-2 py-0.5 border-current">
                      {result.code}
                    </span>
                  </div>
                  <p className="text-xs font-mono leading-relaxed">{result.message}</p>
                </div>

                {/* Member Card Detail */}
                {result.member && (
                  <div className="bg-[#141A24] border border-white/10 p-5 space-y-3">
                    <div className="text-xs font-mono text-white/50 uppercase tracking-widest flex items-center gap-1.5 border-b border-white/10 pb-2">
                      <Award className="w-4 h-4 text-[#FF4655]" />
                      <span>DOSSIER KEANGGOTAAN FESPATI GARUT</span>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs font-mono">
                      <div>
                        <span className="text-white/40 block text-[10px]">NAMA LENGKAP:</span>
                        <span className="font-bold text-white text-sm">{result.member.nama}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px]">NOMOR KTA:</span>
                        <span className="font-bold text-[#FF4655] tracking-widest text-sm">{result.member.nia}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px]">KLUB / KONTINGEN:</span>
                        <span className="text-white">{result.member.klub || "-"}</span>
                      </div>
                      <div>
                        <span className="text-white/40 block text-[10px]">MASA BERLAKU S/D:</span>
                        <span className={result.code === "ACTIVE_MATCH" ? "text-emerald-400 font-bold" : "text-amber-400 font-bold"}>
                          {result.member.masaBerlaku || "-"}
                        </span>
                      </div>
                    </div>

                    {result.code === "EXPIRED" && (
                      <div className="pt-2">
                        <Link
                          href={`/kta/renew?kta=${encodeURIComponent(result.member.nia)}`}
                          className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-heading font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2"
                        >
                          <RefreshCw className="w-3.5 h-3.5" />
                          PERPANJANG KTA INI SEKARANG (RP 80.000)
                        </Link>
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
