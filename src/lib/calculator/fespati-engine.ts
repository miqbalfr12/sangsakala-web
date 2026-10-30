/**
 * SANGSAKALA ARCHERY MANAGEMENT SYSTEM
 * Engine Simulasi Waktu & Kalkulator Bantalan FESPATI
 * Didasarkan pada Technical Handbook (THB) FORPROV FESPATI Jabar 2026
 */

export interface CategorySpec {
  id: string;
  name: string;
  grp: string;
  zone: "P" | "D"; // P: Pelajar, D: Dewasa/Umum
  dist: number; // meter
  arrows: number; // panah per rambahan
  shoot: number; // detik waktu tembak
  qEnds: number; // jumlah rambahan kualifikasi
  face: string; // jenis target face
}

// 7 Kategori Resmi FESPATI Terkunci (THB)
export const OFFICIAL_CATEGORIES: CategorySpec[] = [
  {
    id: "u12pa",
    name: "Pelajar U-12 Putra",
    grp: "Pelajar U-12",
    zone: "P",
    dist: 10,
    arrows: 6,
    shoot: 120,
    qEnds: 5,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "u12pi",
    name: "Pelajar U-12 Putri",
    grp: "Pelajar U-12",
    zone: "P",
    dist: 10,
    arrows: 6,
    shoot: 120,
    qEnds: 5,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "u15pa",
    name: "Pelajar U-15 Putra",
    grp: "Pelajar U-15",
    zone: "P",
    dist: 15,
    arrows: 6,
    shoot: 120,
    qEnds: 5,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "u15pi",
    name: "Pelajar U-15 Putri",
    grp: "Pelajar U-15",
    zone: "P",
    dist: 15,
    arrows: 6,
    shoot: 120,
    qEnds: 5,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "hbpa",
    name: "Umum Horsebow Putra",
    grp: "Horsebow Umum",
    zone: "D",
    dist: 30,
    arrows: 9,
    shoot: 180,
    qEnds: 7,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "hbpi",
    name: "Umum Horsebow Putri",
    grp: "Horsebow Umum",
    zone: "D",
    dist: 30,
    arrows: 9,
    shoot: 180,
    qEnds: 7,
    face: "Fespati Ring 6 (45 cm)",
  },
  {
    id: "jmp",
    name: "Umum Jemparingan",
    grp: "Jemparingan",
    zone: "D",
    dist: 30,
    arrows: 9,
    shoot: 180,
    qEnds: 7,
    face: "Mega Mendung (100 cm)",
  },
];

// Parameter Tetap Regulasi THB
export const THB_LOCK = Object.freeze({
  perQ: 3, // 3 pemanah per bantalan saat kualifikasi (ABC)
  perE: 2, // 2 pemanah per bantalan saat eliminasi (AB)
  defaultElimSize: 16,
  aduanEnds: 2, // 2 seri per babak aduan
  finalEnds: 1, // 1 seri perebutan medali
  shootOffTime: 20, // 20 detik per tembakan shoot-off
});

export interface TimeParams {
  reg: string; // Pendaftaran & check alat (06:30)
  open: string; // Pembukaan (07:30)
  start: string; // Mulai tembak kualifikasi (08:00)
  ishoma: string; // ISHOMA paling awal (11:45)
  ishomaDur: number; // Durasi ISHOMA (menit) (60)
  ashar: string; // Waktu Ashar (15:05)
  asharDur: number; // Durasi jeda Ashar (menit) (15)
  tol: number; // Toleransi pergeseran jeda (10)
  upp: number; // Durasi UPP penyerahan medali (30)
  limit: string; // Batas akhir turnamen (17:00)
}

export interface FieldParams {
  butt: number; // Bantalan per lapangan/zona (default 44)
  perScorer: number; // Bantalan per 1 scorer/juri (default 2)
  speed: number; // Kecepatan jalan peserta m/dtk (default 1.0)
}

