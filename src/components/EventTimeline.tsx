import React from "react";

interface TimelineItem {
 no: string;
 judul: string;
 tanggalMulai: string;
 tanggalSelesai: string;
 link: string;
 ikon: string;
 status: string;
 tampilDi: string;
}

const ITEMS_PER_ROW = 4;

function TimelineCard({item}: {item: TimelineItem}) {
 const isDone = item.status === "selesai";
 const isActive = item.status === "berlangsung";

 return (
  <div className="relative flex flex-col items-center gap-1 w-full z-10 pb-2">
   <div className="relative z-10 mt-2 shrink-0 w-12 h-12 sm:w-14 sm:h-14">
    <div
     className={`w-full h-full rounded-full flex items-center justify-center text-xl sm:text-2xl shadow-sm border-2 transition-all ${
      isDone
       ? "bg-emerald-50 dark:bg-emerald-950/40 border-emerald-500"
       : isActive
       ? "bg-amber-50 dark:bg-amber-950/40 border-amber-500 ring-2 ring-amber-400/50 ring-offset-1 ring-offset-background"
       : "bg-muted/60 dark:bg-muted/30 border-border/80"
     }`}>
     <span>{item.ikon}</span>
    </div>

    <div
     className={`absolute w-5 h-5 rounded-full border-2 border-background flex items-center justify-center shadow-xs z-20 text-white ${
      isDone
       ? "bg-emerald-600"
       : isActive
       ? "bg-amber-500"
       : "bg-muted-foreground/60"
     }`}
     style={{
      bottom: 0,
      right: 0,
      transform: "translate(10%, 10%)",
     }}>
     {isDone ? (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={4}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
      </svg>
     ) : isActive ? (
      <svg className="w-3 h-3 animate-spin" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
      </svg>
     ) : (
      <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
       <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
     )}
    </div>
   </div>

   <p
    className={`text-center text-xs sm:text-sm font-bold leading-tight mt-1.5 px-1 ${
     isDone
      ? "text-emerald-700 dark:text-emerald-400"
      : isActive
      ? "text-amber-700 dark:text-amber-400"
      : "text-foreground/80"
    }`}>
    {item.judul}
   </p>

   {(item.tanggalMulai || item.tanggalSelesai) && (
    <p className="text-[10px] text-muted-foreground font-medium text-center leading-snug px-1 mt-0.5">
     {item.tanggalMulai}
     {item.tanggalSelesai && item.tanggalSelesai !== item.tanggalMulai
      ? ` s/d ${item.tanggalSelesai}`
      : ""}
    </p>
   )}

   {item.link && (
    <a
     href={item.link}
     target="_blank"
     rel="noreferrer"
     className="mt-1 text-[10px] px-2 py-0.5 rounded-md border border-primary/30 text-primary hover:bg-primary/10 transition-colors font-medium">
     Selengkapnya
    </a>
   )}
  </div>
 );
}

