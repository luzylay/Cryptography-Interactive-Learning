import React, { useState } from 'react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import { CopyButton } from '../common/CopyButton';
import {
  generateEducationalRsaKeys,
  simulateDigitalSignaturePipeline,
} from '../../crypto/digitalSignature';
import {
  FileSignature,
  KeyRound,
  ShieldAlert,
  ArrowRight,
  AlertTriangle,
  RotateCw,
  Lock,
  Unlock,
  CheckCircle2,
  XCircle,
  CreditCard,
  Cpu,
  Fingerprint,
  FileText,
  Radio,
  Eye,
  EyeOff,
  HelpCircle,
} from 'lucide-react';

export const DigitalSignatureSimulator: React.FC = () => {
  const [subTab, setSubTab] = useState<'simulator' | 'comparison' | 'dnie' | 'openssl_cli'>('simulator');

  // Simulator State
  const [keyPairIndex, setKeyPairIndex] = useState(0);
  const [originalMessage, setOriginalMessage] = useState('AUTORIZO PAGO DE $10,000 A PROVEEDOR');
  const [isTamperingMessage, setIsTamperingMessage] = useState(false);
  const [tamperedText, setTamperedText] = useState('AUTORIZO PAGO DE $99,000 A CUENTA ATACANTE');
  const [isTamperingSignature, setIsTamperingSignature] = useState(false);

  // DNIe Interactive Explorer State
  const [dnieStep, setDnieStep] = useState<number>(1);
  const [dnieDocName] = useState('Contrato_Laboral_Oficial_2026.pdf');

  const currentKeyPair = generateEducationalRsaKeys(keyPairIndex);

  const pipelineResult = simulateDigitalSignaturePipeline(
    originalMessage,
    currentKeyPair,
    isTamperingMessage ? tamperedText : undefined,
    isTamperingSignature ? 'BADF143' : undefined
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header */}
      <GlassCard borderGlow="purple">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1">
              <Badge variant="purple">Semana S14 · Autenticación Asimétrica</Badge>
              <Badge variant="slate">NIST FIPS PUB 186-5 & ICAO Doc 9303</Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
              <FileSignature className="w-6 h-6 text-purple-400" />
              Firma Digital, Claves Asimétricas y DNI Electrónico (DNIe)
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-3xl">
              Aprende de forma intuitiva y rigurosa cómo funcionan las claves públicas y privadas: diferencia entre Confidencialidad y Firma, experimenta el pipeline matemático de 4 etapas y explora la arquitectura del chip del DNIe.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setSubTab('simulator')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                subTab === 'simulator' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Simulador Firma RSA
            </button>
            <button
              onClick={() => setSubTab('comparison')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                subTab === 'comparison' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              ¿Pública o Privada? (Diferencia Clave)
            </button>
            <button
              onClick={() => setSubTab('dnie')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                subTab === 'dnie' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              DNI Electrónico (DNIe)
            </button>
            <button
              onClick={() => setSubTab('openssl_cli')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                subTab === 'openssl_cli' ? 'bg-purple-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              OpenSSL CLI (Asimétrico)
            </button>
          </div>
        </div>
      </GlassCard>

      {/* SUB-TAB 1: RSA SIGNATURE SIMULATOR */}
      {subTab === 'simulator' && (
        <div className="space-y-6">
          {/* Key Pair Configuration Card */}
          <GlassCard borderGlow="purple">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div className="flex items-center gap-2">
                <KeyRound className="w-4 h-4 text-purple-400" />
                <h3 className="text-xs font-bold font-mono uppercase text-slate-300">
                  Par de Claves Criptográficas de Alice (Emisor)
                </h3>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="purple">RSA Académico (p={currentKeyPair.p}, q={currentKeyPair.q})</Badge>
                <button
                  onClick={() => setKeyPairIndex(prev => prev + 1)}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-500/20 text-purple-300 border border-purple-500/40 text-xs font-mono font-bold hover:bg-purple-500/30 transition-all"
                >
                  <RotateCw className="w-3.5 h-3.5" />
                  Regenerar Claves
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="flex items-center gap-1 text-emerald-400 font-bold">
                    <Unlock className="w-3.5 h-3.5" /> Clave Pública (e, n) — Para TODO el Mundo
                  </span>
                  <Badge variant="emerald">Pública</Badge>
                </div>
                <div className="text-slate-200 font-bold">e = {currentKeyPair.e}, n = {currentKeyPair.n}</div>
                <div className="text-[11px] text-slate-500">Módulo n = p × q = {currentKeyPair.p} × {currentKeyPair.q} = {currentKeyPair.n}</div>
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-purple-500/40 space-y-1">
                <div className="flex items-center justify-between text-slate-400">
                  <span className="flex items-center gap-1 text-purple-400 font-bold">
                    <Lock className="w-3.5 h-3.5" /> Clave Privada (d, n) — Secreto Exclusivo de Alice
                  </span>
                  <Badge variant="purple">Estrictamente Secreta</Badge>
                </div>
                <div className="text-purple-300 font-bold">d = {currentKeyPair.d}, n = {currentKeyPair.n}</div>
                <div className="text-[11px] text-slate-500">Inverso modular: d = e⁻¹ mod φ(n) con φ(n) = {currentKeyPair.phi}</div>
              </div>
            </div>
          </GlassCard>

          {/* Message and Attack Controls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard>
              <label className="text-xs font-bold text-slate-400 font-mono uppercase mb-2 block">
                Mensaje Original de Alice
              </label>
              <textarea
                rows={2}
                value={originalMessage}
                onChange={e => setOriginalMessage(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-700 text-slate-100 font-mono text-xs focus:outline-none focus:border-purple-500"
              />
            </GlassCard>

            {/* Attacker Manipulation Panel */}
            <GlassCard borderGlow="rose">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold font-mono text-rose-400 uppercase flex items-center gap-1.5">
                  <AlertTriangle className="w-4 h-4" /> Laboratorio de Ataques en Tránsito (MitM)
                </span>
                <Badge variant="rose">Intervención de Canal</Badge>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                    <input
                      type="checkbox"
                      checked={isTamperingMessage}
                      onChange={e => setIsTamperingMessage(e.target.checked)}
                      className="accent-rose-500 rounded"
                    />
                    <span>Alterar Texto en Canal Inseguro</span>
                  </label>
                </div>

                {isTamperingMessage && (
                  <input
                    type="text"
                    value={tamperedText}
                    onChange={e => setTamperedText(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-lg bg-slate-950 border border-rose-500/50 text-rose-300 font-mono text-xs"
                    placeholder="Mensaje alterado..."
                  />
                )}

                <div className="flex items-center justify-between p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <label className="flex items-center gap-2 cursor-pointer text-slate-300">
                    <input
                      type="checkbox"
                      checked={isTamperingSignature}
                      onChange={e => setIsTamperingSignature(e.target.checked)}
                      className="accent-rose-500 rounded"
                    />
                    <span>Falsificar Bytes de la Firma Digital</span>
                  </label>
                </div>
              </div>
            </GlassCard>
          </div>

          {/* 4-Step Pipeline Visualization */}
          <div className="space-y-3">
            <h3 className="text-xs font-bold font-mono uppercase text-slate-400">
              Pipeline Matemático de 4 Fases (Alice → Canal Inseguro → Bob)
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {pipelineResult.steps.map(st => {
                const isFailedStep = !pipelineResult.verificationSuccess && st.stepNumber === 4;
                const isSuccessStep = pipelineResult.verificationSuccess && st.stepNumber === 4;

                return (
                  <GlassCard
                    key={st.stepNumber}
                    borderGlow={isFailedStep ? 'rose' : isSuccessStep ? 'emerald' : 'purple'}
                    className="flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 font-bold">
                          Fase {st.stepNumber}
                        </span>
                        <Badge variant={st.actor.includes('Alice') ? 'purple' : st.actor.includes('Canal') ? 'rose' : 'emerald'}>
                          {st.actor}
                        </Badge>
                      </div>

                      <h4 className="text-xs font-bold text-slate-200 font-mono mb-2">{st.title}</h4>
                      <div className="text-[11px] font-mono text-purple-300 mb-2 font-bold break-all">
                        {st.formula}
                      </div>

                      <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 font-mono text-[11px] text-slate-400 space-y-1 mb-2">
                        <div className="truncate">{st.inputData}</div>
                        <div className="text-amber-300 font-bold truncate">{st.outputData}</div>
                      </div>
                    </div>

                    <p className="text-[11px] text-slate-400 mt-2 pt-2 border-t border-slate-800">
                      {st.explanation}
                    </p>
                  </GlassCard>
                );
              })}
            </div>
          </div>

          {/* Final Verification Banner */}
          <GlassCard borderGlow={pipelineResult.verificationSuccess ? 'emerald' : 'rose'}>
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                {pipelineResult.verificationSuccess ? (
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center flex-shrink-0">
                    <CheckCircle2 className="w-6 h-6" />
                  </div>
                ) : (
                  <div className="w-10 h-10 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center flex-shrink-0">
                    <XCircle className="w-6 h-6" />
                  </div>
                )}
                <div>
                  <h3 className={`text-base font-bold font-mono ${pipelineResult.verificationSuccess ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {pipelineResult.verificationSuccess
                      ? 'VEREDICTO: FIRMA DIGITAL AUTÉNTICA Y VÁLIDA'
                      : 'VEREDICTO: FRAUDE O CORRUPCIÓN DETECTADA (FIRMA RECHAZADA)'}
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {pipelineResult.verificationSuccess
                      ? 'Se certifican con 100% de rigor matemático la Integridad del mensaje, la Autenticidad de Alice y el No Repudio legal.'
                      : pipelineResult.tamperReason || 'Los hashes discrepan. El receptor no procesa el mensaje.'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 font-mono text-xs">
                <Badge variant={pipelineResult.verificationSuccess ? 'emerald' : 'rose'}>
                  h' = 0x{pipelineResult.decryptedHash} {pipelineResult.verificationSuccess ? '==' : '!='} h'' = 0x{pipelineResult.localComputedHash}
                </Badge>
              </div>
            </div>
          </GlassCard>
        </div>
      )}

      {/* SUB-TAB 2: CONFIDENTIALITY VS DIGITAL SIGNATURE COMPARISON */}
      {subTab === 'comparison' && (
        <div className="space-y-6">
          <GlassCard borderGlow="amber">
            <div className="flex items-center gap-2 mb-2">
              <HelpCircle className="w-5 h-5 text-amber-400" />
              <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">
                Aclaración Fundamental: ¿Puede alguien con la Llave Pública descifrar un secreto?
              </h3>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              Existe una confusión muy común al estudiar criptografía asimétrica. Observa con atención el siguiente cuadro comparativo: la clave pública y la privada cumplen roles <strong>completamente opuestos</strong> según si buscas <strong>Confidencialidad</strong> (ocultar un secreto) o <strong>Firma Digital</strong> (probar quién escribió un documento público).
            </p>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Mode 1: Confidentiality */}
            <GlassCard borderGlow="sky">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-sky-400 uppercase flex items-center gap-1.5">
                  <Lock className="w-4 h-4" /> 1. Cifrado Asimétrico (Confidencialidad)
                </span>
                <Badge variant="sky">Ocultar Información</Badge>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="text-slate-300">
                    <span className="text-sky-400 font-bold block mb-0.5">Objetivo:</span>
                    Que NADIE en el camino (espías, ISP, hackers) pueda leer el mensaje confidencial.
                  </div>
                  <div className="text-slate-300">
                    <span className="text-emerald-400 font-bold block mb-0.5">¿Con qué se cifra?</span>
                    Con la <strong>Clave Pública del Receptor</strong> (Bob): <code className="text-amber-300">C = Mᵉ mod n</code>.
                  </div>
                  <div className="text-slate-300">
                    <span className="text-purple-400 font-bold block mb-0.5">¿Quién lo puede descifrar?</span>
                    <strong>ÚNICAMENTE Bob con su Clave Privada</strong>: <code className="text-amber-300">M = Cᵈ mod n</code>.
                  </div>
                </div>

                <div className="p-3 bg-rose-950/30 rounded-xl border border-rose-500/30 text-rose-300">
                  <span className="font-bold flex items-center gap-1 mb-1">
                    <EyeOff className="w-4 h-4 text-rose-400" /> ¿Alguien con la Llave Pública puede descifrarlo?
                  </span>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    <strong>¡ROTUNDAMENTE NO!</strong> La llave pública está en Internet disponible para cualquier persona. Si alguien pudiera descifrar con la llave pública, ¡cualquiera en el mundo podría leer tu información confidencial!
                  </p>
                </div>
              </div>
            </GlassCard>

            {/* Mode 2: Digital Signature */}
            <GlassCard borderGlow="purple">
              <div className="flex items-center justify-between mb-3">
                <span className="font-mono text-xs font-bold text-purple-400 uppercase flex items-center gap-1.5">
                  <FileSignature className="w-4 h-4" /> 2. Firma Digital (Autenticidad e Integridad)
                </span>
                <Badge variant="purple">Certificar Autoría</Badge>
              </div>

              <div className="space-y-3 text-xs font-mono">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-2">
                  <div className="text-slate-300">
                    <span className="text-purple-400 font-bold block mb-0.5">Objetivo:</span>
                    Demostrar que el autor es Alice y certificar que el documento no fue alterado ni un solo bit (No Repudio).
                  </div>
                  <div className="text-slate-300">
                    <span className="text-purple-400 font-bold block mb-0.5">¿Con qué se firma?</span>
                    Alice calcula el hash y lo cifra con su <strong>Clave Privada Secreta</strong>: <code className="text-amber-300">S = hᵈ mod n</code>.
                  </div>
                  <div className="text-slate-300">
                    <span className="text-emerald-400 font-bold block mb-0.5">¿Quién lo puede verificar ("descifrar el hash")?</span>
                    <strong>CUALQUIER PERSONA con la Clave Pública de Alice</strong>: <code className="text-amber-300">h' = Sᵉ mod n</code>.
                  </div>
                </div>

                <div className="p-3 bg-emerald-950/30 rounded-xl border border-emerald-500/30 text-emerald-300">
                  <span className="font-bold flex items-center gap-1 mb-1">
                    <Eye className="w-4 h-4 text-emerald-400" /> ¿Por qué aquí sí se usa la llave pública?
                  </span>
                  <p className="text-[11px] leading-relaxed text-slate-300">
                    Porque en una firma el documento <strong>no es un secreto</strong> (es una ley, un contrato, un PDF oficial). Todo el mundo tiene derecho a verificar que la firma es auténtica usando la clave pública de Alice.
                  </p>
                </div>
              </div>
            </GlassCard>
          </div>
        </div>
      )}

      {/* SUB-TAB 3: DNI ELECTRÓNICO (DNIe) ARCHITECTURE & PDF SIGNING */}
      {subTab === 'dnie' && (
        <div className="space-y-6">
          <GlassCard borderGlow="purple">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="purple">Estándar ICAO Doc 9303 & BSI TR-03110</Badge>
                  <Badge variant="slate">Smart Card ISO/IEC 7816</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-100 flex items-center gap-2 font-mono">
                  <CreditCard className="w-5 h-5 text-purple-400" />
                  Arquitectura Criptográfica del DNI Electrónico (DNIe)
                </h3>
              </div>
              <Badge variant="emerald">Tarjeta Inteligente Certificada CC EAL5+</Badge>
            </div>
            <p className="text-xs text-slate-300 leading-relaxed">
              El DNI electrónico no es solo una tarjeta plástica; es un <strong>computador criptográfico seguro en miniatura</strong>. En su interior residen coprocesadores matemáticos, claves privadas que jamás abandonan el chip y algoritmos simétricos y asimétricos.
            </p>
          </GlassCard>

          {/* 4 Architectural Pillars of DNIe */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <GlassCard>
              <div className="flex items-center gap-2 text-purple-400 mb-2">
                <Cpu className="w-5 h-5" />
                <h4 className="text-xs font-bold font-mono uppercase">1. Chip Criptográfico</h4>
              </div>
              <p className="text-xs text-slate-400">
                Microcontrolador blindado con memoria ROM/Flash protegida contra ataques de canal lateral (DPA) y lectura por microscopio de sonda.
              </p>
              <div className="mt-2 text-[11px] font-mono text-purple-300 font-bold">
                Clave Privada: NUNCA sale del chip.
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-2 text-sky-400 mb-2">
                <Fingerprint className="w-5 h-5" />
                <h4 className="text-xs font-bold font-mono uppercase">2. PIN y Biometría</h4>
              </div>
              <p className="text-xs text-slate-400">
                Para activar el uso de la clave privada de firma, el titular debe ingresar su clave secreta PIN o autenticarse biométricamente (huella digital).
              </p>
              <div className="mt-2 text-[11px] font-mono text-sky-300 font-bold">
                Protección contra robo físico.
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-2 text-emerald-400 mb-2">
                <FileSignature className="w-5 h-5" />
                <h4 className="text-xs font-bold font-mono uppercase">3. Certificados X.509</h4>
              </div>
              <p className="text-xs text-slate-400">
                Almacena dos certificados emitidos por la Autoridad de Certificación del Estado: uno para <strong>Autenticación</strong> y otro para <strong>Firma Digital con validez legal</strong>.
              </p>
              <div className="mt-2 text-[11px] font-mono text-emerald-300 font-bold">
                Equivalencia a firma manuscrita.
              </div>
            </GlassCard>

            <GlassCard>
              <div className="flex items-center gap-2 text-amber-400 mb-2">
                <Radio className="w-5 h-5" />
                <h4 className="text-xs font-bold font-mono uppercase">4. Canal NFC Seguro</h4>
              </div>
              <p className="text-xs text-slate-400">
                Al comunicarse por radiofrecuencia (RFID/NFC), utiliza protocolos <strong>PACE / BAC</strong> cifrando las tramas inalámbricas con <strong>AES o 3DES</strong> para impedir espionaje aéreo.
              </p>
              <div className="mt-2 text-[11px] font-mono text-amber-300 font-bold">
                Inmune a escuchas clandestinas.
              </div>
            </GlassCard>
          </div>

          {/* Interactive DNIe PDF Signing Simulator */}
          <GlassCard borderGlow="purple">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
              <div>
                <span className="text-xs font-bold font-mono uppercase text-purple-400 block mb-1">
                  Simulación Paso a Paso: Firma Digital de un Documento PDF con DNIe
                </span>
                <p className="text-xs text-slate-400">
                  Descubre por qué un archivo PDF pesado jamás ingresa físicamente al chip del DNI.
                </p>
              </div>

              <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-lg border border-slate-800 text-xs font-mono">
                {[1, 2, 3, 4].map(s => (
                  <button
                    key={s}
                    onClick={() => setDnieStep(s)}
                    className={`px-3 py-1 rounded font-bold transition-colors ${
                      dnieStep === s ? 'bg-purple-500 text-slate-950' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    Paso {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Step Content */}
            <div className="p-4 bg-slate-950 rounded-xl border border-slate-800 space-y-4 font-mono text-xs">
              {dnieStep === 1 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-purple-300 font-bold">
                    <FileText className="w-4 h-4" /> Paso 1: Cálculo del Resumen Criptográfico en la Computadora
                  </div>
                  <p className="text-slate-300">
                    El software de usuario (ej. AutoFirma o Adobe Acrobat) procesa localmente el documento <code className="text-amber-300">{dnieDocName}</code> (50 MB) y calcula su resumen SHA-256 (32 bytes).
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
                    Hash SHA-256: <span className="text-amber-400 font-bold break-all">e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855</span>
                  </div>
                  <span className="text-[11px] text-emerald-400 flex items-center gap-1.5">
                    <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                    <span>Ventaja de rendimiento: La memoria limitada del chip nunca tiene que procesar 50 MB de datos, solo 32 bytes.</span>
                  </span>
                </div>
              )}

              {dnieStep === 2 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-sky-300 font-bold">
                    <ArrowRight className="w-4 h-4" /> Paso 2: Envío del Hash al Chip por Canal APDU Seguro
                  </div>
                  <p className="text-slate-300">
                    La computadora transmite exclusivamente los 32 bytes del hash a través de un comando estándar <strong>APDU (ISO/IEC 7816)</strong> hacia el lector de tarjetas.
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-slate-400">
                    Trama APDU: <code className="text-sky-300 font-bold">00 2A 9E 9A 20 [32 Bytes del Hash SHA-256]</code>
                  </div>
                  <span className="text-[11px] text-slate-400 block">
                    Si la conexión es NFC inalámbrica, la trama viaja cifrada con AES-128 mediante el protocolo PACE.
                  </span>
                </div>
              )}

              {dnieStep === 3 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-amber-300 font-bold">
                    <Lock className="w-4 h-4" /> Paso 3: Autorización por PIN y Firma Criptográfica Interna
                  </div>
                  <p className="text-slate-300">
                    El chip solicita el PIN del ciudadano. Al validarlo, el <strong>coprocesador criptográfico por hardware</strong> toma la clave privada de firma sellada en el chip y cifra el hash:
                  </p>
                  <div className="p-2.5 bg-slate-900 rounded-lg border border-slate-800 text-amber-300 font-bold">
                    Fórmula en el chip: S = (Hash)^d mod n  [RSA de 2048/3072 bits]
                  </div>
                  <span className="text-[11px] text-rose-300 flex items-center gap-1.5 font-bold">
                    <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-rose-400" />
                    <span>Principio inviolable: La clave privada 'd' NUNCA viaja a la memoria RAM de la computadora; el cálculo se realiza dentro del chip del DNIe.</span>
                  </span>
                </div>
              )}

              {dnieStep === 4 && (
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-emerald-300 font-bold">
                    <CheckCircle2 className="w-4 h-4" /> Paso 4: Devolución de la Firma e Incrustación en el PDF
                  </div>
                  <p className="text-slate-300">
                    El DNIe devuelve los bytes resultantes de la firma digital 'S' junto con el certificado digital X.509 del ciudadano. El software los incrusta en el PDF conforme al estándar PAdES (PDF Advanced Electronic Signatures).
                  </p>
                  <div className="p-2.5 bg-emerald-950/40 rounded-lg border border-emerald-500/40 text-emerald-300">
                    Documento Oficialmente Firmado. Cualquier entidad o juez puede validar la firma con la clave pública del certificado X.509.
                  </div>
                </div>
              )}
            </div>
          </GlassCard>
        </div>
      )}

      {/* SUB-TAB 4: LABORATORIO OPENSSL CLI (PREGUNTA 4 DE EXAMEN) */}
      {subTab === 'openssl_cli' && (
        <div className="space-y-6">
          <GlassCard borderGlow="purple">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <Badge variant="purple">Pregunta 4 de Examen · Laboratorio OpenSSL CLI</Badge>
                  <Badge variant="slate">The OpenSSL Project (2024) · RFC 8017</Badge>
                </div>
                <h3 className="text-base font-bold text-slate-100 font-mono">
                  Proceso de Encriptación Asimétrica en OpenSSL y Desglose de Comandos
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  Recuerda la regla fundamental del laboratorio: <strong>la clave pública cifra y la clave privada descifra</strong>. Para visualizar texto y llaves se utiliza <code>cat</code> (mientras que <code>xxd</code> es solo para volcado hexadecimal de binarios).
                </p>
              </div>
            </div>
          </GlassCard>

          {/* 2 Detailed Command Breakdown Cards (Private & Public Key) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <GlassCard borderGlow="purple">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold font-mono uppercase text-purple-300">
                  A) Comando para Generar la Clave Privada
                </span>
                <CopyButton text="openssl genrsa -out privada.pem 2048" />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-purple-500/40 font-mono text-xs text-amber-300 font-bold mb-3">
                $ openssl genrsa -out privada.pem 2048
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-purple-400 font-bold">openssl: </span>
                  <span className="text-slate-300">Invoca la herramienta criptográfica OpenSSL en la terminal.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-purple-400 font-bold">genrsa: </span>
                  <span className="text-slate-300">Subcomando que indica la generación de una clave privada utilizando el algoritmo asimétrico RSA.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-purple-400 font-bold">-out privada.pem: </span>
                  <span className="text-slate-300">Parámetro de salida (output) que especifica el nombre del archivo en formato PEM (Base64) donde se guardará la clave privada.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-purple-400 font-bold">2048: </span>
                  <span className="text-slate-300">Longitud o tamaño de la clave en bits (estándar moderno recomendado para RSA, equivalente a 112 bits simétricos).</span>
                </div>
                <div className="p-2 bg-slate-900/80 rounded-lg border border-slate-800 text-emerald-300">
                  <span className="font-bold">Visualización intermedia: </span>
                  <code>cat privada.pem</code> (muestra en consola la llave privada generada).
                </div>
              </div>
            </GlassCard>

            <GlassCard borderGlow="emerald">
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold font-mono uppercase text-emerald-300">
                  B) Comando para Generar (Extraer) la Clave Pública
                </span>
                <CopyButton text="openssl rsa -in privada.pem -pubout -out publica.pem" />
              </div>

              <div className="p-3 bg-slate-950 rounded-xl border border-emerald-500/40 font-mono text-xs text-emerald-300 font-bold mb-3">
                $ openssl rsa -in privada.pem -pubout -out publica.pem
              </div>

              <div className="space-y-2 font-mono text-xs">
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 font-bold">openssl: </span>
                  <span className="text-slate-300">Invoca la herramienta OpenSSL.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 font-bold">rsa: </span>
                  <span className="text-slate-300">Subcomando para procesar y gestionar claves RSA existentes.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 font-bold">-in privada.pem: </span>
                  <span className="text-slate-300">Parámetro de entrada (input) que indica el archivo de la clave privada desde el cual se calculará y extraerá la clave pública.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 font-bold">-pubout: </span>
                  <span className="text-slate-300">Instrucción que ordena exportar únicamente la parte pública de la llave.</span>
                </div>
                <div className="p-2 bg-slate-950 rounded-lg border border-slate-800">
                  <span className="text-emerald-400 font-bold">-out publica.pem: </span>
                  <span className="text-slate-300">Parámetro de salida (output) con el nombre del archivo donde quedará almacenada la clave pública para compartirse.</span>
                </div>
                <div className="p-2 bg-slate-900/80 rounded-lg border border-slate-800 text-emerald-300">
                  <span className="font-bold">Visualización intermedia: </span>
                  <code>cat publica.pem</code> (muestra en consola la llave pública exportada).
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Complete 6-Stage End-to-End Pipeline */}
          <GlassCard>
            <h4 className="text-xs font-bold font-mono uppercase text-slate-200 mb-3">
              Secuencia Completa del Proceso de Encriptación y Desencriptación Asimétrica en Consola
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 font-mono text-xs">
              {[
                {
                  stage: '1. Crear archivo en texto plano',
                  cmd: 'echo "Mensaje secreto" > mensaje.txt && cat mensaje.txt',
                  desc: 'Se crea el archivo a proteger y se visualiza su contenido legible con cat.',
                },
                {
                  stage: '2. Generar clave privada RSA',
                  cmd: 'openssl genrsa -out privada.pem 2048 && cat privada.pem',
                  desc: 'Se genera primero la llave privada en formato PEM y se mantiene en secreto.',
                },
                {
                  stage: '3. Extraer clave pública',
                  cmd: 'openssl rsa -in privada.pem -pubout -out publica.pem && cat publica.pem',
                  desc: 'Se extrae la clave pública desde la privada para poder compartirla.',
                },
                {
                  stage: '4. Cifrar con clave pública',
                  cmd: 'openssl pkeyutl -encrypt -pubin -inkey publica.pem -in mensaje.txt -out mensaje_cifrado.enc',
                  desc: 'Se ejecuta -encrypt indicando -pubin y la clave pública (-inkey publica.pem).',
                },
                {
                  stage: '5. Inspeccionar binario y descifrar con privada',
                  cmd: 'openssl pkeyutl -decrypt -inkey privada.pem -in mensaje_cifrado.enc -out mensaje_descifrado.txt',
                  desc: 'El cifrado binario puede verse en hex con xxd. Luego el receptor descifra (-decrypt) con su clave privada.',
                },
                {
                  stage: '6. Visualizar texto recuperado',
                  cmd: 'cat mensaje_descifrado.txt',
                  desc: 'Con el comando cat se comprueba que el archivo descifrado es legible e idéntico al original.',
                },
              ].map((st, i) => (
                <div key={i} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex flex-col justify-between gap-2">
                  <div>
                    <span className="text-purple-400 font-bold block mb-1">{st.stage}</span>
                    <code className="text-[11px] text-amber-300 block bg-slate-900 p-2 rounded border border-slate-800 break-all">
                      $ {st.cmd}
                    </code>
                  </div>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{st.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      )}
    </div>
  );
};