export interface CycleParams {
  line: number; // Masuk shooting line + aba-aba (detik) (20)
  gap: number; // Jeda antar rambahan (detik) (30)
  brief: number; // Briefing sebelum kualifikasi (menit) (10)
  recap: number; // Rekap & pengumuman hasil kualifikasi (menit) (15)
  trans: number; // Transisi per babak eliminasi (menit) (7)
  so: number; // Buffer shoot-off per babak (menit) (3)
  moveLine: number; // Pindah garis tembak (menit) (10)
  face: number; // Ganti target face (menit) (10)
}

export interface CategoryState {
  n: number; // jumlah peserta
  score: number; // durasi skoring per orang (detik)
  pull: number; // durasi cabut panah per orang (detik)
}

export interface LogisticsParams {
  targetFaceBufferPct: number; // cadangan target face % (default 20%)
  priceRing6: number; // harga target face 45cm ring 6 (IDR)
  priceMegaMendung: number; // harga target face 100cm (IDR)
  honorScorerPerDay: number; // honor juri/scorer per hari (IDR)
  mealPerPerson: number; // biaya konsumsi panitia/scorer (IDR)
  extraCommittee: number; // panitia non-scorer (IDR)
}

export interface CalculatorState {
  scen: "B" | "C"; // Skenario B (1 Lapangan sekuensial) atau C (2 Zona Paralel)
  elimStart: 16 | 32 | 64; // Babak awal eliminasi
  time: TimeParams;
  field: FieldParams;
  cycle: CycleParams;
  cats: Record<string, CategoryState>;
  logistics: LogisticsParams;
}

export interface LaneEvent {
  label: string;
  type: "prep" | "qual" | "recap" | "elim" | "final" | "break" | "move" | "upp";
  s: number; // mulai (menit sejak 00:00)
  e: number; // selesai (menit sejak 00:00)
  dur: number; // durasi (menit)
  lane: string;
  zone: string;
  butt: number; // bantalan terpakai
  fmt?: string; // format rambahan/panah
}

export interface CategorySummary {
  id: string;
  name: string;
  qualCycleMin: number;
  elimCycleMin: number;
  qualButt: number;
  qualDurMin: number;
  elimDurMin: number;
  totalDurMin: number;
}

export interface CalculationResult {
  events: LaneEvent[];
  lanes: { name: string }[];
  shootEnd: number; // menit
  end: number; // menit
  limit: number; // menit
  over: number; // durasi melewati batas (>0 lewati limit, <=0 muat)
  peakButt: number;
  preparedButt: number;
  minScorers: number;
  zones: number;
  notes: { warn: boolean; t: string }[];
  catSummaries: CategorySummary[];
  logisticsSummary: {
    ring6Needed: number;
    megaMendungNeeded: number;
    ring6Cost: number;
    megaMendungCost: number;
    totalTargetFaceCost: number;
    totalScorers: number;
    totalScorerHonor: number;
    totalMeals: number;
    totalMealCost: number;
    grandTotalEstimatedBudget: number;
  };
}

// Default States
export function getDefaultCalculatorState(): CalculatorState {
  return {
    scen: "C",
    elimStart: 16,
    time: {
      reg: "06:30",
      open: "07:30",
      start: "08:00",
      ishoma: "11:45",
      ishomaDur: 60,
      ashar: "15:05",
      asharDur: 15,
      tol: 10,
      upp: 30,
      limit: "17:00",
    },
    field: {
      butt: 44,
      perScorer: 2,
      speed: 1.0,
    },
    cycle: {
      line: 20,
      gap: 30,
      brief: 10,
      recap: 15,
      trans: 7,
      so: 3,
      moveLine: 10,
      face: 10,
    },
    cats: {
      u12pa: { n: 64, score: 20, pull: 10 },
      u12pi: { n: 64, score: 20, pull: 10 },
      u15pa: { n: 64, score: 20, pull: 10 },
      u15pi: { n: 64, score: 20, pull: 10 },
      hbpa: { n: 64, score: 30, pull: 15 },
      hbpi: { n: 64, score: 30, pull: 15 },
      jmp: { n: 64, score: 30, pull: 20 },
    },
    logistics: {
      targetFaceBufferPct: 20,
      priceRing6: 15000,
      priceMegaMendung: 35000,
      honorScorerPerDay: 200000,
      mealPerPerson: 35000,
      extraCommittee: 15,
    },
  };
}

