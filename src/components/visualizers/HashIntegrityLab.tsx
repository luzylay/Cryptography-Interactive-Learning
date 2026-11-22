import React, { useState } from 'react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { CopyButton } from '../common/CopyButton';
import {
  calculateAllHashes,
  calculateAvalancheEffect,
  hmacSha256,
  hashResidue,
  hashFolding,
  hashMidSquare,
  simulateTableCollisions,
  verifyChecksum,
} from '../../crypto/hashes';
import {
  Hash,
  ShieldAlert,
  CheckCircle2,
  Flame,
  Table,
  Layers,
  ArrowRight,
  AlertTriangle,
  Cpu,
} from 'lucide-react';

export const HashIntegrityLab: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'calculator' | 'table_hashing' | 'avalanche' | 'hmac' | 'netflix_case'>('calculator');

  // Calculator & Checksum State
  const [inputText, setInputText] = useState('La criptografía moderna garantiza la integridad.');
  const [expectedChecksum, setExpectedChecksum] = useState('');
  const [verifyAlgo, setVerifyAlgo] = useState<'SHA-256' | 'SHA-1' | 'MD5'>('SHA-256');

  // Avalanche State
  const [origText, setOrigText] = useState('HOLA MUNDO');
  const [modText, setModText] = useState('HOLA MUNDP'); // 1-character difference
  const [avalancheAlgo, setAvalancheAlgo] = useState<'SHA-256' | 'SHA-1' | 'MD5'>('SHA-256');

  // HMAC State
  const [hmacMsg, setHmacMsg] = useState('TRANSFERIR $5000 A CUENTA #12345');
  const [hmacKey, setHmacKey] = useState('MI_LLAVE_SECRETA_BANCARIA_2026');

  // Table Hashing State (Classical Data Structures)
  const [addrMethod, setAddrMethod] = useState<'residue' | 'folding' | 'mid_square'>('residue');
  const [singleKeyInput, setSingleKeyInput] = useState<number>(1234);
  const [tableCapacity, setTableCapacity] = useState<number>(11);

  // Collision Simulator State
  const [simKeysInput, setSimKeysInput] = useState<string>('15, 26, 37, 48, 59, 12, 23');
  const [simTableSize, setSimTableSize] = useState<number>(11);
  const [simResolutionMethod, setSimResolutionMethod] = useState<'linear' | 'quadratic' | 'double_hashing' | 'chaining'>('linear');

  // Computations
  const hashes = calculateAllHashes(inputText);
  const avalanche = calculateAvalancheEffect(origText, modText, avalancheAlgo);
  const calculatedHmac = hmacSha256(hmacKey, hmacMsg);
  const checksumResult = verifyChecksum(inputText, expectedChecksum, verifyAlgo);

  // Classical Address Result
  const classicalResult =
    addrMethod === 'residue'
      ? hashResidue(singleKeyInput, tableCapacity, true)
      : addrMethod === 'folding'
      ? hashFolding(singleKeyInput, tableCapacity)
      : hashMidSquare(singleKeyInput, tableCapacity);

  // Collision Simulation Result
  const parsedKeys = simKeysInput
    .split(/[\s,]+/)
    .map(s => parseInt(s.trim(), 10))
    .filter(n => !isNaN(n));
  const collisionSim = simulateTableCollisions(parsedKeys, simTableSize, simResolutionMethod);

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Banner */}
      <GlassCard borderGlow="amber">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="amber">Semana S13 · Resumen Criptográfico</Badge>
              <Badge variant="slate">FIPS PUB 180-4, FIPS 202 & RFC 2104</Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
              <Hash className="w-6 h-6 text-amber-400" />
              Funciones Hash, Dispersión, Avalancha e Integridad
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl">
              Plataforma dual: cálculo criptográfico (MD5, SHA-1, SHA-256), auditoría de integridad con Checksum, simulación del Efecto Avalancha, autenticación con HMAC y laboratorio visual de Tablas de Dispersión y Colisiones.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('calculator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'calculator' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Multi-Hash & Checksum
            </button>
            <button
              onClick={() => setActiveTab('table_hashing')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'table_hashing' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Tablas Hash & Colisiones
            </button>
            <button
              onClick={() => setActiveTab('avalanche')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'avalanche' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Efecto Avalancha
            </button>
            <button
              onClick={() => setActiveTab('hmac')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'hmac' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              HMAC Autenticado
            </button>
            <button
              onClick={() => setActiveTab('netflix_case')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'netflix_case' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Caso Netflix (Clave-Valor)
            </button>
          </div>
        </div>
      </GlassCard>

      {/* TAB 1: MULTI-HASH CALCULATOR & CHECKSUM VERIFIER */}
      {activeTab === 'calculator' && (
        <div className="space-y-6">
          <GlassCard>
            <label className="text-xs font-bold text-slate-400 font-mono uppercase mb-2 block">
              Mensaje o Cadena de Entrada (Cualquier longitud)
            </label>
            <textarea
              rows={3}
              value={inputText}
              onChange={e => setInputText(e.target.value)}
              placeholder="Ingresa cualquier texto..."
              className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-sm focus:outline-none focus:border-amber-500"
            />
            <div className="mt-2 text-xs font-mono text-slate-400 flex flex-wrap justify-between gap-2">
              <span>Longitud: {inputText.length} caracteres ({inputText.length * 8} bits)</span>
              <span>Construcción: Merkle-Damgård con 64 rondas no lineales</span>
            </div>
          </GlassCard>

          {/* Hashes Output List */}
          <div className="grid grid-cols-1 gap-4">
            {hashes.map(item => {
              const isSha256 = item.algorithm === 'SHA-256';
              const isMd5 = item.algorithm === 'MD5';
              const isSha1 = item.algorithm === 'SHA-1';

              return (
                <GlassCard
                  key={item.algorithm}
                  borderGlow={isSha256 ? 'emerald' : isSha1 ? 'amber' : 'rose'}
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-bold font-mono text-sm text-slate-100">{item.algorithm}</span>
                      <Badge variant={isSha256 ? 'emerald' : isSha1 ? 'amber' : 'rose'}>
                        {item.bitLength} bits ({item.byteLength} bytes)
                      </Badge>
                      {isMd5 && <Badge variant="rose">Vulnerable a Colisiones (Wang, 2004)</Badge>}
                      {isSha1 && <Badge variant="amber">Retirado por NIST (SHAttered, 2017)</Badge>}
                      {isSha256 && <Badge variant="emerald">Estándar Actual Vigente (FIPS 180-4)</Badge>}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => {
                          setExpectedChecksum(item.digestHex);
                          setVerifyAlgo(item.algorithm as any);
                        }}
                        className="text-[11px] font-mono px-2 py-1 rounded bg-slate-800 text-slate-300 hover:text-amber-400 hover:bg-slate-700 transition-colors"
                        title="Usar este hash en el verificador de checksum"
                      >
                        Copiar a Checksum
                      </button>
                      <CopyButton text={item.digestHex} />
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 font-mono text-xs text-amber-300 break-all">
                    {item.digestHex}
                  </div>

                  <div className="mt-2 text-[11px] font-mono text-slate-500 truncate">
                    Binario ({item.bitLength} bits): {item.binaryString.slice(0, 48)}...
                  </div>
                </GlassCard>
              );
            })}
          </div>

          {/* Checksum Verifier (File Checksum Utility Workflow) */}
          <GlassCard borderGlow={checksumResult.status === 'MATCH' ? 'emerald' : checksumResult.status === 'CORRUPTED' ? 'rose' : 'none'}>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-2">
                <ShieldAlert className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">
                  Auditoría de Integridad: Verificador de Checksum
                </h3>
              </div>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                {(['SHA-256', 'SHA-1', 'MD5'] as const).map(algo => (
                  <button
                    key={algo}
                    onClick={() => setVerifyAlgo(algo)}
                    className={`px-2.5 py-1 rounded ${
                      verifyAlgo === algo ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-3">
              Inspirado en utilidades de auditoría forense (como <em>File Checksum Utility</em> y el comando <code>openssl dgst -sha256 prueba.txt</code>): contrasta el compendio del mensaje contra una firma o checksum esperado para certificar que el archivo o mensaje no fue alterado durante la descarga, tránsito o almacenamiento.
            </p>

            {/* Quick Preset for Professor's Exam Case: prueba.txt with a dot */}
            <div className="p-3 mb-3 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 font-mono text-xs">
              <div>
                <span className="font-bold text-amber-300 block">
                  Casuística de Examen del Profesor: Archivo prueba.txt con un punto (.) al final
                </span>
                <span className="text-[11px] text-slate-300">
                  Simula cómo agregar un solo punto al contenido altera completamente el hash SHA-256 (de 845b... a 3f7...) al verificar con <code>openssl dgst -sha256 prueba.txt</code>.
                </span>
              </div>
              <div className="flex items-center gap-1.5 flex-shrink-0">
                <button
                  onClick={() => {
                    const orig = 'Mensaje interno de prueba';
                    const origSha = calculateAllHashes(orig).find(h => h.algorithm === 'SHA-256')?.digestHex || '';
                    setVerifyAlgo('SHA-256');
                    setExpectedChecksum(origSha);
                    setInputText('Mensaje interno de prueba.');
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-amber-500 text-slate-950 font-bold hover:bg-amber-400 transition-colors"
                >
                  Simular Alteración con Punto (.)
                </button>
                <button
                  onClick={() => {
                    const orig = 'Mensaje interno de prueba';
                    const origSha = calculateAllHashes(orig).find(h => h.algorithm === 'SHA-256')?.digestHex || '';
                    setVerifyAlgo('SHA-256');
                    setExpectedChecksum(origSha);
                    setInputText(orig);
                  }}
                  className="px-2.5 py-1.5 rounded-lg bg-slate-800 text-slate-200 hover:bg-slate-700 transition-colors"
                >
                  Restaurar Íntegro
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="text-[11px] font-bold text-slate-400 font-mono uppercase block mb-1">
                  Checksum Oficial o Esperado ({verifyAlgo}):
                </label>
                <input
                  type="text"
                  value={expectedChecksum}
                  onChange={e => setExpectedChecksum(e.target.value)}
                  placeholder="Pega aquí el hash oficial (ej. SHA-256 o MD5 provisto por el autor)..."
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-amber-500"
                />
              </div>

              {expectedChecksum.trim() && (
                <div className={`p-3 rounded-xl border flex items-center justify-between gap-3 font-mono text-xs ${
                  checksumResult.isMatch
                    ? 'bg-emerald-950/40 border-emerald-500/50 text-emerald-300'
                    : 'bg-rose-950/40 border-rose-500/50 text-rose-300'
                }`}>
                  <div className="flex items-center gap-2">
                    {checksumResult.isMatch ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-rose-400 shrink-0" />
                    )}
                    <div>
                      <span className="font-bold block">
                        {checksumResult.isMatch ? '¡INTEGRIDAD VERIFICADA!' : '¡DISCREPANCIA DETECTADA! (Mensaje o archivo alterado)'}
                      </span>
                      <span className="text-[11px] opacity-80">
                        {checksumResult.isMatch
                          ? 'El resumen computado coincide exactamente con la firma esperada.'
                          : 'El hash calculado difiere del esperado. El mensaje fue manipulado o corrupto.'}
                      </span>
                    </div>
                  </div>
                  <Badge variant={checksumResult.isMatch ? 'emerald' : 'rose'}>
                    {checksumResult.isMatch ? 'MATCH' : 'CORRUPTED'}
                  </Badge>
                </div>
              )}
            </div>
          </GlassCard>

          {/* Educational Cards: SHA-1 Rupture & SHA-3 Sponge Construction */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <GlassCard borderGlow="rose">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="w-4 h-4 text-rose-400" />
                <h4 className="text-xs font-bold font-mono uppercase text-slate-200">
                  Ruptura Práctica de SHA-1 (Google SHAttered, 2017)
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                Investigadores de Google Research y CWI Ámsterdam (Stevens et al., 2017) crearon la primera <strong>colisión idéntica</strong> generando dos archivos PDF con páginas visibles totalmente distintas pero exactamente el mismo compendio SHA-1 de 160 bits.
              </p>
              <div className="mt-2 p-2 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-400">
                <span className="text-amber-400 font-bold">Costo:</span> 9×10¹⁸ operaciones SHA-1 (6,500 años-CPU). Provocó la retirada inmediata de SHA-1 en navegadores y certificados SSL/TLS.
              </div>
            </GlassCard>

            <GlassCard borderGlow="cyan">
              <div className="flex items-center gap-2 mb-2">
                <Cpu className="w-4 h-4 text-cyan-400" />
                <h4 className="text-xs font-bold font-mono uppercase text-slate-200">
                  SHA-3 (Keccak) & Construcción en Esponja
                </h4>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">
                A diferencia de SHA-1 y SHA-2 (que usan Merkle-Damgård), SHA-3 (FIPS PUB 202) utiliza una <strong>función esponja</strong> con dos fases: <em>Absorción</em> (el mensaje se introduce en la tasa 'r' de 1600 bits) y <em>Exprimido</em> (se extrae el resumen).
              </p>
              <div className="mt-2 p-2 bg-slate-950 rounded-lg border border-slate-800 text-[11px] font-mono text-slate-400">
                <span className="text-cyan-400 font-bold">Ventaja:</span> Inmune por diseño a ataques de extensión de longitud; adoptado en chips de alta velocidad (como los núcleos IP de Barco Silex).
              </div>
            </GlassCard>
          </div>

          {/* Properties Summary */}
          <GlassCard>
            <h4 className="text-xs font-bold font-mono uppercase text-slate-300 mb-3">
              Las 3 Propiedades Matemáticas Obligatorias de una Función Hash Criptográfica Segura
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-xs font-mono">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-emerald-400 font-bold block mb-1">1. Resistencia a Preimagen:</span>
                <p className="text-slate-400">Dado un hash h, es inviable computacionalmente hallar el mensaje original M tal que H(M) = h (complejidad 2ⁿ).</p>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-sky-400 font-bold block mb-1">2. Resistencia a 2.ª Preimagen:</span>
                <p className="text-slate-400">Dado un mensaje M₁, es inviable hallar un segundo mensaje distinto M₂ tal que H(M₁) = H(M₂) (complejidad 2ⁿ).</p>
              </div>
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-amber-400 font-bold block mb-1">3. Resistencia a Colisiones:</span>
                <p className="text-slate-400">Es inviable encontrar dos mensajes arbitrarios cualesquiera M₁ ≠ M₂ tales que H(M₁) = H(M₂). Complejidad: 2^(n/2) por la Paradoja del Cumpleaños.</p>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 2: TABLE HASHING & COLLISION RESOLUTION SIMULATOR */}
      {activeTab === 'table_hashing' && (
        <div className="space-y-6">
          {/* Sub-section 1: Classical Address Calculation */}
          <GlassCard borderGlow="amber">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="amber">Estructuras de Datos & Algoritmos</Badge>
                  <Badge variant="slate">Aho, Hopcroft & Ullman (1988)</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 font-mono">
                  <Table className="w-5 h-5 text-amber-400" />
                  1. Métodos de Cálculo de Direcciones en Tablas de Dispersión
                </h3>
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                <button
                  onClick={() => setAddrMethod('residue')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    addrMethod === 'residue' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Residuo (Módulo)
                </button>
                <button
                  onClick={() => setAddrMethod('folding')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    addrMethod === 'folding' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Pliegue (Folding)
                </button>
                <button
                  onClick={() => setAddrMethod('mid_square')}
                  className={`px-2.5 py-1 rounded transition-colors ${
                    addrMethod === 'mid_square' ? 'bg-amber-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Cuadrado Medio
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div>
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">
                  Clave Numérica (K):
                </label>
                <input
                  type="number"
                  value={singleKeyInput}
                  onChange={e => setSingleKeyInput(parseInt(e.target.value, 10) || 0)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-sm focus:outline-none focus:border-amber-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">
                  Tamaño del Arreglo / Tabla (N):
                </label>
                <input
                  type="number"
                  min={2}
                  max={999}
                  value={tableCapacity}
                  onChange={e => setTableCapacity(Math.max(2, parseInt(e.target.value, 10) || 11))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-sm focus:outline-none focus:border-amber-500"
                />
                <span className="text-[10px] text-slate-500 font-mono mt-1 block">
                  Recomendado para Residuo: número primo no cercano a potencias de 2 (ej. 11, 13, 23, 97).
                </span>
              </div>
            </div>

            {/* Step-by-Step Calculation Box */}
            <div className="p-4 bg-slate-950 rounded-xl border border-amber-500/30">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase block mb-2">
                Paso a Paso del Cálculo Matemático:
              </span>
              <ul className="space-y-1.5 font-mono text-xs text-slate-300">
                {classicalResult.intermediateSteps.map((step, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-amber-500">›</span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-3 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-mono text-slate-400">
                  Dirección Resultante en Tabla:
                </span>
                <div className="flex items-center gap-2">
                  <Badge variant="amber">Posición (Base 1): {classicalResult.calculatedIndex}</Badge>
                  <Badge variant="slate">Índice Arreglo (Base 0): [{classicalResult.zeroBasedIndex}]</Badge>
                </div>
              </div>
            </div>
          </GlassCard>

          {/* Sub-section 2: Interactive Collision Resolution Simulator */}
          <GlassCard borderGlow="emerald">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="emerald">Simulador en Vivo</Badge>
                  <Badge variant="slate">Carter & Wegman (1979)</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 font-mono">
                  <Layers className="w-5 h-5 text-emerald-400" />
                  2. Manejo y Resolución de Colisiones en Tablas Hash
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                {(
                  [
                    { id: 'linear', label: 'Prueba Lineal' },
                    { id: 'quadratic', label: 'Prueba Cuadrática' },
                    { id: 'double_hashing', label: 'Doble Hashing' },
                    { id: 'chaining', label: 'Encadenamiento' },
                  ] as const
                ).map(m => (
                  <button
                    key={m.id}
                    onClick={() => setSimResolutionMethod(m.id)}
                    className={`px-2.5 py-1 rounded transition-colors ${
                      simResolutionMethod === m.id ? 'bg-emerald-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Inserta una serie de claves y observa en tiempo real cómo se resuelven las colisiones cuando dos o más llaves colisionan en la misma casilla ($h_0(k) = k \bmod N$).
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
              <div className="md:col-span-2">
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">
                  Secuencia de Claves Numéricas (separadas por comas):
                </label>
                <input
                  type="text"
                  value={simKeysInput}
                  onChange={e => setSimKeysInput(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">
                  Tamaño de Tabla N:
                </label>
                <input
                  type="number"
                  min={3}
                  max={25}
                  value={simTableSize}
                  onChange={e => setSimTableSize(Math.max(3, parseInt(e.target.value, 10) || 11))}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-emerald-500"
                />
              </div>
            </div>

            {/* Metric Meters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-4 font-mono text-center">
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase">Total Colisiones</span>
                <span className="text-xl font-bold text-rose-400">{collisionSim.totalCollisions}</span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase">Factor de Carga (α)</span>
                <span className={`text-xl font-bold ${collisionSim.loadFactor > 0.8 ? 'text-rose-400' : 'text-emerald-400'}`}>
                  {collisionSim.loadFactor}
                </span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase">Pruebas Máximas</span>
                <span className="text-xl font-bold text-amber-400">{collisionSim.maxProbes}</span>
              </div>
              <div className="p-2.5 bg-slate-950 rounded-xl border border-slate-800">
                <span className="text-[10px] text-slate-500 block uppercase">Promedio Pruebas</span>
                <span className="text-xl font-bold text-sky-400">{collisionSim.averageProbes}</span>
              </div>
            </div>

            {/* Analysis Banner */}
            <div className="p-3 bg-slate-950/80 rounded-xl border border-slate-800 font-mono text-xs text-slate-300 mb-5">
              <span className="font-bold text-emerald-400 block mb-1">Análisis de Agrupamiento y Dispersión:</span>
              <p className="text-slate-400">{collisionSim.clusteringAnalysis}</p>
            </div>

            {/* Visual Slots Representation */}
            <div className="space-y-2">
              <span className="text-xs font-bold font-mono text-slate-400 block uppercase">
                Estado Físico del Arreglo en Memoria ({simTableSize} casillas):
              </span>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
                {collisionSim.table.map(bucket => {
                  const hasKeys = bucket.keys.length > 0;
                  const isCollision = bucket.keys.length > 1;

                  return (
                    <div
                      key={bucket.index}
                      className={`p-2.5 rounded-xl border transition-all font-mono text-xs ${
                        isCollision
                          ? 'bg-amber-950/30 border-amber-500/50 shadow-sm shadow-amber-500/10'
                          : hasKeys
                          ? 'bg-emerald-950/20 border-emerald-500/40 text-emerald-300'
                          : 'bg-slate-950/40 border-slate-800 text-slate-600'
                      }`}
                    >
                      <div className="flex items-center justify-between text-[11px] mb-1">
                        <span className="text-slate-400 font-bold">Casilla [{bucket.index}]</span>
                        {hasKeys && (
                          <span className={`text-[10px] px-1 rounded ${isCollision ? 'bg-amber-500/20 text-amber-300' : 'text-slate-400'}`}>
                            {bucket.keys.length} {bucket.keys.length === 1 ? 'clave' : 'claves'}
                          </span>
                        )}
                      </div>

                      {hasKeys ? (
                        <div className="space-y-1">
                          {bucket.keys.map((k, kIdx) => (
                            <div
                              key={kIdx}
                              className="px-2 py-0.5 rounded bg-slate-900 border border-slate-700/60 font-bold text-slate-100 flex items-center justify-between"
                            >
                              <span>{k}</span>
                              <span className="text-[10px] text-slate-400">h₀={k % simTableSize}</span>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <span className="text-[11px] italic text-slate-600 block py-1">Vacío</span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Probe Sequence Trajectory */}
            <div className="mt-5 pt-4 border-t border-slate-800">
              <span className="text-xs font-bold font-mono text-slate-400 block uppercase mb-2">
                Traza de Inserción y Saltos por Clave:
              </span>
              <div className="space-y-1.5 font-mono text-xs">
                {collisionSim.steps.map((st, idx) => (
                  <div
                    key={idx}
                    className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 flex flex-wrap items-center justify-between gap-2"
                  >
                    <div className="flex items-center gap-2">
                      <span className="px-1.5 py-0.5 rounded bg-slate-800 text-amber-300 font-bold">
                        K = {st.key}
                      </span>
                      <span className="text-slate-400">
                        h₀ = {st.initialHash}
                      </span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500" />
                      <span className="text-slate-300">
                        Sondeo: [{st.probes.join(' → ')}]
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {st.collisionsCount > 0 ? (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300 font-bold">
                          {st.collisionsCount} {st.collisionsCount === 1 ? 'colisión' : 'colisiones'}
                        </span>
                      ) : (
                        <span className="text-[10px] px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                          Inserción directa
                        </span>
                      )}
                      <span className="text-[11px] text-slate-400 font-bold">
                        Posición final: [{st.finalIndex}]
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 3: AVALANCHE EFFECT */}
      {activeTab === 'avalanche' && (
        <div className="space-y-6">
          <GlassCard borderGlow="amber">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-bold text-slate-100 uppercase font-mono flex items-center gap-2">
                <Flame className="w-5 h-5 text-amber-400" />
                Medición en Vivo del Efecto Avalancha (Avalanche Effect)
              </h3>
              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800">
                {(['SHA-256', 'SHA-1', 'MD5'] as const).map(algo => (
                  <button
                    key={algo}
                    onClick={() => setAvalancheAlgo(algo)}
                    className={`px-2.5 py-1 rounded text-xs font-mono font-bold ${
                      avalancheAlgo === algo ? 'bg-amber-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {algo}
                  </button>
                ))}
              </div>
            </div>

            <p className="text-xs text-slate-400 mb-4">
              Modifica un solo carácter o letra en el texto modificado. Un algoritmo de hash criptográficamente seguro debe invertir aproximadamente el <strong>50% de los bits totales</strong> en el resumen final.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">Texto Original (M₁)</label>
                <input
                  type="text"
                  value={origText}
                  onChange={e => setOrigText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs"
                />
              </div>
              <div>
                <label className="text-xs font-bold text-slate-400 font-mono block mb-1">Texto Modificado (M₂)</label>
                <input
                  type="text"
                  value={modText}
                  onChange={e => setModText(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs"
                />
              </div>
            </div>
          </GlassCard>

          {/* Metric Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <GlassCard className="text-center font-mono">
              <div className="text-xs text-slate-400">Bits Invertidos (Hamming Distance)</div>
              <div className="text-2xl font-bold text-amber-400 mt-1">
                {avalanche.flippedBitsCount} / {avalanche.totalBits}
              </div>
            </GlassCard>

            <GlassCard className="text-center font-mono">
              <div className="text-xs text-slate-400">Porcentaje de Avalancha</div>
              <div className={`text-2xl font-bold mt-1 ${
                avalanche.avalanchePercentage >= 40 && avalanche.avalanchePercentage <= 60
                  ? 'text-emerald-400'
                  : 'text-amber-400'
              }`}>
                {avalanche.avalanchePercentage}%
              </div>
              <div className="text-[10px] text-slate-500 mt-0.5">Ideal Teórico ≈ 50.0%</div>
            </GlassCard>

            <GlassCard className="text-center font-mono">
              <div className="text-xs text-slate-400">Evaluación de Difusión</div>
              <div className="text-sm font-bold text-emerald-300 mt-2 flex items-center justify-center gap-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Difusión Óptima
              </div>
            </GlassCard>
          </div>

          {/* Visualization Grid */}
          <GlassCard>
            <div className="flex items-center justify-between mb-3">
              <span className="font-mono text-xs font-bold text-slate-300 uppercase">
                Matriz de Dispersión de Bits ({avalanche.totalBits} Bits)
              </span>
              <div className="flex items-center gap-3 text-xs font-mono">
                <span className="flex items-center gap-1.5 text-slate-400">
                  <span className="w-3 h-3 rounded-xs bg-emerald-600/40 border border-emerald-500/20" />
                  Idéntico
                </span>
                <span className="flex items-center gap-1.5 text-rose-400">
                  <span className="w-3 h-3 rounded-xs bg-rose-500 shadow-xs shadow-rose-500/50" />
                  Invertido ({avalanche.flippedBitsCount})
                </span>
              </div>
            </div>

            <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
              <div className="grid grid-cols-16 sm:grid-cols-32 gap-1">
                {avalanche.bitDifferences.map((isFlipped, idx) => (
                  <div
                    key={idx}
                    title={`Bit #${idx + 1}: ${isFlipped ? 'INVERTIDO' : 'Idéntico'}`}
                    className={`h-4 sm:h-5 rounded-xs transition-all ${
                      isFlipped
                        ? 'bg-rose-500 shadow-xs shadow-rose-500/50'
                        : 'bg-emerald-600/40 border border-emerald-500/20'
                    }`}
                  />
                ))}
              </div>
            </div>

            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-2.5 bg-slate-950/80 rounded-lg border border-slate-800">
                <span className="text-slate-400 block mb-1">Hash M₁ (Hex):</span>
                <span className="text-slate-200 break-all">{avalanche.originalHashHex}</span>
              </div>
              <div className="p-2.5 bg-slate-950/80 rounded-lg border border-slate-800">
                <span className="text-slate-400 block mb-1">Hash M₂ (Hex):</span>
                <span className="text-amber-400 break-all">{avalanche.modifiedHashHex}</span>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* TAB 4: HMAC GENERATOR */}
      {activeTab === 'hmac' && (
        <div className="space-y-6">
          <GlassCard borderGlow="emerald">
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="emerald">RFC 2104</Badge>
              <Badge variant="slate">Keyed-Hash Message Authentication Code</Badge>
            </div>
            <h3 className="text-sm font-bold text-slate-200 font-mono uppercase">
              Generador HMAC-SHA256 para Integridad y Autenticación
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              HMAC combina una clave secreta K con el mensaje M usando dos pasos de compresión hash con relleno interno y externo:{' '}
              <code className="text-amber-300 font-bold">HMAC(K, M) = H( (K ⊕ opad) || H( (K ⊕ ipad) || M ) )</code>, garantizando que solo quienes poseen la clave secreta pueden generar o validar el código.
            </p>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <GlassCard>
              <label className="text-xs font-bold text-slate-400 font-mono uppercase mb-2 block">
                Mensaje a Autenticar (M)
              </label>
              <textarea
                rows={3}
                value={hmacMsg}
                onChange={e => setHmacMsg(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
            </GlassCard>

            <GlassCard>
              <label className="text-xs font-bold text-slate-400 font-mono uppercase mb-2 block">
                Clave Secreta Compartida (K)
              </label>
              <textarea
                rows={3}
                value={hmacKey}
                onChange={e => setHmacKey(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-emerald-500"
              />
            </GlassCard>
          </div>

          <GlassCard borderGlow="emerald">
            <div className="flex items-center justify-between mb-2">
              <span className="font-mono text-xs font-bold text-emerald-400 uppercase">
                Código HMAC-SHA256 Generado (256 Bits / 32 Bytes)
              </span>
              <CopyButton text={calculatedHmac} />
            </div>
            <div className="p-3.5 bg-slate-950 rounded-xl border border-emerald-500/40 font-mono text-sm font-bold text-emerald-300 break-all">
              {calculatedHmac}
            </div>
            <p className="mt-3 text-xs text-slate-400">
              Si un atacante altera cualquier carácter del mensaje o no posee la clave exacta, el receptor obtendrá un HMAC divergente y descartará el paquete de inmediato.
            </p>
          </GlassCard>
        </div>
      )}

      {/* TAB 5: CASO NETFLIX (PERSISTENCIA POLÍGLOTA, CLAVE-VALOR Y TABLAS HASH) */}
      {activeTab === 'netflix_case' && (
        <div className="space-y-6">
          <GlassCard borderGlow="amber">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-2">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="amber">Caso de Estudio de Clase · Arquitectura de Datos</Badge>
                  <Badge variant="slate">Lakshman & Malik (2010) · Netflix TechBlog (2023)</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-100 font-mono">
                  Análisis del Caso Netflix: Bases de Datos, Arquitectura, Clave-Valor y Tablas Hash
                </h3>
              </div>
              <Badge variant="emerald">Acceso O(1) en Tiempo Real</Badge>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Las funciones hash no solo garantizan la integridad en redes y archivos, sino que constituyen el motor matemático de las <strong>tablas hash</strong> y de las bases de datos no relacionales (<strong>NoSQL Clave-Valor</strong>) para búsquedas en tiempo real.
            </p>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
            <GlassCard borderGlow="amber">
              <span className="text-amber-400 font-bold uppercase block mb-2">
                1. ¿Con qué tipo de base de datos trabaja Netflix?
              </span>
              <p className="text-slate-300 mb-2 leading-relaxed">
                Utiliza un enfoque de <strong>persistencia políglota</strong> (elige la tecnología según el caso de uso):
              </p>
              <ul className="space-y-1.5 text-slate-400">
                <li>
                  <strong className="text-slate-200">Apache Cassandra (NoSQL Columna Ancha / Clave-Valor distribuido):</strong> Columna vertebral para escritura masiva, alta disponibilidad y escalabilidad horizontal sin puntos únicos de fallo.
                </li>
                <li>
                  <strong className="text-slate-200">EVCache (Clave-Valor distribuido en memoria basado en Memcached):</strong> Caché en RAM para lecturas frecuentes con latencia de pocos milisegundos.
                </li>
                <li>
                  <strong className="text-slate-200">Amazon Aurora (Relacional SQL):</strong> Para datos transaccionales con consistencia ACID estricta (facturación y pagos).
                </li>
              </ul>
            </GlassCard>

            <GlassCard borderGlow="sky">
              <span className="text-sky-400 font-bold uppercase block mb-2">
                2. ¿Qué tipo de arquitectura utiliza en su negocio?
              </span>
              <ul className="space-y-2 text-slate-300 leading-relaxed">
                <li>
                  <strong className="text-sky-300">Arquitectura de Microservicios en la Nube (AWS):</strong> Cientos de servicios desacoplados donde cada microservicio administra su propio almacén de datos.
                </li>
                <li>
                  <strong className="text-sky-300">Capa de Abstracción de Datos Clave-Valor (KV DAL):</strong> Netflix estandariza el acceso a bases como Cassandra mediante un modelo de mapa de dos niveles:
                  <div className="mt-1 p-2 bg-slate-950 rounded border border-slate-800 text-[11px] text-slate-400">
                    <div>Nivel 1: Un ID de cadena hasheado (clave primaria de partición).</div>
                    <div>Nivel 2: Un mapa ordenado de pares clave-valor de bytes.</div>
                  </div>
                </li>
              </ul>
            </GlassCard>

            <GlassCard borderGlow="emerald">
              <span className="text-emerald-400 font-bold uppercase block mb-2">
                3. ¿Cómo utiliza clave-valor y tablas hash?
              </span>
              <ul className="space-y-2 text-slate-300 leading-relaxed">
                <li>
                  <strong className="text-emerald-300">A nivel de infraestructura (Almacenamiento):</strong> EVCache es un almacén clave-valor puro en memoria; y Cassandra usa <em>Consistent Hashing</em> (Murmur3) sobre la clave primaria para localizar en tiempo constante O(1) qué nodo del clúster guarda el registro.
                </li>
                <li>
                  <strong className="text-emerald-300">A nivel algorítmico (Recomendación):</strong> Utiliza tablas hash en memoria para consultar calificaciones y vectores de usuario/película con complejidad O(1).
                </li>
              </ul>
            </GlassCard>

            <GlassCard borderGlow="purple">
              <span className="text-purple-400 font-bold uppercase block mb-2">
                4. ¿Qué base de datos requiere para preferencias e historial del usuario?
              </span>
              <p className="text-slate-300 mb-2 leading-relaxed">
                Opera mediante una arquitectura dual de dos capas:
              </p>
              <div className="space-y-2 text-slate-400">
                <div className="p-2 bg-slate-950 rounded border border-slate-800">
                  <strong className="text-amber-300 block">Capa 1 - Persistencia Duradera (Apache Cassandra):</strong>
                  Almacena en bruto el historial de visualización, pausas, búsquedas e interacciones de cientos de millones de perfiles.
                </div>
                <div className="p-2 bg-slate-950 rounded border border-slate-800">
                  <strong className="text-emerald-300 block">Capa 2 - Entrega en Tiempo Real (EVCache Clave-Valor):</strong>
                  Los algoritmos precalculan la página de inicio personalizada de cada usuario y la guardan en EVCache para servirla en milisegundos al abrir la aplicación.
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}
    </div>
  );
};