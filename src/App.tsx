/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Car, 
  Calendar, 
  CheckCircle2, 
  FileText, 
  Calculator, 
  TrendingDown, 
  Wallet,
  Info,
  RefreshCcw,
  Tag
} from 'lucide-react';

const MOBIL_BRANDS = [
  "Toyota", "Daihatsu", "Honda", "Suzuki", "Mitsubishi", 
  "Nissan", "Hyundai", "Kia", "Mazda", "Wuling", 
  "BMW", "Mercedes-Benz", "Lainnya"
];

interface CalculationResults {
  marketValue: number;
  appraisalValue: number;
  maxLoan: number;
  brand: string;
  type: string;
}

export default function App() {
  const currentYear = 2026;
  const years = Array.from({ length: 17 }, (_, i) => currentYear - i);

  const [selectedBrand, setSelectedBrand] = useState<string>('Toyota');
  const [vehicleType, setVehicleType] = useState<string>('');
  const [tahunPembuatan, setTahunPembuatan] = useState<number>(currentYear);
  const [hargaBaru, setHargaBaru] = useState<string>('');
  const [kondisi, setKondisi] = useState<number>(1.0);
  const [surat, setSurat] = useState<number>(1.0);
  const [ltv, setLtv] = useState<number>(80);
  const [results, setResults] = useState<CalculationResults | null>(null);

  const calculate = () => {
    const freshHargaBaru = parseFloat(hargaBaru);
    if (isNaN(freshHargaBaru) || freshHargaBaru <= 0) return;

    const umur = currentYear - tahunPembuatan + 1;
    let faktorUmur = 1.0;
    if (umur === 1) faktorUmur = 0.85;
    else if (umur === 2) faktorUmur = 0.75;
    else if (umur === 3) faktorUmur = 0.65;
    else if (umur === 4) faktorUmur = 0.55;
    else if (umur >= 5) faktorUmur = 0.45;

    const nilaiPasarUmur = freshHargaBaru * faktorUmur;
    const nilaiTaksasiAkhir = nilaiPasarUmur * kondisi * surat;
    const maksimalPinjaman = nilaiTaksasiAkhir * (ltv / 100);

    setResults({
      marketValue: nilaiPasarUmur,
      appraisalValue: nilaiTaksasiAkhir,
      maxLoan: maksimalPinjaman,
      brand: selectedBrand,
      type: vehicleType
    });
  };

  const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(value);
  };

  const resetForm = () => {
    setSelectedBrand('Toyota');
    setVehicleType('');
    setTahunPembuatan(currentYear);
    setHargaBaru('');
    setKondisi(1.0);
    setSurat(1.0);
    setLtv(80);
    setResults(null);
  };

  return (
    <div className="min-h-screen relative overflow-hidden flex flex-col items-center py-10 px-4">
      {/* Background Ornaments */}
      <div className="absolute top-[-10%] right-[-10%] w-[400px] h-[400px] bg-blue-100 rounded-full accent-blur opacity-50" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] bg-indigo-100 rounded-full accent-blur opacity-50" />

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <header className="text-center mb-8">
          <div className="inline-flex items-center justify-center p-3 bg-blue-600 text-white rounded-2xl mb-4 shadow-lg shadow-blue-200">
            <Car size={32} />
          </div>
          <h1 className="text-4xl font-display font-bold text-slate-900 tracking-tight mb-2">
            Kalkulator <span className="text-blue-600">Taksasi</span> Kendaraan
          </h1>
          <p className="text-slate-500 max-w-md mx-auto">
            Estimasi nilai jual dan plafon pinjaman kendaraan Anda secara instan dan akurat.
          </p>
        </header>

        <div className="card-gradient border border-slate-200 rounded-3xl shadow-xl shadow-slate-200/50 p-6 md:p-8 backdrop-blur-sm">
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Merek Mobil */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Tag size={16} className="text-blue-500" />
                  Merek Mobil
                </label>
                <select
                  value={selectedBrand}
                  onChange={(e) => setSelectedBrand(e.target.value)}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
                >
                  {MOBIL_BRANDS.map(brand => (
                    <option key={brand} value={brand}>{brand}</option>
                  ))}
                </select>
              </div>

              {/* Model/Tipe Kendaraan */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Car size={16} className="text-blue-500" />
                  Tipe/Model
                </label>
                <input
                  type="text"
                  value={vehicleType}
                  onChange={(e) => setVehicleType(e.target.value)}
                  placeholder="Contoh: Avanza, Fortuner, Ertiga"
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                />
              </div>

              {/* Input Harga Baru */}
              <div className="space-y-2">
                <label htmlFor="hargaBaru" className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Wallet size={16} className="text-blue-500" />
                  Harga Baru (Rp)
                </label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-slate-400 font-medium text-xs">
                    Rp
                  </div>
                  <input
                    id="hargaBaru"
                    type="number"
                    value={hargaBaru}
                    onChange={(e) => setHargaBaru(e.target.value)}
                    placeholder="Contoh: 250000000"
                    className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Tahun Pembuatan */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <Calendar size={16} className="text-blue-500" />
                  Tahun Pembuatan
                </label>
                <select
                  value={tahunPembuatan}
                  onChange={(e) => setTahunPembuatan(parseInt(e.target.value))}
                  className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all cursor-pointer"
                >
                  {years.map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              {/* LTV */}
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                  <TrendingDown size={16} className="text-blue-500" />
                  Batas Pembiayaan (LTV %)
                </label>
                <div className="relative">
                  <input
                    type="number"
                    value={ltv}
                    onChange={(e) => setLtv(Math.min(100, Math.max(0, parseInt(e.target.value) || 0)))}
                    className="w-full px-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none transition-all"
                  />
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-slate-400 font-medium">
                    %
                  </div>
                </div>
              </div>
            </div>

            {/* Kondisi Fisik */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <CheckCircle2 size={16} className="text-blue-500" />
                Kondisi Fisik & Mesin
              </label>
              <div className="grid grid-cols-1 gap-2">
                {[
                  { label: "Sangat Baik / Mulus (100% Nilai)", value: 1.0 },
                  { label: "Baik / Pemakaian Wajar (Kurangi 10%)", value: 0.9 },
                  { label: "Cukup / Perlu Perbaikan (Kurangi 20%)", value: 0.8 },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setKondisi(item.value)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all text-sm ${
                      kondisi === item.value 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' 
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span>{item.label}</span>
                    {kondisi === item.value && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>
            </div>

            {/* Kelengkapan Surat */}
            <div className="space-y-3">
              <label className="text-sm font-semibold text-slate-700 flex items-center gap-2">
                <FileText size={16} className="text-blue-500" />
                Kelengkapan Surat (BPKB & STNK)
              </label>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {[
                  { label: "Lengkap & Pajak Hidup", value: 1.0 },
                  { label: "Lengkap, Pajak Mati", value: 0.85 },
                ].map((item) => (
                  <button
                    key={item.label}
                    onClick={() => setSurat(item.value)}
                    className={`flex items-center justify-between p-3 rounded-xl border transition-all text-sm ${
                      surat === item.value 
                        ? 'border-blue-500 bg-blue-50 text-blue-700 font-medium' 
                        : 'border-slate-100 bg-slate-50 hover:bg-slate-100 text-slate-600'
                    }`}
                  >
                    <span>{item.label}</span>
                    {surat === item.value && <CheckCircle2 size={16} />}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-4 flex gap-3">
              <button
                onClick={calculate}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-2xl shadow-lg shadow-blue-200 transition-all flex items-center justify-center gap-2 active:scale-95"
              >
                <Calculator size={20} />
                HITUNG SEKARANG
              </button>
              <button
                onClick={resetForm}
                className="px-4 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-2xl transition-all flex items-center justify-center active:scale-95"
                title="Reset"
              >
                <RefreshCcw size={20} />
              </button>
            </div>
          </div>

          <AnimatePresence>
            {results && (
              <motion.div
                initial={{ opacity: 0, height: 0, marginTop: 0 }}
                animate={{ opacity: 1, height: 'auto', marginTop: 32 }}
                exit={{ opacity: 0, height: 0, marginTop: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-slate-900 rounded-2xl p-6 text-white relative overflow-hidden">
                  <div className="absolute top-0 right-0 p-4 opacity-10">
                    <TrendingDown size={120} />
                  </div>
                  
                  <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                    <Info size={20} className="text-blue-400" />
                    Hasil Analisis Taksasi
                  </h3>

                  <div className="space-y-4 relative z-10">
                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                      <span className="text-slate-400 text-sm">Unit Kendaraan</span>
                      <span className="font-semibold text-blue-100">
                        {results.brand} {results.type && `${results.type}`} ({tahunPembuatan})
                      </span>
                    </div>

                    <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                      <span className="text-slate-400 text-sm">Nilai Pasar (Depresiasi)</span>
                      <span className="font-semibold">{formatCurrency(results.marketValue)}</span>
                    </div>
                    
                    <div className="flex justify-between items-center">
                      <span className="text-slate-400 text-sm">Estimasi Nilai Taksasi</span>
                      <span className="text-blue-400 font-bold text-xl">{formatCurrency(results.appraisalValue)}</span>
                    </div>

                    <div className="bg-blue-600/20 border border-blue-500/30 rounded-xl p-4 mt-2">
                      <div className="flex justify-between items-center">
                        <div className="flex flex-col">
                          <span className="text-blue-200 text-xs font-semibold uppercase tracking-wider">Maksimal Pinjaman (LTV)</span>
                          <span className="text-white font-bold text-2xl mt-1">{formatCurrency(results.maxLoan)}</span>
                        </div>
                        <Wallet className="text-blue-400 opacity-50" size={32} />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <footer className="mt-10 text-center text-slate-400 text-xs">
          <p>© {new Date().getFullYear()} Kalkulator Taksasi Kendaraan. Data simulasi hanya bersifat estimasi.</p>
        </footer>
      </motion.div>
    </div>
  );
}