// Helpers
export const toMinutes = (timeStr: string): number => {
  const [h, m] = String(timeStr || "0:0").split(":").map(Number);
  return (h || 0) * 60 + (m || 0);
};

export const toHHMM = (minutes: number): string => {
  const r = Math.round(minutes);
  const h = Math.floor(r / 60);
  const mm = r % 60;
  return `${String(h).padStart(2, "0")}:${String(mm).padStart(2, "0")}`;
};

export const formatDuration = (minutes: number): string => {
  const r = Math.round(minutes);
  const h = Math.floor(r / 60);
  const m = r % 60;
  if (h > 0) {
    return `${h} jam ${m > 0 ? `${m} mnt` : ""}`;
  }
  return `${m} mnt`;
};

// Hitung durasi 1 siklus rambahan (menit)
export function calculateCycleTime(
  cat: CategorySpec,
  perArcher: number,
  field: FieldParams,
  cycle: CycleParams,
  catState: CategoryState
): number {
  const speed = Math.max(field.speed, 0.1);
  const walkTime = (2 * cat.dist) / speed;
  const scorePullTime = perArcher * (catState.score + catState.pull);
  const totalSeconds =
    cycle.line + cat.shoot + walkTime + scorePullTime + cycle.gap;
  return totalSeconds / 60;
}

export function calculateQualBantalan(n: number): number {
  return Math.ceil(Math.max(n, 1) / THB_LOCK.perQ);
}

export function getEliminationRounds(
  n: number,
  elimStart: 16 | 32 | 64
): number[] {
  let size = Math.min(
    elimStart,
    Math.pow(2, Math.floor(Math.log2(Math.max(n, 2))))
  );
  const sizes: number[] = [];
  while (size > 2) {
    sizes.push(size);
    size /= 2;
  }
  return sizes;
}

export const isRankingRound = (size: number): boolean => size > 16;

export const getRoundLabel = (size: number): string => {
  if (size === 4) return "Semifinal";
  return `Eliminasi ${size} Besar${isRankingRound(size) ? " (ranking)" : ""}`;
};

interface BreakItem {
  key: string;
  label: string;
  start: number;
  dur: number;
  tol: number;
  pinned?: boolean;
}

class SimulationLane {
  name: string;
  zone: string;
  t: number;
  ev: LaneEvent[];
  breaks: BreakItem[];
  done: Set<string>;

  constructor(
    name: string,
    zone: string,
    t: number,
    breaks: BreakItem[],
    done?: string[]
  ) {
    this.name = name;
    this.zone = zone;
    this.t = t;
    this.ev = [];
    this.breaks = breaks;
    this.done = new Set(done || []);
  }

  brk(b: BreakItem, s: number) {
    this.ev.push({
      label: b.label,
      type: "break",
      s,
      e: s + b.dur,
      dur: b.dur,
      lane: this.name,
      zone: this.zone,
      butt: 0,
    });
    this.t = s + b.dur;
    this.done.add(b.key);
  }

  place(e: Omit<LaneEvent, "lane" | "zone" | "s" | "e" | "dur">, dur: number) {
    this.ev.push({
      ...e,
      s: this.t,
      e: this.t + dur,
      dur,
      lane: this.name,
      zone: this.zone,
    });
    this.t += dur;
  }