export default async function EventTimeline({ spreadsheetId, title }: { spreadsheetId: string, title?: string }) {
 const now = Date.now();
 // Waktu WIB (UTC+7)
 const startOf19Sep = new Date("2026-09-19T00:00:00+07:00").getTime();
 const endOf19Sep = new Date("2026-09-19T23:59:59+07:00").getTime();

 // 1. Ambil Stage Locks (Kualifikasi, Eliminasi, Aduan) dari API
 let stagesList: any[] = [];
 try {
  const API_URL = process.env.NEXT_PUBLIC_API_URL || "https://api.sangsakala.com";
  const resStages = await fetch(`${API_URL}/scores/stages`, { next: { revalidate: 30 } });
  if (resStages.ok) {
   const json = await resStages.json();
   if (json.success && Array.isArray(json.list)) {
    stagesList = json.list;
   }
  }
 } catch (err) {
  console.warn("Could not fetch stages from API:", err);
 }

 const competitionCategories = stagesList.filter(
  (c) => !c.slug?.toLowerCase().includes("official") && !c.name?.toLowerCase().includes("official")
 );
 const nonU9Categories = competitionCategories.filter(
  (c) => !c.slug?.toLowerCase().includes("u9") && !c.name?.toLowerCase().includes("u9")
 );

 // 2. Ambil Status Acara (Aduan, UPP, & Sertifikat) dari Sangsakala Socket Server
 let socketState: any = {};
 try {
  const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "https://socket.sangsakala.com";
  const resSocket = await fetch(`${SOCKET_URL}/global-state`, { next: { revalidate: 15 } });
  if (resSocket.ok) {
   const json = await resSocket.json();
   if (json.success && json.state) {
    socketState = json.state;
   }
  }
 } catch (err) {
  console.warn("Could not fetch global state from socket:", err);
 }

 const parseSocketState = (val: any): string => {
  if (val === "done" || val === true) return "selesai";
  if (val === "loading") return "berlangsung";
  return "akan-datang";
 };

 const statusAduanController = parseSocketState(socketState.aduan);
 const statusUpp = parseSocketState(socketState.upp);
 const statusSertifikat = parseSocketState(socketState.sertifikat);

 // Kualifikasi: Selesai jika 8 kategori terbuka + minimal 1 eliminasi terbuka
 const kualifikasiOpenCount = competitionCategories.filter((c) => Boolean(c.showKualifikasi)).length;
 const eliminasiOpenCount = nonU9Categories.filter((c) => Boolean(c.showEliminasi)).length;
 const aduanOpenCount = nonU9Categories.filter((c) => Boolean(c.showAduan)).length;

 let statusKualifikasi = "akan-datang";
 if (
  competitionCategories.length > 0 &&
  kualifikasiOpenCount >= competitionCategories.length &&
  (eliminasiOpenCount > 0 || aduanOpenCount > 0 || statusAduanController === "selesai")
 ) {
  statusKualifikasi = "selesai";
 } else if (kualifikasiOpenCount > 0) {
  statusKualifikasi = "berlangsung";
 }

 // Eliminasi: Kategori non-U9 (6 kategori). Selesai jika 6 terbuka + aduan mulai dibuka / selesai
 let statusEliminasi = "akan-datang";
 if (
  nonU9Categories.length > 0 &&
  eliminasiOpenCount >= nonU9Categories.length &&
  (aduanOpenCount > 0 || statusAduanController === "selesai")
 ) {
  statusEliminasi = "selesai";
 } else if (eliminasiOpenCount > 0) {
  statusEliminasi = "berlangsung";
 }

 // Aduan: Terbuka jika stage lock terbuka, tapi baru selesai jika dipicu trigger di controller
 let statusAduan = "akan-datang";
 if (statusAduanController === "selesai") {
  statusAduan = "selesai";
 } else if (aduanOpenCount > 0 || statusAduanController === "berlangsung") {
  statusAduan = "berlangsung";
 }

 // 1. Pelaksanaan / Pertandingan:
 // Pada Hari H (19/09/2026), baru hijau jika Eliminasi & Aduan sudah semua hijau
 let statusPelaksanaan = "akan-datang";
 if (statusEliminasi === "selesai" && statusAduan === "selesai") {
  statusPelaksanaan = "selesai";
 } else if (now >= startOf19Sep) {
  statusPelaksanaan = "berlangsung";
 }

 const applySmartStatus = (judul: string, rawStatus: string): string => {
  const j = judul.toLowerCase();

  // 1. Pelaksanaan: by tanggal otomatis (19/09/2026: proses, lewat: selesai)
  if (j.includes("pelaksanaan") || (j.includes("pertandingan") && !j.includes("hasil"))) {
   return statusPelaksanaan;
  }
  // 2. Kualifikasi: dari Stage Lock
  if (j.includes("kualifikasi")) {
   return statusKualifikasi;
  }
  // 3. Eliminasi: dari Stage Lock
  if (j.includes("eliminasi")) {
   return statusEliminasi;
  }
  // 4. Aduan: dari Stage Lock
  if (j.includes("aduan")) {
   return statusAduan;
  }
  // 5. UPP: dari Status Acara controller
  if (j.includes("upp") || j.includes("upacara penerimaan piagam")) {
   return statusUpp;
  }
  // 6. Sertifikat: dari Status Acara controller
  if (j.includes("sertifikat")) {
   return statusSertifikat;
  }
  // 7. Pengumuman Pasca Sanggah: proses
  if (j.includes("pasca sanggah")) {
   return now >= startOf19Sep ? "selesai" : "berlangsung";
  }
  // 8. Technical Meeting Online: selesai
  if (j.includes("technical meeting")) {
   return "selesai";
  }
  // 9. Pendaftaran & Masa Sanggah: selesai
  if (j.includes("pendaftaran") || j.includes("sanggah")) {
   return "selesai";
  }
  // 10. Pengumuman Pendaftaran & Pengumuman Hasil: selesai
  if (j.includes("pengumuman")) {
   return "selesai";
  }

  return rawStatus;
 };

 let items: TimelineItem[] = [];

 try {
  const MASTER_SPREADSHEET_ID = spreadsheetId;
  const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL || "https://socket.sangsakala.com";
  const API_KEY = process.env.GOOGLE_API_KEY;

  if (API_KEY) {
   const googleUrl = `https://sheets.googleapis.com/v4/spreadsheets/${MASTER_SPREADSHEET_ID}/values/Timeline Acara!A:Z?key=${API_KEY}`;
   const proxyUrl = `${SOCKET_URL}/proxy?url=${encodeURIComponent(googleUrl)}`;

   const res = await fetch(proxyUrl, { next: { revalidate: 60 } });
   if (res.ok) {
    const raw = await res.json();
    if (raw.values && raw.values.length >= 2) {
     const rows: string[][] = raw.values;
     const headers = rows[0].map((h: string) => h.toString().trim().toLowerCase());

     const col = (name: string) => headers.indexOf(name);
     const cNo = col("no");
     const cJudul = col("judul");
     const cMulai = col("tanggal mulai");
     const cSelesai = col("tanggal selesai");
     const cLink = col("link");
     const cIkon = col("ikon");
     const cStatus = col("status");
     const cTampil = col("tampil di");

     items = rows
      .slice(1)
      .filter((row) => {
       if (!row[cJudul] || !row[cJudul].toString().trim()) return false;
       const rowTampil = cTampil !== -1 ? (row[cTampil] || "semua").toString().trim().toLowerCase() : "semua";
       return rowTampil === "semua" || rowTampil === "web";
      })
      .map((row) => {
       const judul = cJudul !== -1 ? (row[cJudul] || "").toString().trim() : "";
       let mappedIcon = "📅";
       const j = judul.toLowerCase();
       if (j.includes("pengumuman pendaftaran")) mappedIcon = "📢";
       else if (j.includes("hasil pendaftaran")) mappedIcon = "📋";
       else if (j.includes("pasca sanggah")) mappedIcon = "📜";
       else if (j.includes("pendaftaran")) mappedIcon = "📝";
       else if (j.includes("sanggah")) mappedIcon = "📄";
       else if (j.includes("technical meeting")) mappedIcon = "💻";
       else if (j.includes("pelaksanaan")) mappedIcon = "🏹";
       else if (j.includes("kualifikasi")) mappedIcon = "🎯";
       else if (j.includes("eliminasi")) mappedIcon = "🏹";
       else if (j.includes("aduan")) mappedIcon = "⚔️";
       else if (j.includes("upacara") || j.includes("upp")) mappedIcon = "🏆";
       else if (j.includes("sertifikat")) mappedIcon = "🏅";
       else mappedIcon = cIkon !== -1 ? (row[cIkon] || "📅").toString().trim() : "📅";

       const rawStatus = cStatus !== -1 ? (row[cStatus] || "akan-datang").toString().trim().toLowerCase() : "akan-datang";
       const status = applySmartStatus(judul, rawStatus);

       let link = cLink !== -1 ? (row[cLink] || "").toString().trim() : "";
       if (j.includes("technical meeting")) {
        link = "https://drive.google.com/file/d/1d1OSLNFrJq0JiwgLkhNnQlMbR-rWQIhC/view?usp=drive_link";
       }

       return {
        no: cNo !== -1 ? (row[cNo] || "").toString().trim() : "",
        judul,
        tanggalMulai: cMulai !== -1 ? (row[cMulai] || "").toString().trim() : "",
        tanggalSelesai: cSelesai !== -1 ? (row[cSelesai] || "").toString().trim() : "",
        link,
        ikon: mappedIcon,
        status,
        tampilDi: cTampil !== -1 ? (row[cTampil] || "semua").toString().trim().toLowerCase() : "semua",
       };
      });
    }
   }
  }
 } catch (error) {
  console.warn("Google Sheet timeline fetch error, using official fallback timeline:", error);
 }

 // Fallback official IHC 2026 timeline if Google Sheets is empty / unavailable
 if (!items.length) {
  items = [
   {
    no: "1",
    judul: "Pengumuman Pendaftaran",
    tanggalMulai: "01/08/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "📢",
    status: "selesai",
    tampilDi: "web",
   },
   {
    no: "2",
    judul: "Pendaftaran",
    tanggalMulai: "01/08/2026",
    tanggalSelesai: "17/09/2026",
    link: "",
    ikon: "📝",
    status: "selesai",
    tampilDi: "web",
   },
   {
    no: "3",
    judul: "Pengumuman Hasil Pendaftaran",
    tanggalMulai: "10/09/2026",
    tanggalSelesai: "10/09/2026",
    link: "https://indonesia-horsebow-competition-2026.sangsakala.com/",
    ikon: "📋",
    status: "selesai",
    tampilDi: "web",
   },
   {
    no: "4",
    judul: "Masa Sanggah Pendaftaran",
    tanggalMulai: "10/09/2026",
    tanggalSelesai: "17/09/2026",
    link: "",
    ikon: "📄",
    status: "selesai",
    tampilDi: "web",
   },
   {
    no: "5",
    judul: "Technical Meeting Online",
    tanggalMulai: "17/09/2026",
    tanggalSelesai: "17/09/2026",
    link: "https://drive.google.com/file/d/1d1OSLNFrJq0JiwgLkhNnQlMbR-rWQIhC/view?usp=drive_link",
    ikon: "💻",
    status: "selesai",
    tampilDi: "web",
   },
   {
    no: "6",
    judul: "Pengumuman Pasca Sanggah",
    tanggalMulai: "18/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "📜",
    status: "berlangsung",
    tampilDi: "web",
   },
   {
    no: "7",
    judul: "Pelaksanaan",
    tanggalMulai: "19/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "🏹",
    status: statusPelaksanaan,
    tampilDi: "web",
   },
   {
    no: "8",
    judul: "Kualifikasi",
    tanggalMulai: "19/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "🎯",
    status: statusKualifikasi,
    tampilDi: "web",
   },
   {
    no: "9",
    judul: "Eliminasi",
    tanggalMulai: "19/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "🏹",
    status: statusEliminasi,
    tampilDi: "web",
   },
   {
    no: "10",
    judul: "Aduan",
    tanggalMulai: "19/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "⚔️",
    status: statusAduan,
    tampilDi: "web",
   },
   {
    no: "11",
    judul: "Upacara Penerimaan Piagam (UPP)",
    tanggalMulai: "19/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "🏆",
    status: statusUpp,
    tampilDi: "web",
   },
   {
    no: "12",
    judul: "Sertifikat",
    tanggalMulai: "20/09/2026",
    tanggalSelesai: "",
    link: "",
    ikon: "🏅",
    status: statusSertifikat,
    tampilDi: "web",
   },
  ];
 }

 const groupedRows: TimelineItem[][] = [];
 for (let i = 0; i < items.length; i += ITEMS_PER_ROW) {
  groupedRows.push(items.slice(i, i + ITEMS_PER_ROW));
 }

 return (
  <div className="bg-card rounded-2xl shadow-sm border border-border/80 p-5 sm:p-7 mb-8 w-full transition-colors duration-200">
   <h2 className="text-xs sm:text-sm font-extrabold text-muted-foreground mb-6 uppercase tracking-wider flex items-center gap-2">
    <span>📅</span> RANGKAIAN ACARA {title && title.toUpperCase()}
   </h2>

   <div className="flex flex-col w-full relative">
    {groupedRows.map((row, rowIndex) => {
     const displayRow = row;
     const isLastRow = rowIndex === groupedRows.length - 1;

     return (
      <div key={rowIndex} className="flex flex-col w-full">
       <div className="relative w-full">
        <svg className="absolute top-0 left-0 w-full h-full pointer-events-none z-0" style={{overflow: "visible"}}>
         {displayRow.map((item, i) => {
          if (i === displayRow.length - 1) return null;
          const isDone = item.status === "selesai";
          const strokeColor = isDone ? "#22c55e" : "var(--border, #e5e7eb)";
          const cx1 = i * 25 + 12.5;
          const cx2 = (i + 1) * 25 + 12.5;
          return (
           <g key={`arrow-${i}`}>
            <line x1={`calc(${cx1}% + 32px)`} y1="34px" x2={`calc(${cx2}% - 32px)`} y2="34px" stroke={strokeColor} strokeWidth="2" strokeDasharray={isDone ? "" : "4 4"} />
            <path d={`M calc(${cx2}% - 32px - 5px) 30px L calc(${cx2}% - 32px) 34px L calc(${cx2}% - 32px - 5px) 38px`} fill="none" stroke={strokeColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
           </g>
          );
         })}
        </svg>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-y-6 sm:gap-0 w-full relative z-10">
         {displayRow.map((item, i) => (
          <TimelineCard key={i} item={item} />
         ))}
        </div>
       </div>

       {!isLastRow && (
        <div className="w-full h-8 my-2 relative hidden sm:block">
         <svg className={`w-full h-full ${row[row.length - 1].status === "selesai" ? "text-emerald-500" : "text-border"}`} style={{overflow: "visible"}}>
          <line x1={`${(displayRow.length - 1) * 25 + 12.5}%`} y1="0" x2={`${(displayRow.length - 1) * 25 + 12.5}%`} y2="50%" stroke="currentColor" strokeWidth="2" />
          <line x1={`${(displayRow.length - 1) * 25 + 12.5}%`} y1="50%" x2="12.5%" y2="50%" stroke="currentColor" strokeWidth="2" />
          <line x1="12.5%" y1="50%" x2="12.5%" y2="100%" stroke="currentColor" strokeWidth="2" />
          <svg x="12.5%" y="100%" width="12" height="12" style={{overflow: "visible"}}>
           <path d="M-4 -5 L0 0 L4 -5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
         </svg>
        </div>
       )}
      </div>
     );
    })}
   </div>
  </div>
 );
}
