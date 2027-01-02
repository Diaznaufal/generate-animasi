// Period and regional costumes for the art/Kit.tsx rig. One drawing serves both doors: Person (3D POV) and
// Figure (2D stage) take `costume`, so a character looks the same in stage-2d and pov-3d.
// Copy this file next to src/art/Kit.tsx. Every costume names its sources and how sure we are (channel fact gate).

export interface Costume {
  id: string;
  label: string;
  region: string;
  era: string;
  /** "terverifikasi": every part is in the sources. "rekonstruksi": parts are inferred; say so in Fakta & Sumber. */
  status: "terverifikasi" | "rekonstruksi";
  sources: string[];
  note?: string;
  shirt: string;
  trousers: string;
  /** Small band collar colour (null = none). */
  collar?: string | null;
  head?: { kind: "kampurui" | "peci" | "destar"; color: string; accent: string };
  /** Wrapped sarung over the trousers, from the hips down to `length`. */
  sarung?: { color: string; stripe: string; length: "lutut" | "betis" };
  /** Cloth belt at the waist. */
  sash?: string;
  keris?: boolean;
  /** Spear in the right hand when the figure holds nothing else. */
  tombak?: boolean;
  /** Round shield on the left arm. */
  shield?: { color: string; rim: string };
}

const BUTON_SOURCES = [
  "Makna simbolik pakaian adat tradisional suku Buton di Kota Baubau (ResearchGate, 347898440): kampurui = destar, bia ogena = sarung besar",
  "Bandara Betoambari (Kemenhub), Kampurui: kain tenun/polos/batik dililit menjadi penutup kepala adat",
  "Traveloka, Pakaian Adat Buton: kampurui (pria), bia (sarung tenun Buton)",
];

const NIAS_SELATAN_SOURCES = [
  "Museum Pusaka Nias (museum-nias.org): Baru Oholu sebagai pakaian tradisional pria Nias serta tiga warna utama busana adat Nias (merah, kuning/emas, hitam)",
  "Studi etnografi pakaian adat Nias (Repositori USU & dokumentasi budaya Nias Selatan): simbolisme warna merah (keberanian), kuning/emas (kemuliaan), hitam (tanah air/keteguhan)",
];

const MINANG_HARIAN_1900_SOURCES = [
  "Museum Adityawarman (Padang, Sumatera Barat): koleksi diorama dan wastra harian pria Minangkabau (baju longgar katun polos, celana longgar/sarawa, kain sarung harian, dan penutup kepala tradisional)",
  "Kajian sejarah busana Minangkabau abad ke-19 hingga awal abad ke-20 (Dr. Suryadi, Universiteit Leiden / Minang Saisuak): penggunaan baju katun polos model teluk belanga/longgar, sarawa, sarung, destar (deta), dan peci hitam",
];

const QIN_256SM_SOURCES = [
  "Emperor Qin Shi Huang's Mausoleum Site Museum (Xi'an) & National Museum of China (Beijing): koleksi arkeologi busana era Negara Qin dan Zaman Negara Berperang abad ke-3 SM (jubah panjang shenyi berkerah silang dan ikat pinggang kain untuk pejabat, tunik pendek ru dan celana ku untuk pekerja)",
  "Kajian manuskrip bambu Qin Universitas Peking (Zhiyi / Making Clothes): aturan potongan baju luar, tunik pendek, celana kerja, dan sabuk kain pada masa Negara Qin",
];