  add(e: {
    label: string;
    type: LaneEvent["type"];
    pre?: number;
    unit?: number;
    count?: number;
    dur?: number;
    butt: number;
    raw?: number;
    fmt?: string;
    from?: number;
    cont?: boolean;
    recalc?: (t: number) => { dur: number; butt: number; fmt?: string };
  }) {
    let cur = { ...e };
    let dur = cur.unit
      ? (cur.pre || 0) + cur.unit * (cur.count || 1)
      : cur.dur || 0;

    for (const b of this.breaks) {
      if (this.done.has(b.key)) continue;
      const t = this.t;
      if (t >= b.start) {
        this.brk(b, t);
        continue;
      }
      if (t + dur <= b.start + b.tol) continue;

      if (cur.unit && cur.count) {
        const u = cur.unit;
        const c = cur.count;
        const k = Math.floor(
          (b.start + b.tol - t - (cur.pre || 0)) / u
        );
        if (k >= 1 && k < c) {
          const from = cur.from || 1;
          this.place(
            {
              label: `${cur.label} · seri ${from}–${from + k - 1}`,
              type: cur.type,
              butt: cur.butt,
              fmt: cur.fmt,
            },
            (cur.pre || 0) + u * k
          );
          this.brk(b, b.pinned ? Math.max(this.t, b.start) : this.t);
          cur = {
            ...cur,
            pre: 0,
            count: c - k,
            from: from + k,
            cont: true,
          };
          dur = u * (c - k);
          continue;
        }
      }
      this.brk(
        b,
        b.pinned
          ? Math.max(t, b.start)
          : b.start - t <= b.tol
          ? t
          : b.start
      );
    }

    if (cur.cont) {
      const from = cur.from;
      cur.label = `${cur.label} · seri ${from}–${
        (from || 1) + (cur.count || 1) - 1
      } (lanjutan)`;
    }

    if (cur.recalc) {
      const r = cur.recalc(this.t);
      cur = { ...cur, ...r };
      dur = r.dur;
      delete cur.recalc;
    }

    this.place(
      {
        label: cur.label,
        type: cur.type,
        butt: cur.butt,
        fmt: cur.fmt,
      },
      dur
    );
  }
}

