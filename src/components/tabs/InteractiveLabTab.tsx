import React, { useState } from 'react';
import { AlphabetMode } from '../../crypto/alphabets';
import { MainTabType, CipherToolId } from '../../types';

export type { CipherToolId };
import { AlbertiDisk } from '../visualizers/AlbertiDisk';
import { CaesarWheel } from '../visualizers/CaesarWheel';
import { VigenereTabula } from '../visualizers/VigenereTabula';
import { PlayfairGrid } from '../visualizers/PlayfairGrid';
import { PolybiusGrid } from '../visualizers/PolybiusGrid';
import { HillMatrixTool } from '../visualizers/HillMatrixTool';
import { ScytaleColumnar } from '../visualizers/ScytaleColumnar';
import { BaseConverterTool } from '../visualizers/BaseConverterTool';
import { BlockCipherVisualizer } from '../visualizers/BlockCipherVisualizer';
import { HashIntegrityLab } from '../visualizers/HashIntegrityLab';
import { DigitalSignatureSimulator } from '../visualizers/DigitalSignatureSimulator';
import { TlsPkiExplorer } from '../visualizers/TlsPkiExplorer';
import {
  RotateCw,
  Sliders,
  Grid,
  LayoutGrid,
  Calculator,
  Columns,
  Grid3X3,
  Binary,
  ShieldCheck,
  Hash,
  FileSignature,
  Globe,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

interface InteractiveLabTabProps {
  mode: AlphabetMode;
  onModeChange: (newMode: AlphabetMode) => void;
  onNavigateTab?: (tab: MainTabType) => void;
  activeCipher?: CipherToolId;
  onSelectCipher?: (tool: CipherToolId) => void;
}

export const InteractiveLabTab: React.FC<InteractiveLabTabProps> = ({
  mode,
  onModeChange,
  onNavigateTab,
  activeCipher: controlledCipher,
  onSelectCipher,
}) => {
  const [internalCipher, setInternalCipher] = useState<CipherToolId>('tls');
  const [categoryFilter, setCategoryFilter] = useState<'all' | 'clasica' | 'moderna'>('all');

  const activeCipher = controlledCipher ?? internalCipher;
  const setActiveCipher = (tool: CipherToolId) => {
    setInternalCipher(tool);
    if (onSelectCipher) onSelectCipher(tool);
  };

  const navItems = [
    // Modern Cryptography & Exam Labs (S11 - S16)
    { id: 'tls', label: 'Handshake TLS (8 Pasos) & Wireshark 443', category: 'moderna', icon: Globe, color: 'text-sky-400', badge: 'P1 & P3 · TLS/PKI' },
    { id: 'firma', label: 'Firma Digital, Claves & OpenSSL CLI', category: 'moderna', icon: FileSignature, color: 'text-purple-400', badge: 'P2 & P4 · Asimétrico' },
    { id: 'hashes', label: 'Hashes SHA-256, prueba.txt & Netflix', category: 'moderna', icon: Hash, color: 'text-amber-400', badge: 'S13 · Integridad & NoSQL' },
    { id: 'bloques', label: 'AES, DES & 3DES por Bloques', category: 'moderna', icon: ShieldCheck, color: 'text-emerald-400', badge: 'S12 · Simétrico' },
    { id: 'bases', label: 'Bases Numéricas & Operador XOR', category: 'moderna', icon: Binary, color: 'text-cyan-400', badge: 'S11 · Bases' },

    // Classical Ciphers (S04 - S10)
    { id: 'alberti', label: 'Disco de Alberti', category: 'clasica', icon: RotateCw, color: 'text-amber-400', badge: 'Polialfabético' },
    { id: 'cesar', label: 'César y Afín', category: 'clasica', icon: Sliders, color: 'text-sky-400', badge: 'Monoalfabético' },
    { id: 'polybius', label: 'Tabla de Polibio', category: 'clasica', icon: Grid3X3, color: 'text-amber-300', badge: 'Fraccionario 5×5' },
    { id: 'vigenere', label: 'Tabula Vigenère', category: 'clasica', icon: Grid, color: 'text-cyan-400', badge: 'Polialfabético' },
    { id: 'playfair', label: 'Playfair 5×5', category: 'clasica', icon: LayoutGrid, color: 'text-violet-400', badge: 'Digrámico' },
    { id: 'hill', label: 'Cifrador de Hill', category: 'clasica', icon: Calculator, color: 'text-emerald-400', badge: 'Matricial' },
    { id: 'transposicion', label: 'Transposición (Series y Columnas)', category: 'clasica', icon: Columns, color: 'text-rose-400', badge: 'Geométrico' },
  ];

  const filteredItems = navItems.filter(
    item => categoryFilter === 'all' || item.category === categoryFilter
  );

  return (
    <div className="flex flex-col gap-5 w-full pb-10">
      {/* User Journey Orientation Bar */}
      <div className="max-w-7xl mx-auto w-full px-2 lg:px-4">
        <div className="p-3.5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-xs">
          <div className="flex items-center gap-2.5">
            <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold text-[10px] uppercase">
              Ruta de Laboratorio
            </span>
            <span className="text-slate-300">
              Selecciona un simulador interactivo debajo para experimentar en vivo los algoritmos o vuelve al banco de respuestas teóricas.
            </span>
          </div>
          {onNavigateTab && (
            <button
              onClick={() => onNavigateTab('encyclopedia')}
              className="px-3 py-1.5 rounded-xl bg-amber-500/15 text-amber-300 border border-amber-500/40 hover:bg-amber-500/25 font-bold flex items-center gap-1.5 whitespace-nowrap transition"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Ir a Respuestas de Examen y Tratados APA 7</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter & Navigation Bar */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 max-w-7xl mx-auto w-full px-2 lg:px-4">
        <div className="flex items-center gap-1 bg-slate-900/90 p-1 rounded-xl border border-slate-800 self-start">
          <button
            onClick={() => setCategoryFilter('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              categoryFilter === 'all'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Todos ({navItems.length})
          </button>
          <button
            onClick={() => setCategoryFilter('moderna')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              categoryFilter === 'moderna'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Modernos & Examen (S11-S16)
          </button>
          <button
            onClick={() => setCategoryFilter('clasica')}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
              categoryFilter === 'clasica'
                ? 'bg-amber-500 text-slate-950 font-bold'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            Clásicos (S04-S10)
          </button>
        </div>
      </div>

      {/* Sub-Navigation Tool Pills */}
      <div className="flex items-center lg:flex-wrap gap-2 overflow-x-auto pb-1 max-w-7xl mx-auto w-full px-2 lg:px-4 scrollbar-none">
        {filteredItems.map(item => {
          const Icon = item.icon;
          const isActive = activeCipher === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveCipher(item.id as CipherToolId)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-xl font-mono text-xs whitespace-nowrap transition-all border flex-shrink-0 ${
                isActive
                  ? 'bg-slate-900 border-amber-500/60 text-slate-100 shadow-lg shadow-amber-500/10 font-bold'
                  : 'bg-slate-950/60 border-slate-800/80 text-slate-400 hover:text-slate-200 hover:border-slate-700'
              }`}
            >
              <Icon className={`w-4 h-4 ${item.color}`} />
              <span>{item.label}</span>
              <span className="text-[9px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400 font-normal">
                {item.badge}
              </span>
            </button>
          );
        })}
      </div>

      {/* Active Visualizer Render */}
      <div className="w-full">
        {activeCipher === 'alberti' && <AlbertiDisk mode={mode} onModeChange={onModeChange} />}
        {activeCipher === 'cesar' && <CaesarWheel mode={mode} />}
        {activeCipher === 'polybius' && <PolybiusGrid />}
        {activeCipher === 'vigenere' && <VigenereTabula mode={mode} />}
        {activeCipher === 'playfair' && <PlayfairGrid onNavigateTab={onNavigateTab} />}
        {activeCipher === 'hill' && <HillMatrixTool mode={mode} />}
        {activeCipher === 'transposicion' && <ScytaleColumnar mode={mode} />}

        {/* Modern Crypto Visualizers */}
        {activeCipher === 'bases' && <BaseConverterTool />}
        {activeCipher === 'bloques' && <BlockCipherVisualizer />}
        {activeCipher === 'hashes' && <HashIntegrityLab />}
        {activeCipher === 'firma' && <DigitalSignatureSimulator />}
        {activeCipher === 'tls' && <TlsPkiExplorer />}
      </div>
    </div>
  );
};
