import React, { useState } from 'react';
import { GlassCard } from '../common/GlassCard';
import { Badge } from '../common/Badge';
import {
  simulateTlsHandshake,
  CertificateValidationType,
  SSL_TLS_SUBPROTOCOLS,
  CANONICAL_8_HANDSHAKE_STEPS,
  WIRESHARK_LAB_FLOW_PACKETS,
  NETWORK_PORTS_COMPARISON,
  SSL_TLS_ATTACKS_CATALOG,
} from '../../crypto/tlsHandshake';
import {
  Globe,
  ArrowDown,
  Layers,
  FileCheck,
  Terminal,
  Activity,
  Network,
} from 'lucide-react';

export const TlsPkiExplorer: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'handshake8' | 'wireshark' | 'certificates' | 'attacks'>('handshake8');

  // Canonical 8-Step Handshake State
  const [selectedStep8, setSelectedStep8] = useState<number>(4);

  // Wireshark Flow Graph State
  const [selectedPacketNo, setSelectedPacketNo] = useState<number>(19);

  // PKI State
  const [domain] = useState('banco-seguro.com.pe');
  const [validationType, setValidationType] = useState<CertificateValidationType>('EV');
  const [selectedCertIndex, setSelectedCertIndex] = useState<number>(2);

  // Attacks Filter State
  const [attackGroupFilter, setAttackGroupFilter] = useState<'Todos' | 'Pasivo' | 'Activo'>('Todos');

  const session = simulateTlsHandshake(domain, validationType, 'TLS 1.2');
  const selectedCert = session.certificateChain[selectedCertIndex] || session.certificateChain[2];
  const currentStep8 = CANONICAL_8_HANDSHAKE_STEPS.find(s => s.stepNumber === selectedStep8) || CANONICAL_8_HANDSHAKE_STEPS[0];
  const currentPacket = WIRESHARK_LAB_FLOW_PACKETS.find(p => p.packetNo === selectedPacketNo) || WIRESHARK_LAB_FLOW_PACKETS[3];

  const filteredAttacks = SSL_TLS_ATTACKS_CATALOG.filter(
    a => attackGroupFilter === 'Todos' || a.group === attackGroupFilter
  );

  return (
    <div className="space-y-6 max-w-7xl mx-auto">
      {/* Header Banner */}
      <GlassCard borderGlow="sky">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div>
            <div className="flex flex-wrap items-center gap-2 mb-1">
              <Badge variant="sky">Semana S15-S16 · Protocolos SSL/TLS, PKI y Auditoría de Red</Badge>
              <Badge variant="slate">Polanía Tovar (2024) · RFC 5246 (TLS 1.2) · RFC 8446 (TLS 1.3) · RFC 5280</Badge>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-100 flex items-center gap-2">
              <Globe className="w-6 h-6 text-sky-400" />
              Protocolo Handshake (8 Pasos), Wireshark (Puerto 443), Certificados y Ataques SSL/TLS
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-4xl">
              Módulo integral alineado con el artículo académico y el laboratorio de clase: explora los 8 pasos del Handshake (asimetría vs simetría), la gráfica de flujo en Wireshark sobre el puerto 443, los niveles DV/OV/EV, puertos seguros vs inseguros y los ataques pasivos y activos.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 bg-slate-950/80 p-1.5 rounded-xl border border-slate-800">
            <button
              onClick={() => setActiveTab('handshake8')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'handshake8' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              1. Handshake (8 Pasos)
            </button>
            <button
              onClick={() => setActiveTab('wireshark')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'wireshark' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              2. Wireshark (Puerto 443)
            </button>
            <button
              onClick={() => setActiveTab('certificates')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'certificates' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              3. Certificados & Puertos
            </button>
            <button
              onClick={() => setActiveTab('attacks')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                activeTab === 'attacks' ? 'bg-sky-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              4. Ataques SSL/TLS
            </button>
          </div>
        </div>
      </GlassCard>

      {/* ── SUB-TAB 1: LOS 8 PASOS FORMALES DEL HANDSHAKE Y 4 SUBPROTOCOLOS ── */}
      {activeTab === 'handshake8' && (
        <div className="space-y-6">
          {/* 4 Subprotocols Overview */}
          <GlassCard>
            <div className="flex items-center justify-between flex-wrap gap-2 mb-3">
              <h3 className="text-xs font-bold font-mono uppercase text-sky-400 flex items-center gap-2">
                <Layers className="w-4 h-4" />
                Los 4 Subprotocolos de la Pila SSL/TLS (Polanía Tovar, 2024, págs. 30–32)
              </h3>
              <Badge variant="slate">Importante: Cipher Spec es un subprotocolo, no un cifrado simétrico</Badge>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 font-mono text-xs">
              {SSL_TLS_SUBPROTOCOLS.map(sub => (
                <div key={sub.id} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sky-300 font-bold">{sub.number}. {sub.name.split(' (')[0]}</span>
                      <span className="text-[10px] text-slate-500">{sub.pdfPage}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 leading-relaxed">{sub.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* 8-Step Interactive Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left Column: 8 Steps List */}
            <div className="lg:col-span-5 space-y-2">
              <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-1">
                <span className="font-bold uppercase text-slate-200">Secuencia Predefinida (8 Pasos)</span>
                <span>Págs. 31–32 del PDF</span>
              </div>

              {CANONICAL_8_HANDSHAKE_STEPS.map(step => {
                const isSelected = step.stepNumber === selectedStep8;
                const isAsym = step.cryptoType === 'Criptografia Asimetrica';
                const isSym = step.cryptoType === 'Criptografia Simetrica';

                return (
                  <button
                    key={step.stepNumber}
                    onClick={() => setSelectedStep8(step.stepNumber)}
                    className={`w-full text-left p-3 rounded-xl border font-mono transition-all flex items-center justify-between gap-2 ${
                      isSelected
                        ? 'bg-slate-900 border-sky-500/70 shadow-md shadow-sky-500/10'
                        : 'bg-slate-950/70 border-slate-800 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`w-6 h-6 rounded-lg text-xs font-bold flex items-center justify-center flex-shrink-0 ${
                          isSelected ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-300'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-100 truncate">{step.title}</div>
                        <div className="text-[10px] text-slate-400 truncate">{step.direction}</div>
                      </div>
                    </div>

                    <Badge variant={isAsym ? 'purple' : isSym ? 'emerald' : 'slate'} size="sm">
                      {isAsym ? 'Asimétrica' : isSym ? 'Simétrica' : step.stepNumber <= 2 ? 'CipherSuite' : 'Cierre'}
                    </Badge>
                  </button>
                );
              })}
            </div>

            {/* Right Column: Active Step Detail & Literal Exam Answer */}
            <div className="lg:col-span-7 space-y-4">
              <GlassCard borderGlow="sky">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-slate-800">
                  <div>
                    <span className="text-[11px] font-mono text-sky-400 uppercase font-bold block">
                      {currentStep8.pdfPage}
                    </span>
                    <h3 className="text-base font-bold text-slate-100 font-mono">{currentStep8.title}</h3>
                  </div>
                  <Badge
                    variant={
                      currentStep8.cryptoType === 'Criptografia Asimetrica'
                        ? 'purple'
                        : currentStep8.cryptoType === 'Criptografia Simetrica'
                        ? 'emerald'
                        : 'sky'
                    }
                  >
                    {currentStep8.cryptoType}
                  </Badge>
                </div>

                <div className="space-y-3 font-mono text-xs">
                  <div className="p-3 bg-slate-950 rounded-xl border border-amber-500/30">
                    <span className="text-[10px] font-bold text-amber-400 uppercase block mb-1">
                      Cita Literal del Artículo (Polanía Tovar, 2024):
                    </span>
                    <p className="text-slate-200 leading-relaxed">&ldquo;{currentStep8.pdfQuote}&rdquo;</p>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] font-bold text-sky-400 uppercase block mb-1">
                      Análisis Criptográfico (Simetría vs Asimetría y CipherSuite):
                    </span>
                    <p className="text-slate-300 leading-relaxed">{currentStep8.technicalExplanation}</p>
                  </div>

                  <div className="p-2.5 bg-slate-950/70 rounded-lg border border-slate-800 flex items-center justify-between">
                    <span className="text-slate-500">Trama equivalente en Wireshark:</span>
                    <code className="text-emerald-300 font-bold">{currentStep8.wiresharkFilterPacket}</code>
                  </div>
                </div>
              </GlassCard>

              {/* Summary Box of Where Asymmetric & Symmetric Happen */}
              <GlassCard borderGlow="emerald">
                <div className="flex items-center justify-between mb-2">
                  <h4 className="text-xs font-bold font-mono uppercase text-emerald-400">
                    Resumen Directo para Examen: ¿Dónde ocurre cada tipo de criptografía?
                  </h4>
                </div>
                <div className="space-y-2 font-mono text-xs text-slate-300">
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-sky-400 font-bold">Pasos 1 y 2 (Negociación del CipherSuite): </span>
                    El conjunto de cifrado se determina dinámicamente al iniciar la conexión y especifica autenticación, intercambio de claves, hash y MAC (pág. 33).
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-purple-500/30">
                    <span className="text-purple-400 font-bold">Pasos 3, 4 y 6 (Criptografía Asimétrica): </span>
                    En los pasos 3 y 6 para verificar certificados digitales mediante la clave pública; y en el paso 4 donde el cliente cifra el byte aleatorio con la clave pública del servidor y el servidor lo descifra con su clave privada (pág. 31 y 34).
                  </div>
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-emerald-500/30">
                    <span className="text-emerald-400 font-bold">Paso 7 y Sesión Posterior (Criptografía Simétrica): </span>
                    En el paso 7 (&ldquo;cliente finalizado&rdquo; cifrado con la clave secreta generada antes, pág. 31) y, tras activarse el subprotocolo <strong>Cipher Spec</strong>, en todos los mensajes de la sesión entre cliente y servidor (pág. 32).
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 2: EVIDENCIA EN TIEMPO REAL CON WIRESHARK (PUERTO 443 & FLOW GRAPH) ── */}
      {activeTab === 'wireshark' && (
        <div className="space-y-6">
          {/* 6-Step Procedure Card */}
          <GlassCard borderGlow="amber">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-3">
              <div>
                <Badge variant="amber">Pregunta 1.2 de Examen · Procedimiento de Laboratorio</Badge>
                <h3 className="text-sm sm:text-base font-bold text-slate-100 font-mono mt-1">
                  ¿Qué hacer para evidenciar el protocolo Handshake en tiempo real, puertos y comunicación?
                </h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-2.5 font-mono text-xs">
              {[
                { step: 1, title: 'Capturar Tráfico', desc: 'Abrir Wireshark y capturar en tiempo real al entrar a un sitio HTTPS (conexión TCP + sesión TLS directa, pág. 30).' },
                { step: 2, title: 'Filtrar por TLS', desc: 'Escribir "tls" en la barra de filtros de visualización para aislar el protocolo criptográfico.' },
                { step: 3, title: 'Gráfica de Flujo', desc: 'Ir al menú Estadísticas -> Gráfica de flujo (Statistics -> Flow Graph).' },
                { step: 4, title: 'Puerto 443', desc: 'Evidenciar el puerto 443 del servidor HTTPS, desde donde regresa el Server Hello hacia el cliente.' },
                { step: 5, title: 'Fase de Transición', desc: 'Señalar el paquete Client Key Exchange + Change Cipher Spec + Encrypted Handshake Message (activa el cifrado).' },
                { step: 6, title: 'Inspeccionar TLS', desc: 'Abrir la capa Transport Layer Security para mostrar el contenido (Handshake), clave pública y versión (TLS 1.2).' },
              ].map(item => (
                <div key={item.step} className="p-3 bg-slate-950 rounded-xl border border-slate-800 flex flex-col gap-1">
                  <span className="text-amber-400 font-bold">Paso {item.step}: {item.title}</span>
                  <p className="text-[11px] text-slate-400 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </GlassCard>

          {/* Interactive Wireshark Flow Graph & Packet Inspector */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Left: Flow Graph Diagram */}
            <div className="lg:col-span-7">
              <GlassCard borderGlow="sky">
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800 font-mono text-xs">
                  <span className="font-bold text-sky-400 flex items-center gap-1.5">
                    <Activity className="w-4 h-4" />
                    Wireshark · Statistics -&gt; Flow Graph (Filtro activo: tls)
                  </span>
                  <Badge variant="emerald">Servidor HTTPS: Puerto 443</Badge>
                </div>

                <div className="space-y-2.5 font-mono text-xs">
                  {WIRESHARK_LAB_FLOW_PACKETS.map(pkt => {
                    const isSelected = pkt.packetNo === selectedPacketNo;
                    const isClientToServer = pkt.destPort === 443;

                    return (
                      <div
                        key={pkt.packetNo}
                        onClick={() => setSelectedPacketNo(pkt.packetNo)}
                        className={`p-3 rounded-xl border cursor-pointer transition-all ${
                          pkt.isCriticalActivation
                            ? isSelected
                              ? 'bg-amber-950/40 border-amber-400 shadow-lg shadow-amber-500/10'
                              : 'bg-amber-950/20 border-amber-500/50 hover:border-amber-400'
                            : isSelected
                            ? 'bg-slate-900 border-sky-500 shadow-md'
                            : 'bg-slate-950/80 border-slate-800 hover:border-slate-700'
                        }`}
                      >
                        <div className="flex items-center justify-between text-[10px] text-slate-400 mb-1">
                          <span>Paquete #{pkt.packetNo} · t = {pkt.timeOffset}</span>
                          <span className={pkt.isCriticalActivation ? 'text-amber-300 font-bold' : 'text-sky-300'}>
                            {pkt.cryptoPhase}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 my-1">
                          <span className="text-[11px] text-slate-300">
                            Cliente:{pkt.sourcePort === 443 ? pkt.destPort : pkt.sourcePort}
                          </span>
                          <div className="flex-1 flex items-center justify-center gap-1 text-xs font-bold">
                            {isClientToServer ? (
                              <span className="text-sky-400">───────►</span>
                            ) : (
                              <span className="text-emerald-400">◄───────</span>
                            )}
                          </div>
                          <span className="text-[11px] text-amber-300 font-bold">
                            Servidor:443 (HTTPS)
                          </span>
                        </div>

                        <div className={`text-xs font-bold mt-1 ${pkt.isCriticalActivation ? 'text-amber-300' : 'text-slate-100'}`}>
                          {pkt.messageType}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </GlassCard>
            </div>

            {/* Right: Wireshark Transport Layer Security Inspector */}
            <div className="lg:col-span-5 space-y-4">
              <GlassCard borderGlow={currentPacket.isCriticalActivation ? 'amber' : 'sky'}>
                <div className="flex items-center justify-between mb-3 pb-2 border-b border-slate-800">
                  <div className="flex items-center gap-2">
                    <Terminal className="w-4 h-4 text-sky-400" />
                    <h4 className="text-xs font-bold font-mono uppercase text-slate-100">
                      Inspector de Paquete Wireshark (#{currentPacket.packetNo})
                    </h4>
                  </div>
                  <Badge variant={currentPacket.isCriticalActivation ? 'amber' : 'sky'}>
                    {currentPacket.protocol}
                  </Badge>
                </div>

                <div className="space-y-2.5 font-mono text-xs">
                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <div className="text-slate-500 text-[10px]">Transmission Control Protocol (TCP):</div>
                    <div className="text-slate-200 mt-0.5">
                      Src Port: <span className="text-amber-300 font-bold">{currentPacket.sourcePort}</span> &rarr; Dst Port:{' '}
                      <span className="text-emerald-300 font-bold">{currentPacket.destPort}</span>
                    </div>
                  </div>

                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <div className="text-sky-400 font-bold text-[11px]">
                      &gt; Transport Layer Security ({currentPacket.protocol} Record Layer)
                    </div>
                    <div className="pl-3 text-slate-300 space-y-0.5 text-[11px]">
                      <div>Content Type: <span className="text-amber-300">{currentPacket.contentType}</span></div>
                      <div>Version: <span className="text-emerald-300 font-bold">TLS 1.2 (0x0303)</span></div>
                      <div>Handshake Message: <span className="text-sky-300 font-bold">{currentPacket.messageType}</span></div>
                    </div>
                  </div>

                  <div className="p-3 bg-slate-950 rounded-xl border border-slate-800">
                    <span className="text-[10px] font-bold text-slate-400 uppercase block mb-1">
                      Explicación de Laboratorio:
                    </span>
                    <p className="text-slate-200 leading-relaxed">{currentPacket.details}</p>
                  </div>

                  {currentPacket.isCriticalActivation && (
                    <div className="p-3 bg-amber-500/10 rounded-xl border border-amber-500/40 text-amber-200">
                      <span className="font-bold text-amber-300 block mb-1">
                        Pregunta Clave de Examen: ¿En qué momento se activa el cifrado?
                      </span>
                      Se activa exactamente en este paquete (<strong>Client Key Exchange, Change Cipher Spec, Encrypted Handshake Message</strong>): es la fase de transición crítica en TLS 1.2 donde se calculan las claves de sesión maestras y se activa el cifrado simétrico. Todos los paquetes posteriores son <strong>Application Data</strong> cifrados.
                    </div>
                  )}
                </div>
              </GlassCard>
            </div>
          </div>
        </div>
      )}

      {/* ── SUB-TAB 3: CERTIFICADOS X.509 (DV/OV/EV) Y PUERTOS SEGUROS VS INSEGUROS ── */}
      {activeTab === 'certificates' && (
        <div className="space-y-6">
          {/* Fundamental Rule Banner */}
          <GlassCard borderGlow="amber">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-xs">
              <div>
                <span className="text-amber-400 font-bold uppercase block mb-1">
                  Distinción Técnica de Clase: Protocolo TLS vs Certificado Digital X.509
                </span>
                <p className="text-slate-300 leading-relaxed">
                  <strong>Los certificados NO cifran por sí mismos; quien cifra es el protocolo TLS.</strong> El certificado digital (estándar X.509, coloquialmente llamado certificado TLS/SSL) es el contenedor firmado por una Autoridad de Certificación (CA) que valida la identidad del servidor y transporta su <strong>clave pública</strong>. El protocolo TLS utiliza esa clave pública para las operaciones asimétricas del Handshake y luego cifra los datos con criptografía simétrica.
                </p>
              </div>
              <Badge variant="amber">Jerarquía de Validez: EV &gt; OV &gt; DV</Badge>
            </div>
          </GlassCard>

          {/* Validation Level Selector (DV, OV, EV) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <GlassCard
              hoverEffect
              borderGlow={validationType === 'DV' ? 'sky' : 'none'}
              className="cursor-pointer"
            >
              <div onClick={() => setValidationType('DV')} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold font-mono text-sm text-slate-100">1. DV (Domain Validation)</span>
                  <Badge variant="sky">Validación de Dominio</Badge>
                </div>
                <p className="text-xs text-slate-400">
                  Según el PDF (pág. 39), solo requiere que la parte solicitante demuestre autoridad sobre el dominio (alojar contenido en el sitio web o acceder a una dirección de correo asociada al dominio).
                </p>
                <div className="text-[11px] font-mono text-slate-500">
                  Confianza de identidad: Básica · Asignación: Cualquier titular de dominio.
                </div>
              </div>
            </GlassCard>

            <GlassCard
              hoverEffect
              borderGlow={validationType === 'OV' ? 'emerald' : 'none'}
              className="cursor-pointer"
            >
              <div onClick={() => setValidationType('OV')} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold font-mono text-sm text-slate-100">2. OV (Organization Validation)</span>
                  <Badge variant="emerald">Validación de Organización</Badge>
                </div>
                <p className="text-xs text-slate-400">
                  Según el PDF (pág. 39), requiere que la Autoridad de Certificación (CA) emisora verifique legalmente a la organización solicitante además del control del dominio.
                </p>
                <div className="text-[11px] font-mono text-slate-500">
                  Confianza de identidad: Media/Corporativa · Asignación: Empresas y entidades legales.
                </div>
              </div>
            </GlassCard>

            <GlassCard
              hoverEffect
              borderGlow={validationType === 'EV' ? 'amber' : 'none'}
              className="cursor-pointer"
            >
              <div onClick={() => setValidationType('EV')} className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-bold font-mono text-sm text-slate-100">3. EV (Extended Validation)</span>
                  <Badge variant="amber">Mayor Validez de Identidad</Badge>
                </div>
                <p className="text-xs text-slate-400">
                  Según el PDF (pág. 39), requiere que la CA siga una guía extensa para verificar la entidad solicitante; por consiguiente, reduce de forma significativa los ataques de phishing.
                </p>
                <div className="text-[11px] font-mono text-slate-500">
                  Confianza de identidad: Máxima · Asignación: Bancos, finanzas y gobierno.
                </div>
              </div>
            </GlassCard>
          </div>

          {/* Chain of Trust & Inspector Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            <div className="lg:col-span-5 space-y-3">
              <h3 className="text-xs font-bold font-mono uppercase text-slate-300">
                Cadena de Confianza PKI (Pág. 38 del PDF)
              </h3>
              {session.certificateChain.map((cert, idx) => {
                const isSelected = selectedCertIndex === idx;
                const isRoot = cert.type === 'Root_CA';
                const isIntermediate = cert.type === 'Intermediate_CA';

                return (
                  <div key={cert.id} className="relative">
                    <button
                      onClick={() => setSelectedCertIndex(idx)}
                      className={`w-full text-left p-3.5 rounded-xl border transition-all ${
                        isSelected
                          ? 'bg-slate-900 border-sky-500/60 shadow-lg shadow-sky-500/10'
                          : 'bg-slate-950/60 border-slate-800 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-mono text-slate-400 uppercase font-bold">
                          {isRoot ? '1. CA Raíz (Almacén de Confianza del SO)' : isIntermediate ? '2. CA Intermedia Emisora' : '3. Certificado X.509 del Servidor'}
                        </span>
                        <Badge variant={isRoot ? 'purple' : isIntermediate ? 'sky' : 'emerald'}>
                          {cert.publicKeyAlgorithm}
                        </Badge>
                      </div>
                      <div className="text-xs font-bold text-slate-100 truncate">{cert.commonName}</div>
                      <div className="text-[11px] text-slate-400 truncate mt-0.5">{cert.organization}</div>
                    </button>
                    {idx < session.certificateChain.length - 1 && (
                      <div className="flex justify-center my-1">
                        <ArrowDown className="w-4 h-4 text-slate-600" />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <GlassCard borderGlow="sky">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <FileCheck className="w-5 h-5 text-sky-400" />
                    <h3 className="text-sm font-bold text-slate-100 font-mono uppercase">
                      Inspector de Certificado X.509 ({selectedCert.validationLevel})
                    </h3>
                  </div>
                  <Badge variant="sky">{selectedCert.type}</Badge>
                </div>

                <div className="space-y-2.5 font-mono text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-slate-500">Nombre DNS (CN):</span>
                    <span className="sm:col-span-2 text-slate-200 font-bold break-all">{selectedCert.commonName}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-slate-500">Organización (O):</span>
                    <span className="sm:col-span-2 text-amber-300 break-words">{selectedCert.organization}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-slate-500">CA Emisora:</span>
                    <span className="sm:col-span-2 text-slate-300 break-words">{selectedCert.issuerCN}</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-slate-500">Clave Pública:</span>
                    <span className="sm:col-span-2 text-sky-300 font-bold">{selectedCert.publicKeyAlgorithm} ({selectedCert.keyLengthBits} bits)</span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-1 sm:gap-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800">
                    <span className="text-slate-500">Firma de la CA:</span>
                    <span className="sm:col-span-2 text-purple-300">{selectedCert.signatureAlgorithm}</span>
                  </div>
                </div>
              </GlassCard>
            </div>
          </div>

          {/* Complete Table of Insecure vs Secure Ports */}
          <GlassCard>
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="text-sm font-bold text-slate-100 font-mono uppercase flex items-center gap-2">
                  <Network className="w-4 h-4 text-sky-400" />
                  Puertos Identificados en las Comunicaciones: Inseguros (Texto Plano) vs Seguros (Cifrados)
                </h3>
                <p className="text-xs text-slate-400 font-mono mt-0.5">
                  Categorías IANA (65,535 puertos): Bien Conocidos (0–1023), Registrados (1024–49151) y Dinámicos/Efímeros (49152–65535)
                </p>
              </div>
              <Badge variant="emerald">Puerto 80 (HTTP) vs Puerto 443 (HTTPS)</Badge>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-mono">
                <thead className="bg-slate-950 text-slate-400 uppercase text-[10px] border-b border-slate-800">
                  <tr>
                    <th className="p-3">Puerto Inseguro</th>
                    <th className="p-3">Protocolo</th>
                    <th className="p-3">Riesgo en la Comunicación</th>
                    <th className="p-3">Puerto Seguro</th>
                    <th className="p-3">Alternativa Cifrada</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/70">
                  {NETWORK_PORTS_COMPARISON.map(row => (
                    <tr key={row.insecurePort} className="hover:bg-slate-900/50">
                      <td className="p-3 font-bold text-rose-400">Puerto {row.insecurePort}</td>
                      <td className="p-3 text-slate-200 font-bold">{row.insecureProtocol}</td>
                      <td className="p-3 text-slate-400">{row.riskDescription}</td>
                      <td className="p-3 font-bold text-emerald-400">Puerto {row.securePort}</td>
                      <td className="p-3 text-emerald-300 font-bold">{row.secureProtocol}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </GlassCard>
        </div>
      )}

      {/* ── SUB-TAB 4: ATAQUES A LA CRIPTOGRAFÍA Y PROTOCOLOS SSL/TLS (PREGUNTA 3) ── */}
      {activeTab === 'attacks' && (
        <div className="space-y-6">
          <GlassCard borderGlow="rose">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <Badge variant="rose">Pregunta 3 de Examen · Polanía Tovar (2024, págs. 39–44)</Badge>
                <h3 className="text-base font-bold text-slate-100 font-mono mt-1">
                  Taxonomía de Ataques a la Criptografía y Protocolos TLS y SSL: Pasivos y Activos
                </h3>
                <p className="text-xs text-slate-400 mt-0.5">
                  El artículo divide los ataques en dos grandes grupos: <strong>Pasivos</strong> (espiar conexiones sin modificarlas) y <strong>Activos</strong> (cambiar mensajes y suplantar al servidor o cliente).
                </p>
              </div>

              <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 text-xs font-mono">
                {(['Todos', 'Pasivo', 'Activo'] as const).map(grp => (
                  <button
                    key={grp}
                    onClick={() => setAttackGroupFilter(grp)}
                    className={`px-3 py-1.5 rounded-lg transition-all ${
                      attackGroupFilter === grp ? 'bg-rose-500 text-slate-950 font-bold' : 'text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    {grp}
                  </button>
                ))}
              </div>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredAttacks.map(att => (
              <GlassCard
                key={att.id}
                borderGlow={att.group === 'Pasivo' ? 'amber' : 'rose'}
                className="flex flex-col justify-between"
              >
                <div className="space-y-2.5 font-mono text-xs">
                  <div className="flex items-center justify-between gap-2">
                    <Badge variant={att.group === 'Pasivo' ? 'amber' : 'rose'}>
                      Ataque {att.group}
                    </Badge>
                    <span className="text-[10px] text-slate-400">{att.pdfPage} · {att.pdfSection}</span>
                  </div>

                  <h4 className="text-sm font-bold text-slate-100">{att.name}</h4>

                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] text-sky-400 font-bold uppercase block">Mecanismo según el PDF:</span>
                    <p className="text-slate-300 leading-relaxed">{att.mechanism}</p>
                  </div>

                  <div className="p-2.5 bg-slate-950 rounded-lg border border-slate-800 space-y-1">
                    <span className="text-[10px] text-rose-400 font-bold uppercase block">Consecuencia / Impacto:</span>
                    <p className="text-slate-400 leading-relaxed">{att.impact}</p>
                  </div>
                </div>

                <div className="mt-3 pt-2.5 border-t border-slate-800 font-mono text-[11px] text-emerald-300">
                  <span className="font-bold text-emerald-400">Defensa / Mitigación: </span>
                  {att.mitigation}
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