function runGroupSimulation(
  lane: SimulationLane,
  cats: CategorySpec[],
  availIn: number | ((t: number) => number),
  notes: { warn: boolean; t: string }[],
  state: CalculatorState,
  sync?: { cyc: number; maxButt: number } | null
) {
  const { field, cycle: cycParams, cats: catStates, time } = state;
  const availAt = () =>
    Math.max(1, typeof availIn === "function" ? availIn(lane.t) : availIn);
  let avail = availAt();

  const qb = cats.map((c) => calculateQualBantalan(catStates[c.id].n));
  const totalBantalanNeeded = qb.reduce((a, b) => a + b, 0);
  const parallel = cats.length > 1 && totalBantalanNeeded <= avail;

  if (cats.length > 1 && !parallel) {
    notes.push({
      warn: true,
      t: `${cats[0].grp}: bantalan (${avail}) tidak cukup untuk putra & putri bersamaan (${totalBantalanNeeded}), sehingga dijalankan bergantian.`,
    });
  }

  const units = parallel ? [cats] : cats.map((c) => [c]);
  let qualEnd: number | null = null;

  for (const u of units) {
    const c0 = u[0];
    avail = availAt();
    const names = u.length > 1 ? `${c0.grp} Putra & Putri` : c0.name;
    const sumQb = u.reduce((a, c) => a + calculateQualBantalan(catStates[c.id].n), 0);
    const waves = Math.max(1, Math.ceil(sumQb / Math.max(avail, 1)));

    if (waves > 1) {
      notes.push({
        warn: true,
        t: `${names}: kualifikasi membutuhkan ${sumQb} bantalan, namun tersedia ${avail}. Dihitung dalam ${waves} gelombang per rambahan.`,
      });
    }

    const qc = Math.max(
      ...u.map((c) =>
        calculateCycleTime(c, THB_LOCK.perQ, field, cycParams, catStates[c.id])
      )
    );

    lane.add({
      label: `Kualifikasi ${names}`,
      type: "qual",
      pre: cycParams.brief,
      unit: qc * waves,
      count: c0.qEnds,
      butt: Math.min(sumQb, avail),
      fmt: `${c0.qEnds} seri × ${c0.arrows} panah · ${c0.shoot} dtk · ABC${
        waves > 1 ? ` · ${waves} gelombang` : ""
      }`,
    });

    if (qualEnd === null) qualEnd = lane.t;

    const minN = Math.min(...u.map((c) => catStates[c.id].n));
    const sizes = getEliminationRounds(minN, state.elimStart);
    if (sizes[0] < state.elimStart) {
      notes.push({
        warn: true,
        t: `${names}: peserta ${minN} orang, kurang dari ${state.elimStart}. Eliminasi dimulai dari ${sizes[0]} besar.`,
      });
    }

    lane.add({
      label: `Rekap skor & pengumuman ${sizes[0]} besar ${names}`,
      type: "recap",
      dur: cycParams.recap,
      butt: 0,
      fmt: "Termasuk shoot-off peringkat (1 panah, 20 dtk) bila terjadi skor seri",
    });

    const ec0 = Math.max(
      ...u.map((c) =>
        calculateCycleTime(c, THB_LOCK.perE, field, cycParams, catStates[c.id])
      )
    );

    const ecFor = (raw: number) =>
      sync && raw <= sync.maxButt ? Math.max(ec0, sync.cyc) : ec0;

    for (const s of sizes) {
      const raw = (u.length * s) / THB_LOCK.perE;
      const ec = ecFor(raw);
      const base = isRankingRound(s)
        ? `Akumulasi ${THB_LOCK.aduanEnds} seri × ${c0.arrows} panah · AB · ${
            s / 2
          } terbaik lolos`
        : `Aduan ${THB_LOCK.aduanEnds} seri × ${c0.arrows} panah · AB`;
      const label = `${getRoundLabel(s)} ${names}`;

      const calc = (t: number) => {
        const av = Math.max(
          1,
          typeof availIn === "function" ? availIn(t) : availIn
        );
        const w = Math.max(1, Math.ceil(raw / av));
        return {
          dur:
            THB_LOCK.aduanEnds * ec * w +
            cycParams.trans +
            cycParams.so,
          butt: Math.min(raw, av),
          w,
          av,
          fmt: base + (w > 1 ? ` · ${w} gelombang` : ""),
        };
      };

      const est = calc(lane.t);
      lane.add({
        label,
        type: "elim",
        dur: est.dur,
        butt: est.butt,
        raw,
        fmt: est.fmt,
        recalc: (t: number) => {
          const r = calc(t);
          if (r.w > 1) {
            notes.push({
              warn: true,
              t: `${label}: membutuhkan ${raw} bantalan, namun tersedia ${r.av}. Dihitung ${r.w} gelombang per seri.`,
            });
          }
          return { dur: r.dur, butt: r.butt, fmt: r.fmt };
        },
      });
    }

    const rawFinal = (u.length * 2 * 2) / THB_LOCK.perE;
    lane.add({
      label: `Final & Perebutan Perunggu ${names}`,
      type: "final",
      dur:
        THB_LOCK.finalEnds * ecFor(rawFinal) +
        cycParams.trans +
        cycParams.so,
      butt: rawFinal,
      raw: rawFinal,
      fmt: `${THB_LOCK.finalEnds} seri × ${c0.arrows} panah · AB`,
    });
  }

  return { qualEnd, parallel };
}

