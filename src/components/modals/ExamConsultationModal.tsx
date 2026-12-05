import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  X,
  Zap,
  Copy,
  Check,
  Lightbulb,
  Layers,
  Database,
  Cpu,
  Terminal,
  Network,
  RotateCw,
  ExternalLink,
  ChevronRight,
  Sparkles,
  Globe,
  FileSignature,
  AlertTriangle,
  Microscope,
  Shield,
} from 'lucide-react';
import { KNOWLEDGE_BASE_QA, QAItem, QACategory } from '../../crypto/knowledgeBase';
import { ENCYCLOPEDIA_ARTICLES } from '../../data/encyclopedia.data';
import { CipherToolId } from '../tabs/InteractiveLabTab';
import { useClipboard } from '../../hooks';

interface ExamConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigateToEncyclopedia?: (articleId?: string) => void;
  onNavigateToLabTool?: (toolId: CipherToolId) => void;
}

interface QuickExamPrompt {
  label: string;
  query: string;
  category: QACategory;
  icon: React.ComponentType<{ className?: string }>;
  badge?: string;
}

const FREQUENT_EXAM_PROMPTS: QuickExamPrompt[] = [
  {
    label: 'Pregunta 1 Examen: Handshake (8 Pasos) y Wireshark 443',
    query: 'Pregunta 1 Examen Handshake 8 Pasos Wireshark 443',
    category: 'cifrado_moderno',
    icon: Globe,
    badge: 'Examen P1',
  },
  {
    label: 'Pregunta 2 Examen: Firma Digital y Claves Asimétricas',
    query: 'Pregunta 2 Examen Firma Digital Clave Pública Privada',
    category: 'asimetrico',
    icon: FileSignature,
    badge: 'Examen P2',
  },
  {
    label: 'Pregunta 3 Examen: Ataques SSL/TLS (Pasivos y Activos)',
    query: 'Pregunta 3 Examen Ataques Pasivos Activos MITM CBC FREAK',
    category: 'cifrado_moderno',
    icon: AlertTriangle,
    badge: 'Examen P3',
  },
  {
    label: 'Pregunta 4 Examen: Proceso y Comandos OpenSSL Asimétrico',
    query: 'Pregunta 4 Examen OpenSSL genrsa pubout pkeyutl',
    category: 'herramientas_lab',
    icon: Terminal,
    badge: 'Examen P4',
  },
  {
    label: 'Casuística OpenSSL: Archivo prueba.txt con un punto (.)',
    query: 'Casuística Examen prueba.txt openssl dgst -sha256',
    category: 'herramientas_lab',
    icon: Terminal,
    badge: 'Casuística',
  },
  {
    label: 'Caso Netflix: Arquitectura, Clave-Valor, Cassandra y EVCache',
    query: 'Caso Netflix Apache Cassandra EVCache Clave-Valor Tablas Hash',
    category: 'hashes',
    icon: Database,
    badge: 'Exposición',
  },
  {
    label: 'Puertos Seguros (443/22) vs Inseguros (80/21/23) y DV/OV/EV',
    query: 'Puertos Puerto 80 Puerto 443 Certificado X.509 DV OV EV',
    category: 'cifrado_moderno',
    icon: Network,
    badge: 'Red & PKI',
  },
  {
    label: 'Criptografía Simétrica: DES, 3DES y AES (Rondas y Cajas S)',
    query: 'DES 56 bits 3DES Sweet32 AES 128 SubBytes MixColumns',
    category: 'simetrico',
    icon: Layers,
    badge: 'Simétrico',
  },
  {
    label: 'DNI Electrónico (Chip, PIN, Biometría, PDF y AES/3DES)',
    query: 'DNI electrónico chip PIN biometría firma PDF AES 3DES',
    category: 'distribuidos_dnie',
    icon: Cpu,
    badge: 'DNIe',
  },
  {
    label: 'Fuerza Bruta, Diccionarios y Longitud Exponencial 2^k',
    query: 'fuerza bruta diccionarios Hashcat longitud clave exponencial',
    category: 'fuerza_bruta',
    icon: RotateCw,
    badge: 'Seguridad',
  },
  {
    label: 'NTP-ISO/IEC 27001 Control A.8.24: Ciclo de Vida de Claves y HSM',
    query: 'Control A.8.24 ISO 27001 CCN-STIC 825 Ciclo de Vida HSM FIPS 140-3',
    category: 'fundamentos',
    icon: Shield,
    badge: 'ISO 27001',
  },
  {
    label: 'RENIEC ReFirma PDF, DNIe y Ley N° 27269 (IOFE e INDECOPI)',
    query: 'RENIEC ReFirma PDF DNIe IOFE Ley 27269 INDECOPI PAdES TSA',
    category: 'asimetrico',
    icon: FileSignature,
    badge: 'Firma Digital',
  },
  {
    label: 'Ciberdelincuencia en Perú: Ley N° 30096, Defensoría y Res. SBS 504-2021',
    query: 'Ley 30096 Defensoría del Pueblo Informe 001-2023 SBS 504-2021 Fraude',
    category: 'fundamentos',
    icon: AlertTriangle,
    badge: 'Ley 30096',
  },
  {
    label: 'Colisión SHAttered en SHA-1 y Criterio de Avalancha (SAC) en SHA-256',
    query: 'SHAttered SHA-1 Colisión SAC SHA-256 Grover Postcuántica',
    category: 'hashes',
    icon: Database,
    badge: 'Hash & SAC',
  },
  {
    label: 'Cifrado Bancario, Tokenización, Defensa en Profundidad (5 capas) y Yape',
    query: 'Cifrado Bancario Inutilidad del Dato Robado CVV Tokenización Defensa en Profundidad DLP Yape',
    category: 'cifrado_moderno',
    icon: Shield,
    badge: 'Semana 16',
  },
  {
    label: 'D.S. 016-2024-JUS (Arts. 46-52), Envelope Encryption (AES-GCM) y Fortinet',
    query: 'D.S. 016-2024-JUS Ley 29733 Envelope Encryption Fortinet FIPS 140-3 MINSA SIHCE',
    category: 'fundamentos',
    icon: Layers,
    badge: 'Exposición',
  },
  {
    label: 'CCN-STIC 807, Soportes (USB/Cintas), Nube y Cifrado de Disco (Refuerzo R1)',
    query: 'CCN-STIC 807 Medios Extraíbles Transporte de Soportes Refuerzo R1 Cifrado de Disco Retención',
    category: 'fundamentos',
    icon: Shield,
    badge: 'CCN 807 / R1',
  },
  {
    label: 'Sellos de Tiempo, Sincronización de Relojes y Algoritmo de Berkeley (Caso Práctico)',
    query: 'Algoritmo de Berkeley Sincronización de Relojes Sellos de Tiempo Tolerancia a Fallos Umbrales',
    category: 'distribuidos_dnie',
    icon: Network,
    badge: 'Berkeley',
  },
  {
    label: 'Criptografía en Perú: Firma Digital (IOFE, DNIe 4 años/PIN 6 dígitos) vs Imagen Escaneada',
    query: 'Firma Electrónica Simple Imagen Escaneada Ley 27269 D.S. 052-2008-PCM 4 años 6 dígitos',
    category: 'asimetrico',
    icon: FileSignature,
    badge: 'Firma Perú',
  },
  {
    label: 'Contraseñas Cifradas (SAM, /etc/shadow, DPAPI, Keychain) y 3 Estados (Tránsito, Reposo, Uso)',
    query: 'SAM DPAPI Keychain /etc/shadow Gestores de Contraseñas BitLocker TDE En Proceso En Uso',
    category: 'fundamentos',
    icon: Shield,
    badge: '3 Estados / SO',
  },
  {
    label: 'Los 5 Pilares: Confidencialidad, Disponibilidad, Integridad, No Repudio y Validación',
    query: '5 Pilares Confidencialidad Disponibilidad Integridad No Repudio Validación Autenticación',
    category: 'fundamentos',
    icon: Shield,
    badge: '5 Pilares',
  },
  {
    label: 'Autenticación en Mesa de Partes Virtual RENIEC (ID Perú, DNIe PKCS#11 y Biometría Facial)',
    query: 'Mesa de Partes Virtual RENIEC ID Perú ID GOB.PE D.L. 1412 Biometría Facial Prueba de Vida',
    category: 'distribuidos_dnie',
    icon: Cpu,
    badge: 'MPV RENIEC',
  },
  {
    label: 'Sustitución, Cifradores (César, Vigenère, Playfair, Hill) y Criptoanálisis (Kasiski y Friedman)',
    query: 'Sustitución Cifradores por Sustitución Criptoanálisis Test de Kasiski Índice de Friedman',
    category: 'criptoanalisis',
    icon: Microscope,
    badge: 'Criptoanálisis',
  },
  {
    label: 'Kleopatra (Gpg4win / OpenPGP RFC 4880): Subclaves, Fingerprint, Web of Trust y Sign/Encrypt',
    query: 'Kleopatra Gpg4win OpenPGP RFC 4880 Fingerprint Web of Trust S2K Revocación',
    category: 'asimetrico',
    icon: Terminal,
    badge: 'Kleopatra',
  },
  {
    label: 'Protocolo Handshake Profundo: 4 Subprotocolos y Comparativa TLS 1.2 (2-RTT) vs TLS 1.3 (1-RTT)',
    query: 'Protocolo Handshake TLS 1.2 TLS 1.3 RFC 8446 HKDF PFS ECDHE CertificateVerify',
    category: 'cifrado_moderno',
    icon: Globe,
    badge: 'Handshake',
  },
];