export const COSTUMES: Record<string, Costume> = {
  "buton-adat": {
    id: "buton-adat",
    label: "Pria Buton, pakaian adat",
    region: "Buton (Sulawesi Tenggara)",
    era: "Kesultanan Buton, abad 16-19",
    status: "terverifikasi",
    sources: BUTON_SOURCES,
    shirt: "#2B2F45",
    trousers: "#2B2F45",
    collar: "#C9A44C",
    head: { kind: "kampurui", color: "#7A2630", accent: "#E2B04A" },
    sarung: { color: "#2A2230", stripe: "#B8333C", length: "betis" },
    sash: "#C9A44C",
    keris: true,
  },
  "buton-prajurit": {
    id: "buton-prajurit",
    label: "Prajurit Buton",
    region: "Buton (Sulawesi Tenggara)",
    era: "Kesultanan Buton, abad 16-19",
    status: "rekonstruksi",
    sources: BUTON_SOURCES,
    note: "Kampurui, sarung tenun dan keris bersumber. Sumber khusus pakaian perang Buton belum ditemukan: tombak dan perisai bundar adalah rekonstruksi umum senjata Nusantara. Tulis 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#1F2230",
    trousers: "#1F2230",
    collar: null,
    head: { kind: "kampurui", color: "#9B2A2F", accent: "#E2B04A" },
    sarung: { color: "#3A1E22", stripe: "#E2B04A", length: "lutut" },
    sash: "#9B2A2F",
    keris: true,
    tombak: true,
    shield: { color: "#8A5A2E", rim: "#E2B04A" },
  },
  "nias-selatan-adat": {
    id: "nias-selatan-adat",
    label: "Pria Nias Selatan, pakaian adat sederhana (Baru Oholu)",
    region: "Nias Selatan (Sumatera Utara)",
    era: "Tradisi adat Nias Selatan (abad 18 hingga pelestarian kini)",
    status: "rekonstruksi",
    sources: NIAS_SELATAN_SOURCES,
    note: "Tiga warna utama (merah, kuning/emas, hitam) dan nama Baru Oholu bersumber dari Museum Pusaka Nias (museum-nias.org) dan kajian etnografi Nias. Detail yang disederhanakan/belum terverifikasi dari foto arsip primer: potongan rompi tanpa lengan (rig Kit.tsx memakai lengan penuh), tanpa motif segitiga ni'ohulayo detail agar tidak mengarang pola, celana gelap panjang sederhana sebagai pengganti bawahan tradisional, serta tanpa penutup kepala bangsawan (Takula/Saembu Ana'a) dan tanpa senjata perang (Tolögu/Baluse) karena figur adalah warga pengamat non-perang. Catat 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#A62B24",
    trousers: "#232122",
    collar: "#E0A82E",
    sash: "#E0A82E",
  },
  "minang-harian-1900": {
    id: "minang-harian-1900",
    label: "Pria Minangkabau harian, akhir abad 19 hingga awal abad 20",
    region: "Minangkabau / Pesisir Selatan (Sumatera Barat)",
    era: "Sekitar 1890-1916",
    status: "rekonstruksi",
    sources: MINANG_HARIAN_1900_SOURCES,
    note: "Baju katun longgar polos, celana longgar (sarawa), kain sarung harian, dan destar (deta) bersumber dari koleksi Museum Adityawarman dan kajian Dr. Suryadi (Universiteit Leiden). Potongan rig Kit.tsx dan warna kain polos disederhanakan karena tidak ada foto arsip primer kampung Puluik-Puluik tahun 1890; tanpa atribut kebesaran penghulu. Catat 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#2E3944",
    trousers: "#232830",
    collar: "#D6CDB8",
    head: { kind: "destar", color: "#2D2926", accent: "#B89A5A" },
    sarung: { color: "#4D3228", stripe: "#C49A52", length: "lutut" },
  },
  "minang-ulama-1900": {
    id: "minang-ulama-1900",
    label: "Tokoh masyarakat/ulama Minangkabau harian, akhir abad 19 hingga awal abad 20",
    region: "Minangkabau / Pesisir Selatan (Sumatera Barat)",
    era: "Sekitar 1890-1916",
    status: "rekonstruksi",
    sources: MINANG_HARIAN_1900_SOURCES,
    note: "Baju katun polos putih gading/terang, sarawa gelap, sarung harian, dan peci hitam bersumber dari koleksi Museum Adityawarman dan kajian sejarah busana Minangkabau era akhir abad ke-19 hingga awal abad ke-20 (Dr. Suryadi, Universiteit Leiden). Potongan rig Kit.tsx dan warna sarung disederhanakan karena tidak ada foto arsip primer Pakiah Sokan; tanpa wajah karikatur. Catat 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#ECE6D8",
    trousers: "#272A30",
    collar: "#D5CCB8",
    head: { kind: "peci", color: "#262524", accent: "#5C564E" },
    sarung: { color: "#354944", stripe: "#C5A86A", length: "betis" },
  },
  "qin-pejabat-256sm": {
    id: "qin-pejabat-256sm",
    label: "Pejabat/insinyur Negara Qin, abad ke-3 SM (jubah shenyi sederhana)",
    region: "Sichuan / Negara Qin (Tiongkok)",
    era: "Sekitar 256 SM (akhir Zaman Negara Berperang)",
    status: "rekonstruksi",
    sources: QIN_256SM_SOURCES,
    note: "Jubah panjang berkerah silang (shenyi) dan sabuk kain bersumber dari arkeologi Qin (Mausoleum Site Museum Xi'an, National Museum of China, dan manuskrip bambu Zhiyi). Siluet rig Kit.tsx (lapisan bawah panjang menyamai jubah dan kerah V) serta warna gelap polos disederhanakan tanpa potret primer Li Bing dan tanpa topi guan terpisah; tanpa wajah karikatur. Catat 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#2C353D",
    trousers: "#232930",
    collar: "#C49A52",
    sarung: { color: "#2C353D", stripe: "#9F7A3E", length: "betis" },
    sash: "#8C3B2B",
  },
  "qin-pekerja-256sm": {
    id: "qin-pekerja-256sm",
    label: "Pekerja tanggul Negara Qin, abad ke-3 SM (tunik ru dan celana ku)",
    region: "Sichuan / Negara Qin (Tiongkok)",
    era: "Sekitar 256 SM (akhir Zaman Negara Berperang)",
    status: "rekonstruksi",
    sources: QIN_256SM_SOURCES,
    note: "Tunik kerja pendek (ru), celana kerja (ku), dan sabuk kain bersumber dari arkeologi Qin dan manuskrip bambu Zhiyi. Potongan rig Kit.tsx dan warna serat rami alami polos disederhanakan tanpa motif tambahan. Catat 'rekonstruksi' di Fakta & Sumber.",
    shirt: "#A89476",
    trousers: "#473F37",
    collar: "#C7B89E",
    sash: "#5E4938",
  },
};

export const costumeOf = (c?: string | Costume): Costume | undefined => (typeof c === "string" ? COSTUMES[c] : c);