export function computeArcherySimulation(
  state: CalculatorState
): CalculationResult {
  const { time, field, cycle: cyc, cats: catStates, scen, logistics } = state;
  const avail = Math.max(1, Math.round(field.butt));
  const notes: { warn: boolean; t: string }[] = [];

  const breaks: BreakItem[] = [
    {
      key: "ishoma",
      label: "ISHOMA (Dzuhur)",
      start: toMinutes(time.ishoma),
      dur: time.ishomaDur,
      tol: time.tol,
    },
    {
      key: "ashar",
      label: "Jeda Ashar",
      start: toMinutes(time.ashar),
      dur: time.asharDur,
      tol: time.tol,
    },
  ].sort((a, b) => a.start - b.start);

  const byId = (id: string) => OFFICIAL_CATEGORIES.find((c) => c.id === id)!;
  const U12 = [byId("u12pa"), byId("u12pi")];
  const U15 = [byId("u15pa"), byId("u15pi")];
  const HB = [byId("hbpa"), byId("hbpi")];
  const J = [byId("jmp")];

  const t0 = toMinutes(time.start);
  const lanes: SimulationLane[] = [];

  const preEvents: LaneEvent[] = [
    {
      label: "Pendaftaran & Pemeriksaan Alat",
      type: "prep",
      s: toMinutes(time.reg),
      e: toMinutes(time.open),
      dur: toMinutes(time.open) - toMinutes(time.reg),
      lane: "Semua",
      zone: "-",
      butt: 0,
      fmt: "Checking busur, panah, quiver, dan kelengkapan",
    },
    {
      label: "Pembukaan & Sambutan",
      type: "prep",
      s: toMinutes(time.open),
      e: t0,
      dur: t0 - toMinutes(time.open),
      lane: "Semua",
      zone: "-",
      butt: 0,
      fmt: "Doa bersama, briefing teknis panitia & wasit",
    },
  ];

  // Pipeline interlocking jemparingan di garis 30 m
  const hbParallel =
    HB.reduce((a, c) => a + calculateQualBantalan(catStates[c.id].n), 0) <=
    avail;
  const thr = avail - calculateQualBantalan(catStates[J[0].id].n);
  const pipe = hbParallel && thr >= 4;
  const jQualCyc = calculateCycleTime(
    J[0],
    THB_LOCK.perQ,
    field,
    cyc,
    catStates[J[0].id]
  );

  let lp: SimulationLane;
  let lh: SimulationLane;

  if (scen === "C") {
    // Skenario C: 2 Zona Terpisah Paralel
    lp = new SimulationLane("Zona Pelajar (10–15m)", "P", t0, breaks);
    lanes.push(lp);
    runGroupSimulation(lp, U12, avail, notes, state);
    lp.add({
      label: "Pindah garis tembak 10 m → 15 m",
      type: "move",
      dur: cyc.moveLine,
      butt: 0,
      fmt: "Penggeseran shooting line & penataan bantalan",
    });
    runGroupSimulation(lp, U15, avail, notes, state);

    lh = new SimulationLane("Zona Dewasa (30m) · Horsebow", "D", t0, breaks);
    lanes.push(lh);
  } else {
    // Skenario B: 1 Lapangan Sekuensial
    lh = new SimulationLane("Lapangan Utama", "D", t0, breaks);
    lanes.push(lh);
    runGroupSimulation(lh, U12, avail, notes, state);
    lh.add({
      label: "Pindah garis tembak 10 m → 15 m",
      type: "move",
      dur: cyc.moveLine,
      butt: 0,
      fmt: "Penggeseran shooting line",
    });
    runGroupSimulation(lh, U15, avail, notes, state);
    lh.add({
      label: "Pindah garis tembak 15 m → 30 m",
      type: "move",
      dur: cyc.moveLine,
      butt: 0,
      fmt: "Penggeseran shooting line ke jarak 30 meter",
    });
  }

  const hbStartIdx = lh.ev.length;
  const hb = runGroupSimulation(
    lh,
    HB,
    avail,
    notes,
    state,
    pipe ? { cyc: jQualCyc, maxButt: thr } : null
  );

  const hbElims = lh.ev
    .slice(hbStartIdx)
    .filter((e) => e.type === "elim" || e.type === "final");
  const hook = pipe ? hbElims.find((e) => (e.butt || 0) <= thr) : null;

  if (hook) {
    const jStart =
      hook === hbElims[0]
        ? hb.qualEnd || lh.t
        : Math.max(hb.qualEnd || 0, hook.s - cyc.face);
    const jAvail = avail - hook.butt;

    const jBreaks: BreakItem[] = [];
    const jDone: string[] = [];
    for (const b of breaks) {
      const hbB = lh.ev.find(
        (e) => e.type === "break" && e.label === b.label
      );
      if (hbB && hbB.e <= jStart) jDone.push(b.key);
      else if (hbB) jBreaks.push({ ...b, start: hbB.s, tol: 0, pinned: true });
      else jBreaks.push(b);
    }

    const lj = new SimulationLane(
      scen === "C"
        ? "Zona Dewasa (30m) · Jemparingan"
        : "Lapangan Utama · Jemparingan",
      "D",
      jStart,
      jBreaks,
      jDone
    );
    lanes.push(lj);
    lj.add({
      label: "Ganti target face → Mega Mendung (100 cm)",
      type: "move",
      dur: cyc.face,
      butt: 0,
      fmt: "Pemasangan target face khusus jemparingan",
    });

    const hbEnd = lh.t;
    runGroupSimulation(
      lj,
      J,
      (t) => (t >= hbEnd ? avail : jAvail),
      notes,
      state
    );

    const hookName =
      hook.type === "final"
        ? "Final"
        : hook.label
            .replace(/ Horsebow.*$/, "")
            .replace(/ \(ranking\)/, "");
    notes.push({
      warn: false,
      t: `Interlocking aktif: Kualifikasi Jemparingan dimulai saat Horsebow masuk ${hookName} (sisa ${jAvail} bantalan mencukupi untuk ${calculateQualBantalan(
        catStates[J[0].id].n
      )} bantalan jemparingan). Siklus diselaraskan di satu garis tembak.`,
    });
  } else {
    lh.add({
      label: "Ganti target face → Mega Mendung (100 cm)",
      type: "move",
      dur: cyc.face,
      butt: 0,
      fmt: "Pemasangan target face khusus jemparingan",
    });
    runGroupSimulation(lh, J, avail, notes, state);
    notes.push({
      warn: true,
      t: "Bantalan tidak cukup untuk menjalankan kualifikasi Jemparingan bersamaan dengan eliminasi Horsebow; Jemparingan menunggu Horsebow selesai tuntas.",
    });
  }

  const shootEnd = Math.max(...lanes.map((l) => l.t));
  const doneAll = new Set(lanes.flatMap((l) => [...l.done]));
  const lu = new SimulationLane("Semua", "-", shootEnd, breaks, Array.from(doneAll));
  lu.add({
    label: "UPP (Upacara Penghormatan Pemenang) 7 Kategori",
    type: "upp",
    dur: time.upp,
    butt: 0,
    fmt: "Pengalungan medali & piagam bagi juara 1, 2, 3 untuk 7 kategori resmi",
  });

  const allEvents = [...preEvents, ...lanes.flatMap((l) => l.ev), ...lu.ev];

  // Hitung puncak bantalan terpakai
  const startPoints = Array.from(
    new Set(allEvents.filter((e) => e.butt > 0).map((e) => e.s))
  );
  let peakButt = 0;
  for (const t of startPoints) {
    const sumActive = allEvents
      .filter((e) => e.butt > 0 && e.s <= t + 1e-6 && e.e > t + 1e-6)
      .reduce((a, e) => a + e.butt, 0);
    peakButt = Math.max(peakButt, sumActive);
  }

  const zones = scen === "C" ? 2 : 1;
  const preparedButt = avail * zones;
  const end = lu.t;
  const limitMinutes = toMinutes(time.limit);
  const over = end - limitMinutes;

  const minScorers = Math.ceil(peakButt / Math.max(field.perScorer, 1));

  const tookAshar = allEvents.some(
    (e) => e.type === "break" && e.label === "Jeda Ashar"
  );
  if (!tookAshar && end > toMinutes(time.ashar)) {
    notes.push({
      warn: false,
      t: "Waktu UPP melintasi waktu Ashar. Disarankan memberi jeda shalat sebelum pengumuman pemenang.",
    });
  }

  // Ringkasan per kategori
  const catSummaries: CategorySummary[] = OFFICIAL_CATEGORIES.map((c) => {
    const qc = calculateCycleTime(
      c,
      THB_LOCK.perQ,
      field,
      cyc,
      catStates[c.id]
    );
    const ec = calculateCycleTime(
      c,
      THB_LOCK.perE,
      field,
      cyc,
      catStates[c.id]
    );
    const qualDur = cyc.brief + c.qEnds * qc;
    const sizes = getEliminationRounds(catStates[c.id].n, state.elimStart);
    const elimDur =
      cyc.recap +
      sizes.reduce(
        (a, s) =>
          a +
          THB_LOCK.aduanEnds *
            ec *
            Math.max(1, Math.ceil(s / THB_LOCK.perE / avail)) +
          cyc.trans +
          cyc.so,
        0
      ) +
      THB_LOCK.finalEnds * ec +
      cyc.trans +
      cyc.so;

    return {
      id: c.id,
      name: c.name,
      qualCycleMin: qc,
      elimCycleMin: ec,
      qualButt: calculateQualBantalan(catStates[c.id].n),
      qualDurMin: qualDur,
      elimDurMin: elimDur,
      totalDurMin: qualDur + elimDur,
    };
  });

  // Logistik & Anggaran (Phase 2)
  const bufferMultiplier = 1 + (logistics.targetFaceBufferPct || 20) / 100;
  // Bantalan kategori ring 6: U12 (22 bant), U15 (22 bant), Horsebow (22 bant)
  // Target face diganti jika rusak atau antar sesi.
  // Estimasi THB FESPATI: 1 target face per 2 rambahan atau 1 target face per bantalan kualifikasi + eliminasi
  const ring6ButtMax = Math.max(
    calculateQualBantalan(catStates.u12pa.n) +
      calculateQualBantalan(catStates.u12pi.n),
    calculateQualBantalan(catStates.u15pa.n) +
      calculateQualBantalan(catStates.u15pi.n),
    calculateQualBantalan(catStates.hbpa.n) +
      calculateQualBantalan(catStates.hbpi.n)
  );
  // Total target face ring 6: 4 kategori pelajar + 2 kategori horsebow
  // Diestimasikan setiap kategori butuh 1 face baru per bantalan aktif di kualifikasi + 1 set cadangan
  const baseRing6Count = ring6ButtMax * 3; // 3 set penggantian (Pagi U12/U15, Siang HB)
  const ring6Needed = Math.ceil(baseRing6Count * bufferMultiplier);

  const jmpButt = calculateQualBantalan(catStates.jmp.n);
  const megaMendungNeeded = Math.ceil(jmpButt * 2 * bufferMultiplier);

  const ring6Cost = ring6Needed * logistics.priceRing6;
  const megaMendungCost = megaMendungNeeded * logistics.priceMegaMendung;
  const totalTargetFaceCost = ring6Cost + megaMendungCost;

  const totalScorers = minScorers;
  const totalScorerHonor = totalScorers * logistics.honorScorerPerDay;

  const totalMeals =
    (totalScorers + (logistics.extraCommittee || 15)) * 2; // Makan siang + snack sore
  const totalMealCost = totalMeals * logistics.mealPerPerson;

  const grandTotalEstimatedBudget =
    totalTargetFaceCost + totalScorerHonor + totalMealCost;

  return {
    events: allEvents,
    lanes: [{ name: "Semua" }, ...lanes],
    shootEnd,
    end,
    limit: limitMinutes,
    over,
    peakButt,
    preparedButt,
    minScorers,
    zones,
    notes,
    catSummaries,
    logisticsSummary: {
      ring6Needed,
      megaMendungNeeded,
      ring6Cost,
      megaMendungCost,
      totalTargetFaceCost,
      totalScorers,
      totalScorerHonor,
      totalMeals,
      totalMealCost,
      grandTotalEstimatedBudget,
    },
  };
}
