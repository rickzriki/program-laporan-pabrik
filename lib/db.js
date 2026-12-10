import { put, get } from '@vercel/blob';

const KEY = 'laporan-pabrik/data.json';

// ---- Master data (terisi dari foto referensi 10 Des 2026; entri/transaksi mulai kosong) ----

export const DEFAULT_MATERIALS = [
  { id: 'mat-pp-pf1000', line: 'injeksi', name: 'PP-PF1000 (POLYTAM)', supplier: 'PT. TRIPERKASA', spec: '@25 KG', unit: 'ZAK' },
  { id: 'mat-j180t', line: 'injeksi', name: 'J-180T', supplier: 'PT. BUKIT MEGA MASABADI', spec: '@25 KG', unit: 'ZAK' },
  { id: 'mat-spun-pink', line: 'tas', name: 'SPUNBOND PINK FANTA', supplier: 'PT. TIANYUN NONWOVENFABRIC INDUSTRY', spec: '78 GSM 66 CM 1000 M', unit: 'ROLL' },
  { id: 'mat-tali-pink', line: 'tas', name: 'TALI PINK FANTA', supplier: 'PT. TIANYUN NONWOVENFABRIC INDUSTRY', spec: '65 GSM 5 CM 1000 M', unit: 'ROLL' },
  { id: 'mat-spun-merah', line: 'tas', name: 'SPUNBOND MERAH TERANG', supplier: 'PT. UNICORN', spec: '80 GSM 70 CM 1000 M', unit: 'ROLL' },
  { id: 'mat-tali-merah', line: 'tas', name: 'TALI MERAH TERANG', supplier: 'PT. UNICORN', spec: '60 GSM 5 CM 1000 M', unit: 'ROLL' },
];

// dailyItems: { id, category: 'pasta'|'pigmen'|'fg-injeksi'|'fg-tas', code, name, unit }
const PASTA = [
  ['PASTA PUTIH MD', 'EMBER'],
  ['PASTA WARNA MD', 'EMBER'],
  ['PASTA SUBUR', 'EMBER'],
];
const PIGMEN = [
  ['ORANGE', 'KG'],
  ['YELLOW 1R', 'KG'],
  ['FL VIOLET-LV', 'KG'],
  ['RED CON', 'KG'],
  ['PENGENTAL', 'KG'],
  ['PEMBERSIH SCREEN (HIJAU)', 'KG'],
  ['SUPER BLACK', 'KG'],
];
const FG_INJEKSI = [
  ['40001', 'BOWELL 10.OZ', 'DUS'],
  ['40002', 'MEDIUM SPOON', 'DUS'],
  ['40003', 'SUNDAE SPOON', 'DUS'],
  ['40004', 'SENDOK WARNA @18 PACK', 'DUS'],
  ['40005', 'GARPU WARNA', 'DUS'],
  ['40006', 'SENDOK BENING', 'DUS'],
  ['40007', 'GARPU BENING', 'DUS'],
  ['40008', 'MANGKOK 650', 'BALL'],
  ['40009', 'KFC CHAKI BIRTHDAY (OPTIMUS)', 'DUS'],
  ['40010', 'KFC HADIAH GAMES PAHA AYAM (GREEN) @300PCS', 'DUS'],
  ['40011', 'GARPU PUTIH', 'DUS'],
  ['40012', 'BOTOL BLOW ORANGE', 'DUS'],
  ['40013', 'WAROENG STEAK KIDS MEAL @400PCS', 'DUS'],
  ['40014', 'WAROENG STEAK KIDS MEAL @300PCS', 'DUS'],
  ['40015', 'WAROENG STEAK KIDS MEAL @200PCS', 'DUS'],
  ['40016', 'WAROENG STEAK KIDS MEAL @100PCS', 'DUS'],
  ['40017', 'LUNCH BOX GRIMACE', 'DUS'],
  ['40018', 'LUNCH BOX SCHOOL BUS', 'DUS'],
  ['40019', 'SENDOK HITAM @18 PACK', 'BALL'],
  ['40020', 'BOTOL HAMBLUGAR BIRU-KUNING', 'DUS'],
  ['40021', 'BUCKET CFC BULAT (NEW)', 'DUS'],
  ['40022', 'DUNAGE RACK (PALET SUSUN)', 'DUS'],
  ['40023', 'TONGKAT E-TOLL HAMBURGLAR (PUTIH)', 'DUS'],
  ['40024', 'TONGKAT E-TOLL HAMBLUGLAR (PUTIH) JAKARTA', 'DUS'],
  ['40025', 'TONGKAT E-TOLL BIRDIE (UNGU)', 'DUS'],
  ['40026', 'TONGKAT E-TOLL GRIMACE (KUNING)', 'DUS'],
  ['40027', 'LUNCH BOX RIANG DOUBLE WARNA', 'DUS'],
  ['40028', 'LUNCH BOX GEMBIRA LUNCH & GELAS', 'DUS'],
  ['40029', 'KFC HADIAH GAMES PAHA AYAM (GREEN) @100PCS', 'DUS'],
  // Kode asli tidak terbaca di foto — sengaja dikosongkan, jangan diisi 40029 (dobel).
  ['', 'LB RIANG FRIENCH FRESH', 'DUS'],
];
const FG_TAS = [
  ['50001', 'TAS BK MERAH', 'DUS'],
  ['50007', 'GELAS WIRO SABLENG', 'DUS'],
  ['50010', 'TAS FIVE MONKEYS @10 PACK', 'BALL'],
  ['50011', 'TAS POPEYES HLB', 'DUS'],
  ['50014', 'TAS LABBAIK CHIKEN @8PACK', 'BALL'],
  ['50019', 'REUSABLE BAG XS KUNING BATIK', 'DUS'],
  ['50022', 'TAS POPEYES ORANGE WHOLE CHIKEN', 'DUS'],
  ['50023', 'REUSABLE BAG KUNING TRIAL SIZE', 'DUS'],
  ['50029', 'TAS MCD PINK FANTA BATIK', 'DUS'],
  ['50030', 'TAS MCD MAROON BATIK', 'DUS'],
  ['50031', 'TAS REDDOG', 'BALL'],
];