export const ExamConsultationModal: React.FC<ExamConsultationModalProps> = ({
  isOpen,
  onClose,
  onNavigateToEncyclopedia,
  onNavigateToLabTool,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<QACategory>('all');
  const inputRef = useRef<HTMLInputElement>(null);
  const { copy, isCopied } = useClipboard();

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 50);
    } else {
      setSearchTerm('');
      setSelectedCategory('all');
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = searchTerm.toLowerCase().trim();
    const tokens = q.split(/\s+/).filter(Boolean);

    return KNOWLEDGE_BASE_QA.filter(item => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (tokens.length === 0) return true;

      const searchableText = `${item.question} ${item.shortSummary} ${item.detailedContent.join(' ')} ${item.keyTakeaways.join(' ')} ${item.tags.join(' ')} ${item.categoryLabel}`.toLowerCase();

      return tokens.every(token => searchableText.includes(token));
    });
  }, [searchTerm, selectedCategory]);

  const handleCopyExamAnswer = (item: QAItem) => {
    const textToCopy = `[RESPUESTA DE EXAMEN]\nPregunta: ${item.question}\n\nRespuesta Concisa:\n${item.shortSummary}\n\nDesarrollo Completo:\n${item.detailedContent.join('\n')}\n\nPuntos Clave:\n${item.keyTakeaways.map(t => `- ${t}`).join('\n')}\n\nReferencia Formal:\n${item.apaCitation || 'N/A'}`;
    copy(textToCopy, `exam-${item.id}`);
  };

  const handleOpenInEncyclopedia = (item: QAItem) => {
    onClose();
    if (onNavigateToEncyclopedia) {
      const article = ENCYCLOPEDIA_ARTICLES.find(
        a =>
          a.id.includes(item.category) ||
          item.tags.some(t => a.title.toLowerCase().includes(t.toLowerCase()))
      );
      onNavigateToEncyclopedia(article?.id);
    }
  };

  const getSuggestedLabTool = (item: QAItem): CipherToolId => {
    if (item.category === 'cifrado_moderno') return 'tls';
    if (item.category === 'asimetrico' || item.category === 'herramientas_lab' || item.category === 'distribuidos_dnie') return 'firma';
    if (item.category === 'hashes') return 'hashes';
    return 'bloques';
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="w-full max-w-4xl max-h-[90vh] bg-slate-900 border border-slate-700/80 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-slate-100"
        onClick={e => e.stopPropagation()}
      >
        {/* Modal Header with Search Input */}
        <div className="p-4 sm:p-5 border-b border-slate-800 bg-slate-950/90 flex flex-col gap-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Zap className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-sm sm:text-base font-bold text-slate-100 flex items-center gap-2">
                  Modo Consulta de Examen · Respuestas Verificadas y Citas APA 7
                </h2>
                <p className="text-[11px] text-slate-400 font-mono">
                  Selecciona una de las 4 preguntas oficiales del examen o busca por comando, algoritmo o página del artículo
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition"
              title="Cerrar (Esc)"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Search Box */}
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-amber-400 absolute left-3.5 pointer-events-none" />
            <input
              ref={inputRef}
              type="text"
              value={searchTerm}
              onChange={e => setSearchTerm(e.target.value)}
              placeholder="Ej: Pregunta 1 handshake, Pregunta 2 firma digital, Pregunta 3 ataques MITM, Pregunta 4 openssl genrsa, prueba.txt, Netflix..."
              className="w-full pl-10 pr-20 py-2.5 rounded-xl bg-slate-900 border border-slate-700 text-sm font-mono text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500/30 transition"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 text-xs font-mono text-slate-400 hover:text-slate-200"
              >
                Limpiar
              </button>
            )}
          </div>

          {/* Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none text-xs font-mono">
            {[
              { id: 'all', label: 'Todo' },
              { id: 'cifrado_moderno', label: 'Handshake TLS, Wireshark & Ataques (P1 y P3)' },
              { id: 'asimetrico', label: 'Firma Digital & Asimétrica (P2)' },
              { id: 'herramientas_lab', label: 'OpenSSL CLI & prueba.txt (P4)' },
              { id: 'hashes', label: 'Hashes, Tablas Hash & Caso Netflix' },
              { id: 'simetrico', label: 'Simétrica (DES/3DES/AES)' },
              { id: 'distribuidos_dnie', label: 'RPC & DNI Electrónico' },
              { id: 'fuerza_bruta', label: 'Fuerza Bruta' },
            ].map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id as QACategory)}
                className={`px-2.5 py-1 rounded-lg border whitespace-nowrap transition ${
                  selectedCategory === cat.id
                    ? 'bg-amber-500/20 text-amber-300 border-amber-500/50 font-bold'
                    : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Modal Body: Results or Quick Prompt Grid */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-5 flex flex-col gap-4">
          {!searchTerm && selectedCategory === 'all' && (
            <div className="flex flex-col gap-3">
              <span className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                Acceso Directo a las 4 Preguntas de Examen y Casos de Laboratorio (1 Clic)
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {FREQUENT_EXAM_PROMPTS.map((prompt, idx) => {
                  const Icon = prompt.icon;
                  return (
                    <button
                      key={idx}
                      onClick={() => {
                        setSearchTerm(prompt.query);
                        setSelectedCategory(prompt.category);
                      }}
                      className="p-3 rounded-xl border border-slate-800 bg-slate-950/50 hover:bg-slate-800/60 hover:border-amber-500/40 text-left transition flex items-center justify-between group"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <div className="w-7 h-7 rounded-lg bg-amber-500/10 text-amber-400 flex items-center justify-center flex-shrink-0">
                          <Icon className="w-3.5 h-3.5" />
                        </div>
                        <span className="text-xs font-bold text-slate-200 group-hover:text-amber-300 truncate">
                          {prompt.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-1.5 flex-shrink-0">
                        {prompt.badge && (
                          <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30">
                            {prompt.badge}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-amber-400 transition-transform group-hover:translate-x-0.5" />
                      </div>
                    </button>
                  );
                })}
              </div>
              <div className="border-t border-slate-800/80 my-2" />
            </div>
          )}

          {/* Results Count */}
          <div className="flex items-center justify-between text-xs font-mono text-slate-400">
            <span>Resultados encontrados: {results.length}</span>
            {searchTerm && (
              <span className="text-[11px] text-amber-400/80">
                Filtro activo: &ldquo;{searchTerm}&rdquo;
              </span>
            )}
          </div>

          {results.length === 0 ? (
            <div className="py-12 text-center text-slate-500 font-mono text-xs flex flex-col items-center gap-2">
              <Search className="w-8 h-8 text-slate-600 mb-1" />
              <span>No se encontraron preguntas que coincidan con los términos de búsqueda.</span>
              <button
                onClick={() => {
                  setSearchTerm('');
                  setSelectedCategory('all');
                }}
                className="mt-2 px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs"
              >
                Ver todas las preguntas del curso
              </button>
            </div>
          ) : (
            results.map((item, idx) => {
              const copied = isCopied(`exam-${item.id}`);

              return (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl border border-slate-800 bg-slate-950/70 hover:border-slate-700 transition flex flex-col gap-3"
                >
                  {/* Card Title & Category */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-start gap-2.5">
                      <span className="w-6 h-6 rounded-md bg-amber-500/20 text-amber-300 font-mono font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <div>
                        <div className="flex items-center gap-2 flex-wrap mb-1">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${item.badgeColor}`}>
                            {item.categoryLabel}
                          </span>
                          {item.apaCitation && (
                            <span className="text-[10px] font-mono text-slate-500">
                              Ref: {item.apaCitation}
                            </span>
                          )}
                        </div>
                        <h3 className="text-sm sm:text-base font-bold text-slate-100 leading-snug">
                          {item.question}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleCopyExamAnswer(item)}
                        className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-mono font-semibold transition border ${
                          copied
                            ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                            : 'bg-slate-900 text-slate-300 hover:text-white border-slate-700 hover:border-amber-500/40'
                        }`}
                        title="Copiar respuesta completa para examen"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-emerald-400" />
                            <span>Copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>Copiar</span>
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Exact Quick Exam Answer Box */}
                  <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex flex-col gap-1.5">
                    <div className="flex items-center gap-1.5 text-amber-300 text-[11px] font-mono font-bold uppercase tracking-wider">
                      <Zap className="w-3.5 h-3.5 text-amber-400" />
                      <span>Síntesis Ejecutiva de Examen:</span>
                    </div>
                    <p className="text-xs sm:text-[13px] text-amber-100/90 font-mono leading-relaxed">
                      {item.shortSummary}
                    </p>
                  </div>

                  {/* Detailed Development */}
                  <div className="text-xs text-slate-200 font-mono space-y-1.5 bg-slate-900/60 p-3.5 rounded-xl border border-slate-800 max-h-60 overflow-y-auto">
                    {item.detailedContent.map((paragraph, pIdx) => (
                      <p key={pIdx} className="leading-relaxed whitespace-pre-line">
                        {paragraph}
                      </p>
                    ))}
                  </div>

                  {/* Key Takeaways */}
                  <div className="p-3.5 rounded-xl bg-slate-900/90 border border-slate-800 flex flex-col gap-2">
                    <span className="text-[11px] font-mono font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
                      <Lightbulb className="w-3.5 h-3.5 text-emerald-400" />
                      Puntos Clave y Criterios de Corrección:
                    </span>
                    <ul className="space-y-1 text-xs text-slate-300 font-mono">
                      {item.keyTakeaways.map((takeaway, tIdx) => (
                        <li key={tIdx} className="flex items-start gap-2">
                          <span className="text-emerald-400 font-bold">•</span>
                          <span>{takeaway}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Bottom Footer Actions */}
                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-800/60 text-xs font-mono flex-wrap">
                    <div className="flex items-center gap-1 flex-wrap">
                      {item.tags.map((tag, tIdx) => (
                        <span key={tIdx} className="text-[10px] px-1.5 py-0.5 rounded bg-slate-800 text-slate-400">
                          #{tag}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center gap-3">
                      {onNavigateToLabTool && (
                        <button
                          onClick={() => onNavigateToLabTool(getSuggestedLabTool(item))}
                          className="text-sky-400 hover:text-sky-300 flex items-center gap-1 font-semibold transition"
                        >
                          <Microscope className="w-3.5 h-3.5" />
                          <span>Abrir Simulador Interactivo</span>
                        </button>
                      )}
                      {onNavigateToEncyclopedia && (
                        <button
                          onClick={() => handleOpenInEncyclopedia(item)}
                          className="text-amber-400 hover:text-amber-300 flex items-center gap-1 font-semibold transition"
                        >
                          <span>Ver Tratado Completo</span>
                          <ExternalLink className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Modal Footer */}
        <div className="p-3 sm:p-4 border-t border-slate-800 bg-slate-950/90 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <kbd className="px-1.5 py-0.5 text-[10px] bg-slate-900 border border-slate-700 rounded text-amber-400 font-bold">
              Ctrl + K
            </kbd>
            <span className="hidden sm:inline">para abrir o cerrar el buscador desde cualquier pestaña</span>
          </div>
          <button
            onClick={onClose}
            className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white text-xs transition"
          >
            Cerrar Consulta
          </button>
        </div>
      </div>
    </div>
  );
};