export const DEFAULT_DAILY_ITEMS = [
  ...PASTA.map(([name, unit], i) => ({ id: `pasta-${i + 1}`, category: 'pasta', code: '', name, unit })),
  ...PIGMEN.map(([name, unit], i) => ({ id: `pigmen-${i + 1}`, category: 'pigmen', code: '', name, unit })),
  ...FG_INJEKSI.map(([code, name, unit], i) => ({ id: `fg-injeksi-${i + 1}`, category: 'fg-injeksi', code, name, unit })),
  ...FG_TAS.map(([code, name, unit], i) => ({ id: `fg-tas-${i + 1}`, category: 'fg-tas', code, name, unit })),
];

// Stok spunbond di Cikupa (snapshot 18 baris, total 233 roll).
// { name, supplier, spec, qty, note } — spec kosong bila tidak terbaca di foto.
export const DEFAULT_CIKUPA = [
  { name: 'CREAM', supplier: 'PT.SPUNTEX', spec: '80 GSM 87 CM X 500 M', qty: 22, note: '' },
  { name: 'GREY', supplier: 'PT.SPUNTEX', spec: '90 GSM 0,96 CM X 500 M', qty: 1, note: '' },
  { name: 'CREAM MUDA', supplier: 'PT.TIANYUN', spec: '85 GSM 96 CM X 1000 M', qty: 2, note: '' },
  { name: 'CREAM MUDA', supplier: 'PT.TIANYUN', spec: '85 GSM 96 CM X 1100 M', qty: 1, note: '' },
  { name: 'CREAM MUDA', supplier: 'PT.TIANYUN', spec: '85 GSM 96 CM X 900 M', qty: 1, note: '' },
  { name: 'COKLAT JANJI JIWA (WARNA TUA)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 1, note: '' },
  { name: 'COKLAT JANJI JIWA (WARNA MUDA)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 1, note: '' },
  { name: 'COKLAT JANJI JIWA (WARNA SEDANG)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 1, note: '' },
  { name: 'COKLAT JANJI JIWA (MUDA)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 1, note: '' },
  { name: 'COKLAT JANJI JIWA (SEDANG)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 2, note: '' },
  { name: 'COKLAT JANJI JIWA (TUA)', supplier: 'PT.TIANYUN', spec: '83 GSM 78 CM X 500 M', qty: 2, note: '' },
  { name: 'UNGU', supplier: 'CHINA', spec: '78 GSM 84 CM X 1000 M', qty: 36, note: 'MCD UNGU' },
  { name: 'UNGU', supplier: 'PT.TIANYUN', spec: '78 GSM 84 CM X 1000 M', qty: 6, note: 'MCD UNGU' },
  { name: 'KUNING YM', supplier: 'PT.TIANYUN', spec: '72 GSM 84 CM X 1000 M', qty: 3, note: '' },
  { name: 'PINK FANTA', supplier: 'PT.TIANYUN', spec: '78 GSM 66 CM X 1000 M', qty: 81, note: 'UNTUK SABLONAN PINK BATIK' },
  { name: 'MERAH MAROON', supplier: 'PT.TIANYUN', spec: '82GSM X 96 CM X 1000 M', qty: 40, note: 'UNTUK MCD MAROON' },
  { name: 'MERAH MAROON', supplier: 'PT.TIANYUN', spec: '80 GSM 96 CM X 1000 M', qty: 25, note: 'UNTUK SABLONAN MAROON' },
  { name: 'MERAH TERANG', supplier: 'PT. UNICORN', spec: '80 GSM 70 CM X 1000 M', qty: 7, note: 'UNTUK SABLONAN RED DOG' },
];

export function emptyDoc() {
  return {
    materials: JSON.parse(JSON.stringify(DEFAULT_MATERIALS)),
    dailyItems: JSON.parse(JSON.stringify(DEFAULT_DAILY_ITEMS)),
    cikupa: JSON.parse(JSON.stringify(DEFAULT_CIKUPA)),
    stockEntries: [],
    dailyStock: {},
    productionEntries: [],
    dailyNotes: {},
  };
}

export async function readDoc() {
  try {
    // Store private: baca lewat get() dengan access 'private' — SDK mengambil
    // blob dengan header Authorization (token), dan useCache: false memaksa
    // baca segar melewati CDN cache (dokumen ini sering ditimpa).
    const result = await get(KEY, { access: 'private', useCache: false });
    if (!result || !result.stream) return emptyDoc();
    const doc = JSON.parse(await new Response(result.stream).text());
    return {
      materials: Array.isArray(doc.materials) && doc.materials.length ? doc.materials : JSON.parse(JSON.stringify(DEFAULT_MATERIALS)),
      dailyItems: Array.isArray(doc.dailyItems) && doc.dailyItems.length ? doc.dailyItems : JSON.parse(JSON.stringify(DEFAULT_DAILY_ITEMS)),
      cikupa: Array.isArray(doc.cikupa) ? doc.cikupa : JSON.parse(JSON.stringify(DEFAULT_CIKUPA)),
      stockEntries: Array.isArray(doc.stockEntries) ? doc.stockEntries : [],
      dailyStock: doc.dailyStock && typeof doc.dailyStock === 'object' ? doc.dailyStock : {},
      productionEntries: Array.isArray(doc.productionEntries) ? doc.productionEntries : [],
      dailyNotes: doc.dailyNotes && typeof doc.dailyNotes === 'object' ? doc.dailyNotes : {},
    };
  } catch {
    return emptyDoc();
  }
}

export async function writeDoc(doc) {
  const clean = {
    materials: Array.isArray(doc.materials) && doc.materials.length ? doc.materials : JSON.parse(JSON.stringify(DEFAULT_MATERIALS)),
    dailyItems: Array.isArray(doc.dailyItems) && doc.dailyItems.length ? doc.dailyItems : JSON.parse(JSON.stringify(DEFAULT_DAILY_ITEMS)),
    cikupa: Array.isArray(doc.cikupa) ? doc.cikupa : JSON.parse(JSON.stringify(DEFAULT_CIKUPA)),
    stockEntries: Array.isArray(doc.stockEntries) ? doc.stockEntries : [],
    dailyStock: doc.dailyStock && typeof doc.dailyStock === 'object' ? doc.dailyStock : {},
    productionEntries: Array.isArray(doc.productionEntries) ? doc.productionEntries : [],
    dailyNotes: doc.dailyNotes && typeof doc.dailyNotes === 'object' ? doc.dailyNotes : {},
  };
  await put(KEY, JSON.stringify(clean), {
    access: 'private',
    contentType: 'application/json',
    allowOverwrite: true,
    addRandomSuffix: false,
  });
}
