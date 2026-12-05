import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  ExternalLink,
  BookmarkCheck,
  FileText,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  Tag,
  Lightbulb,
  Microscope,
  Edit3,
  Key,
  Shield,
  Layers,
  Database,
  Cpu,
  Terminal,
  Network,
  RotateCw,
  Globe,
  FileSignature,
  AlertTriangle,
  Compass,
  ArrowRight,
  CheckCircle2,
  GitFork,
  Scale,
} from 'lucide-react';
import {
  KNOWLEDGE_BASE_QA,
  QA_CATEGORIES,
  QACategory,
  QAItem,
} from '../../crypto/knowledgeBase';
import {
  APA_REFERENCES,
  ENCYCLOPEDIA_ARTICLES,
  CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX,
  ApaReference,
} from '../../data/encyclopedia.data';
import { MainTabType, CipherToolId } from '../../types';
import { CryptographicRelationship } from '../../types/knowledge.types';
import { Badge, GlassCard, CopyButton, SearchBar } from '../common';
import { useClipboard } from '../../hooks';

interface EncyclopediaTabProps {
  onNavigateTab?: (tab: MainTabType) => void;
  onNavigateToLabTool?: (toolId: CipherToolId) => void;
}

interface QuickTopic {
  id: string;
  title: string;
  subtitle: string;
  category: QACategory;
  qaId: string;
  articleId: string;
  labToolId: CipherToolId;
  icon: React.ComponentType<{ className?: string }>;
  tag: string;
  isExamOfficial?: boolean;
}

const OFFICIAL_EXAM_QUESTIONS: QuickTopic[] = [
  {
    id: 'examen_p1_handshake_wireshark',
    title: 'Pregunta 1: Handshake (8 Pasos) & Wireshark 443',
    subtitle: 'Asimetría vs Simetría, Cipher Spec y Flow Graph TLS 1.2',
    category: 'cifrado_moderno',
    qaId: 'qa-examen-p1-handshake-8-pasos-wireshark',
    articleId: 'protocolo_handshake_8_pasos_wireshark',
    labToolId: 'tls',
    icon: Globe,
    tag: 'Pregunta 1 Examen',
    isExamOfficial: true,
  },
  {
    id: 'examen_p2_firma_claves_asimetricas',
    title: 'Pregunta 2: Firma Digital & Claves Asimétricas',
    subtitle: 'Autenticidad, Integridad, MAC/DSA y Pública cifra / Privada descifra',
    category: 'asimetrico',
    qaId: 'qa-examen-p2-firma-digital-claves-asimetricas',
    articleId: 'digital_signatures_pki',
    labToolId: 'firma',
    icon: FileSignature,
    tag: 'Pregunta 2 Examen',
    isExamOfficial: true,
  },
  {
    id: 'examen_p3_ataques_ssltls',
    title: 'Pregunta 3: Ataques a Protocolos TLS y SSL',
    subtitle: 'Pasivos y Activos: MITM, 5 clases (CBC/Compression/Export), Ciphersuites y FREAK',
    category: 'cifrado_moderno',
    qaId: 'qa-examen-p3-ataques-tls-ssl-pasivos-activos',
    articleId: 'ataques_vulnerabilidades_ssltls_certificados',
    labToolId: 'tls',
    icon: AlertTriangle,
    tag: 'Pregunta 3 Examen',
    isExamOfficial: true,
  },
  {
    id: 'examen_p4_openssl_asimetrico',
    title: 'Pregunta 4: Proceso Asimétrico & Comandos OpenSSL',
    subtitle: 'genrsa 2048, rsa -pubout, pkeyutl -encrypt/-decrypt y cat vs xxd',
    category: 'herramientas_lab',
    qaId: 'qa-examen-p4-openssl-proceso-comandos-asimetrico',
    articleId: 'laboratorio_openssl_cyberchef',
    labToolId: 'firma',
    icon: Terminal,
    tag: 'Pregunta 4 Examen',
    isExamOfficial: true,
  },
];

const CANONICAL_CONSULTATION_TOPICS: QuickTopic[] = [
  {
    id: 'casuistica_prueba_txt',
    title: 'Casuística OpenSSL: prueba.txt (.)',
    subtitle: 'openssl dgst -sha256 y Efecto Avalancha (845b -> 3f7)',
    category: 'herramientas_lab',
    qaId: 'qa-casuistica-integridad-openssl-prueba-txt',
    articleId: 'laboratorio_openssl_cyberchef',
    labToolId: 'hashes',
    icon: Terminal,
    tag: 'prueba.txt',
  },
  {
    id: 'caso_netflix_nosql',
    title: 'Caso Netflix: Clave-Valor & Tablas Hash',
    subtitle: 'Persistencia políglota, Cassandra, EVCache y KV DAL',
    category: 'hashes',
    qaId: 'qa-caso-netflix-arquitectura-bd-clave-valor-tablas-hash',
    articleId: 'caso_netflix_arquitectura_clave_valor_tablas_hash',
    labToolId: 'hashes',
    icon: Database,
    tag: 'Caso Netflix',
  },
  {
    id: 'puertos_certificados_dv_ov_ev',
    title: 'Puertos (80 vs 443) y Certificados DV/OV/EV',
    subtitle: 'Puertos seguros/inseguros, SSL vs TLS y BD en tránsito/reposo',
    category: 'cifrado_moderno',
    qaId: 'qa-puertos-seguros-inseguros-ssl-vs-tls-certificados',
    articleId: 'puertos_protocolos_bd_transito_reposo',
    labToolId: 'tls',
    icon: Network,
    tag: 'Puerto 443',
  },
  {
    id: 'simetrico_clave_secreta',
    title: 'Criptografía Simétrica',
    subtitle: 'Clave única, Kerckhoffs y distribución',
    category: 'simetrico',
    qaId: 'qa-simetrico-clave-secreta',
    articleId: 'cripto_simetrica_des_3des_aes',
    labToolId: 'bloques',
    icon: Key,
    tag: 'Criptografía Simétrica',
  },
  {
    id: 'simetrica_vs_asimetrica',
    title: 'Simétrica vs Asimétrica',
    subtitle: 'Pública cifra, privada descifra y roles',
    category: 'asimetrico',
    qaId: 'qa-diferencia-simetrica-asimetrica',
    articleId: 'cripto_asimetrica_cleopatra_hibrido',
    labToolId: 'firma',
    icon: Shield,
    tag: 'Simétrica vs Asimétrica',
  },
  {
    id: 'des_3des_aes',
    title: 'Algoritmos DES, 3DES y AES',
    subtitle: 'Bloques 64/128b, Feistel, cajas S y SPN',
    category: 'simetrico',
    qaId: 'qa-algoritmos-simetricos-aes',
    articleId: 'cripto_simetrica_des_3des_aes',
    labToolId: 'bloques',
    icon: Layers,
    tag: 'AES',
  },
  {
    id: 'fuerza_bruta',
    title: 'Ataques de Fuerza Bruta',
    subtitle: 'Wordlists, Hashcat, John y espacio 2^k',
    category: 'fuerza_bruta',
    qaId: 'qa-ataque-fuerza-bruta-longitud',
    articleId: 'fuerza_bruta_espacio_claves',
    labToolId: 'bloques',
    icon: RotateCw,
    tag: 'Fuerza Bruta',
  },
  {
    id: 'asimetrica_cleopatra',
    title: 'Asimétrica y Cleopatra',
    subtitle: 'RSA, DSA, ElGamal y exportación .asc',
    category: 'asimetrico',
    qaId: 'qa-criptografia-asimetrica-cleopatra',
    articleId: 'cripto_asimetrica_cleopatra_hibrido',
    labToolId: 'firma',
    icon: Key,
    tag: 'Cleopatra',
  },
  {
    id: 'openssl_cyberchef',
    title: 'OpenSSL & CyberChef Híbrido',
    subtitle: 'AES-256-CBC, RSA-OAEP y SHA-256',
    category: 'herramientas_lab',
    qaId: 'qa-exposiciones-openssl-cyberchef-hibrido',
    articleId: 'laboratorio_openssl_cyberchef',
    labToolId: 'firma',
    icon: Terminal,
    tag: 'OpenSSL',
  },
  {
    id: 'distribuidos_rpc',
    title: 'Sistemas Distribuidos & RPC',
    subtitle: 'Cliente-servidor, stubs e integridad',
    category: 'distribuidos_dnie',
    qaId: 'qa-comunicaciones-sistemas-distribuidos-rpc',
    articleId: 'sistemas_distribuidos_rpc_dnie',
    labToolId: 'firma',
    icon: Network,
    tag: 'RPC',
  },
  {
    id: 'dnie',
    title: 'DNI Electrónico (DNIe)',
    subtitle: 'Chip, PIN, biometría, PDF y AES/3DES',
    category: 'distribuidos_dnie',
    qaId: 'qa-dnie-chip-biometria-firmapdf',
    articleId: 'sistemas_distribuidos_rpc_dnie',
    labToolId: 'firma',
    icon: Cpu,
    tag: 'DNI electrónico',
  },
  {
    id: 'iso27001_a824',
    title: 'NTP-ISO/IEC 27001 Control A.8.24',
    subtitle: 'Ciclo de vida de claves criptográficas y HSM',
    category: 'fundamentos',
    qaId: 'qa-iso27001-control-a824-gestion-claves',
    articleId: 'iso27001_control_a824_gestion_claves',
    labToolId: 'firma',
    icon: Shield,
    tag: 'Control A.8.24',
  },
  {
    id: 'iofe_reniec_refirma',
    title: 'RENIEC ReFirma PDF & DNIe (IOFE)',
    subtitle: 'Ley 27269, PAdES, Microchip PKCS#11 y TSA',
    category: 'asimetrico',
    qaId: 'qa-iofe-reniec-refirma-pdf-dnie-ley27269',
    articleId: 'iofe_peru_reniec_refirma_pdf_dnie',
    labToolId: 'firma',
    icon: FileSignature,
    tag: 'ReFirma PDF',
  },
  {
    id: 'ley30096_ciberdelincuencia',
    title: 'Ley 30096 & Defensoría del Pueblo',
    subtitle: 'Fraude informático, suplantación y Res. SBS 504-2021',
    category: 'fundamentos',
    qaId: 'qa-ciberdelincuencia-peru-ley30096-defensoria-sbs',
    articleId: 'ciberdelincuencia_ley30096_salvaguardas_cripto',
    labToolId: 'tls',
    icon: AlertTriangle,
    tag: 'Ley 30096',
  },
  {
    id: 'shattered_sac_sha256',
    title: 'Colisión SHAttered & SAC SHA-256',
    subtitle: 'Colisión SHA-1 (2^63), avalancha p=0.5 y Postcuántica',
    category: 'hashes',
    qaId: 'qa-colision-sha1-shattered-sac-sha256',
    articleId: 'colapso_sha1_shattered_sac_sha256_postcuantica',
    labToolId: 'hashes',
    icon: Database,
    tag: 'SHAttered',
  },
  {
    id: 'matriz_relaciones',
    title: 'Matriz Multidisciplinaria',
    subtitle: 'Relaciones Clásica, Moderna, ISO 27001 y Leyes',
    category: 'fundamentos',
    qaId: 'qa-matriz-relaciones-clasica-moderna-normativa',
    articleId: 'matriz_relaciones_multidisciplinaria',
    labToolId: 'alberti',
    icon: GitFork,
    tag: 'Matriz Holística',
  },
  {
    id: 'cifrado_bancario_s16',
    title: 'Cifrado Bancario y Defensa en Profundidad',
    subtitle: 'Inutilidad del dato, tarjeta/CVV, tokenización, 5 capas y Yape',
    category: 'cifrado_moderno',
    qaId: 'qa-cifrado-datos-bancarios-defensa-profundidad',
    articleId: 'cifrado_datos_bancarios_defensa_profundidad',
    labToolId: 'tls',
    icon: Shield,
    tag: 'Cifrado Bancario',
  },
  {
    id: 'ds016_envelope_fortinet_s17',
    title: 'D.S. 016-2024-JUS, Envelope Encryption y Fortinet',
    subtitle: 'Arts. 46-52, Sector Público, AES-256-GCM y VPN FIPS 140-3',
    category: 'fundamentos',
    qaId: 'qa-proteccion-datos-peru-ds016-envelope-fortinet',
    articleId: 'proteccion_datos_peru_ds016_envelope_fortinet',
    labToolId: 'bloques',
    icon: Layers,
    tag: 'D.S. 016-2024-JUS',
  },
  {
    id: 'ccn807_soportes_disco_r1',
    title: 'CCN-STIC 807, Soportes y Cifrado de Disco (R1)',
    subtitle: 'Clasificación, retención/archivo, nube, USB/cintas y Refuerzo R1',
    category: 'fundamentos',
    qaId: 'qa-iso27001-ccn807-claves-soportes-cifrado-disco-r1',
    articleId: 'iso27001_ccn807_soportes_disco_berkeley',
    labToolId: 'bloques',
    icon: Shield,
    tag: 'CCN-STIC 807',
  },
  {
    id: 'sellos_tiempo_berkeley',
    title: 'Sellos de Tiempo y Algoritmo de Berkeley',
    subtitle: 'Sincronización de relojes, tolerancia a fallos, umbrales y trazabilidad',
    category: 'distribuidos_dnie',
    qaId: 'qa-sellos-tiempo-sincronizacion-algoritmo-berkeley',
    articleId: 'iso27001_ccn807_soportes_disco_berkeley',
    labToolId: 'firma',
    icon: Network,
    tag: 'Algoritmo de Berkeley',
  },
  {
    id: 'firma_digital_vs_simple_peru',
    title: 'Firma Digital (IOFE) vs Firma Simple',
    subtitle: 'Ley 27269, DNIe (4 años / PIN 6 dígitos) e imagen escaneada',
    category: 'asimetrico',
    qaId: 'qa-firma-digital-iofe-vs-simple-dnie-peru',
    articleId: 'cripto_peru_contrasenas_tres_estados_datos',
    labToolId: 'firma',
    icon: FileSignature,
    tag: 'Firma Electrónica Simple',
  },
  {
    id: 'contrasenas_sam_dpapi_3_estados',
    title: 'Contraseñas (SAM/DPAPI/Keychain) y 3 Estados',
    subtitle: 'Hashes en SO, gestores AES y datos en tránsito, reposo y uso',
    category: 'fundamentos',
    qaId: 'qa-contrasenas-sam-dpapi-keychain-tres-estados-datos',
    articleId: 'cripto_peru_contrasenas_tres_estados_datos',
    labToolId: 'hashes',
    icon: Key,
    tag: 'DPAPI',
  },
  {
    id: 'cinco_pilares_validacion',
    title: 'Los 5 Pilares (incluyendo Validación)',
    subtitle: 'Confidencialidad, Disponibilidad, Integridad, No Repudio y Validación',
    category: 'fundamentos',
    qaId: 'qa-cinco-pilares-seguridad-validacion-no-repudio',
    articleId: 'autenticacion_mpv_reniec_cinco_pilares_criptoanalisis',
    labToolId: 'firma',
    icon: Shield,
    tag: '5 Pilares',
  },
  {
    id: 'mpv_reniec_id_peru',
    title: 'Mesa de Partes Virtual RENIEC e ID Perú',
    subtitle: 'D.L. 1412, DNIe PKCS#11, biometría facial con prueba de vida y cargo',
    category: 'distribuidos_dnie',
    qaId: 'qa-autenticacion-mesa-partes-virtual-reniec-id-peru',
    articleId: 'autenticacion_mpv_reniec_cinco_pilares_criptoanalisis',
    labToolId: 'firma',
    icon: Cpu,
    tag: 'ID Perú',
  },
  {
    id: 'sustitucion_y_criptoanalisis',
    title: 'Sustitución y Criptoanálisis (Kasiski/Friedman)',
    subtitle: 'César, Afín, Vigenère, Playfair, Hill, frecuencias e IC',
    category: 'criptoanalisis',
    qaId: 'qa-sustitucion-cifradores-criptoanalisis-kasiski-friedman',
    articleId: 'autenticacion_mpv_reniec_cinco_pilares_criptoanalisis',
    labToolId: 'alberti',
    icon: Microscope,
    tag: 'Test de Kasiski',
  },
  {
    id: 'kleopatra_profundo',
    title: 'Kleopatra (Gpg4win): OpenPGP y Cifrado Híbrido',
    subtitle: 'Subclaves, Fingerprint, Web of Trust, S2K, revocación y CLI',
    category: 'asimetrico',
    qaId: 'qa-kleopatra-gpg4win-flujo-completo-openpgp',
    articleId: 'kleopatra_openpgp_y_handshake_tls12_vs_tls13',
    labToolId: 'firma',
    icon: Key,
    tag: 'Web of Trust',
  },
  {
    id: 'handshake_tls12_vs_tls13',
    title: 'Handshake Profundo: TLS 1.2 vs TLS 1.3',
    subtitle: '4 subprotocolos, 2-RTT vs 1-RTT, HKDF, PFS y Wireshark 443',
    category: 'cifrado_moderno',
    qaId: 'qa-handshake-tls12-vs-tls13-profundizacion-hkdf-pfs',
    articleId: 'kleopatra_openpgp_y_handshake_tls12_vs_tls13',
    labToolId: 'tls',
    icon: Globe,
    tag: 'TLS 1.3',
  },
];

export const EncyclopediaTab: React.FC<EncyclopediaTabProps> = ({
  onNavigateTab,
  onNavigateToLabTool,
}) => {
  const [activeTab, setActiveTab] = useState<'qa' | 'articles' | 'bibliography' | 'matrix'>('qa');
  const [activeArticle, setActiveArticle] = useState<string>('protocolo_handshake_8_pasos_wireshark');
  const [selectedQACategory, setSelectedQACategory] = useState<QACategory>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [articleSearch, setArticleSearch] = useState<string>('');
  const [bibSearch, setBibSearch] = useState<string>('');
  const [matrixSearch, setMatrixSearch] = useState<string>('');
  const [matrixFilterDomain, setMatrixFilterDomain] = useState<string>('all');
  const [selectedTopicId, setSelectedTopicId] = useState<string | null>(null);

  const [expandedQAIds, setExpandedQAIds] = useState<Set<string>>(
    new Set(KNOWLEDGE_BASE_QA.map(q => q.id))
  );

  const { copy, isCopied } = useClipboard();

  const toggleQA = (id: string) => {
    setExpandedQAIds(prev => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleSelectQuickTopic = (topic: QuickTopic) => {
    setSelectedTopicId(topic.id);
    setSelectedQACategory(topic.category);
    setSearchQuery(topic.tag);
    setActiveArticle(topic.articleId);
    setActiveTab('qa');

    setExpandedQAIds(prev => {
      const next = new Set(prev);
      next.add(topic.qaId);
      return next;
    });
  };

  const handleOpenArticleDirect = (articleId: string) => {
    setActiveArticle(articleId);
    setActiveTab('articles');
  };

  const handleClearFilters = () => {
    setSelectedTopicId(null);
    setSelectedQACategory('all');
    setSearchQuery('');
  };

  const handleCopyQA = (item: QAItem) => {
    const text = `PREGUNTA: ${item.question}\n\nRESUMEN:\n${item.shortSummary}\n\nDESARROLLO DETALLADO:\n${item.detailedContent.join('\n')}\n\nPUNTOS CLAVE:\n${item.keyTakeaways.map(k => `- ${k}`).join('\n')}\n\nREFERENCIA: ${item.apaCitation || 'N/A'}`;
    copy(text, `qa-${item.id}`);
  };

  const handleCopyCitation = (ref: ApaReference) => {
    const apaText = `${ref.author} (${ref.year}). ${ref.title}. ${ref.source}. ${ref.doiOrUrl}`;
    copy(apaText, `ref-${ref.id}`);
  };

  // Order QA items so the 4 official exam questions and lab cases appear at the very top when viewing "all"
  const orderedQA = useMemo(() => {
    const priorityIds = [
      'qa-examen-p1-handshake-8-pasos-wireshark',
      'qa-examen-p2-firma-digital-claves-asimetricas',
      'qa-examen-p3-ataques-tls-ssl-pasivos-activos',
      'qa-examen-p4-openssl-proceso-comandos-asimetrico',
      'qa-casuistica-integridad-openssl-prueba-txt',
      'qa-puertos-seguros-inseguros-ssl-vs-tls-certificados',
      'qa-caso-netflix-arquitectura-bd-clave-valor-tablas-hash',
    ];
    const prioritySet = new Set(priorityIds);
    const topItems = priorityIds
      .map(id => KNOWLEDGE_BASE_QA.find(q => q.id === id))
      .filter((q): q is QAItem => Boolean(q));
    const restItems = KNOWLEDGE_BASE_QA.filter(q => !prioritySet.has(q.id));
    return [...topItems, ...restItems];
  }, []);

  const filteredQA = useMemo(() => {
    return orderedQA.filter(item => {
      const matchCat = selectedQACategory === 'all' || item.category === selectedQACategory;
      const q = searchQuery.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.question.toLowerCase().includes(q) ||
        item.shortSummary.toLowerCase().includes(q) ||
        item.detailedContent.some(c => c.toLowerCase().includes(q)) ||
        item.tags.some(t => t.toLowerCase().includes(q));
      return matchCat && matchSearch;
    });
  }, [orderedQA, selectedQACategory, searchQuery]);

  const filteredArticles = useMemo(() => {
    const q = articleSearch.toLowerCase().trim();
    if (!q) return ENCYCLOPEDIA_ARTICLES;
    return ENCYCLOPEDIA_ARTICLES.filter(
      art =>
        art.title.toLowerCase().includes(q) ||
        art.category.toLowerCase().includes(q) ||
        art.content.toLowerCase().includes(q)
    );
  }, [articleSearch]);

  const filteredBib = useMemo(() => {
    const q = bibSearch.toLowerCase().trim();
    if (!q) return APA_REFERENCES;
    return APA_REFERENCES.filter(
      ref =>
        ref.topic.toLowerCase().includes(q) ||
        ref.author.toLowerCase().includes(q) ||
        ref.title.toLowerCase().includes(q) ||
        ref.category.toLowerCase().includes(q) ||
        ref.notes.toLowerCase().includes(q)
    );
  }, [bibSearch]);

  const filteredMatrix = useMemo(() => {
    return CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX.filter(item => {
      const matchDomain =
        matrixFilterDomain === 'all' || item.domain.toLowerCase().includes(matrixFilterDomain.toLowerCase());
      const q = matrixSearch.toLowerCase().trim();
      const matchSearch =
        !q ||
        item.technique.toLowerCase().includes(q) ||
        item.domain.toLowerCase().includes(q) ||
        item.mathFoundation.toLowerCase().includes(q) ||
        item.isoControl.toLowerCase().includes(q) ||
        item.peruvianLegalFramework.toLowerCase().includes(q) ||
        item.mitigatedThreat.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchDomain && matchSearch;
    });
  }, [matrixFilterDomain, matrixSearch]);

  const currentArticle =
    ENCYCLOPEDIA_ARTICLES.find(a => a.id === activeArticle) || ENCYCLOPEDIA_ARTICLES[0];

  const getSuggestedLabToolForQA = (item: QAItem): CipherToolId => {
    if (item.category === 'cifrado_moderno') return 'tls';
    if (item.category === 'asimetrico' || item.category === 'herramientas_lab' || item.category === 'distribuidos_dnie') return 'firma';
    if (item.category === 'hashes') return 'hashes';
    return 'bloques';
  };

  return (
    <div className="flex flex-col gap-6 p-2 lg:p-4 w-full max-w-7xl mx-auto pb-10">
      {/* Header Banner */}
      <GlassCard className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <h2 className="text-base sm:text-lg font-bold text-slate-100 flex items-center gap-2">
              Centro de Consultas de Examen, Tratados Teóricos y Fuentes Verificables APA 7
            </h2>
            <p className="text-xs text-slate-400 font-mono">
              Arquitectura guiada: Pliego Oficial (Preguntas 1 a 4) · Casuísticas OpenSSL &amp; Wireshark · Caso Netflix · Bibliografía Verificable
            </p>
          </div>
        </div>

        {/* View Switcher */}
        <div className="flex rounded-xl bg-slate-950 p-1 border border-slate-800 overflow-x-auto">
          <button
            onClick={() => setActiveTab('qa')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono rounded-lg transition whitespace-nowrap ${
              activeTab === 'qa'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <HelpCircle className="w-3.5 h-3.5 text-amber-400" />
            1. Consultas Exactas ({KNOWLEDGE_BASE_QA.length})
          </button>
          <button
            onClick={() => setActiveTab('articles')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono rounded-lg transition whitespace-nowrap ${
              activeTab === 'articles'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            2. Tratados Teóricos ({ENCYCLOPEDIA_ARTICLES.length})
          </button>
          <button
            onClick={() => setActiveTab('bibliography')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono rounded-lg transition whitespace-nowrap ${
              activeTab === 'bibliography'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <BookmarkCheck className="w-3.5 h-3.5" />
            3. Fuentes APA 7 ({APA_REFERENCES.length})
          </button>
          <button
            onClick={() => setActiveTab('matrix')}
            className={`flex items-center gap-2 px-3.5 py-1.5 text-xs font-mono rounded-lg transition whitespace-nowrap ${
              activeTab === 'matrix'
                ? 'bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30 shadow-sm'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <GitFork className="w-3.5 h-3.5 text-amber-400" />
            4. Matriz de Relaciones ({CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX.length})
          </button>
        </div>
      </GlassCard>

      {/* ── ARQUITECTURA DE VIAJE DEL FLUJO DEL USUARIO (USER JOURNEY MAP) ── */}
      <GlassCard borderGlow="amber" className="flex flex-col gap-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-slate-800">
          <div className="flex items-center gap-2">
            <Compass className="w-5 h-5 text-amber-400" />
            <div>
              <h3 className="text-xs sm:text-sm font-bold font-mono uppercase text-amber-300">
                Arquitectura de Viaje del Usuario · Flujo Rápido hacia la Información
              </h3>
              <p className="text-[11px] text-slate-400 font-mono">
                Llega a cualquier respuesta literal, página del artículo PDF, comando de OpenSSL o simulador en 1 solo clic:
              </p>
            </div>
          </div>

          {selectedTopicId && (
            <button
              onClick={handleClearFilters}
              className="px-3 py-1 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-mono font-bold hover:bg-amber-500/30 transition"
            >
              Mostrar Todo el Banco ({KNOWLEDGE_BASE_QA.length})
            </button>
          )}
        </div>

        {/* Nivel 1: Las 4 Preguntas Oficiales de Examen */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-mono font-bold uppercase text-sky-400">
              Ruta A · Pliego Oficial de Examen (Respuestas Literales + Páginas del PDF + Simuladores)
            </span>
            <Badge variant="sky" size="sm">Polanía Tovar (2024) &amp; Laboratorio OpenSSL/Wireshark</Badge>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {OFFICIAL_EXAM_QUESTIONS.map(topic => {
              const IconComponent = topic.icon;
              const isSelected = selectedTopicId === topic.id;

              return (
                <div
                  key={topic.id}
                  className={`p-3 rounded-xl border transition-all flex flex-col justify-between gap-2.5 ${
                    isSelected
                      ? 'bg-sky-500/20 border-sky-400 text-slate-100 shadow-lg shadow-sky-500/10'
                      : 'bg-slate-950/90 border-slate-800 hover:border-sky-500/50'
                  }`}
                >
                  <div
                    onClick={() => handleSelectQuickTopic(topic)}
                    className="cursor-pointer space-y-1"
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30">
                        {topic.tag}
                      </span>
                      <IconComponent className="w-4 h-4 text-sky-400" />
                    </div>
                    <h4 className="text-xs font-bold text-slate-100 leading-snug pt-1">
                      {topic.title}
                    </h4>
                    <p className="text-[11px] text-slate-400 font-mono leading-tight">
                      {topic.subtitle}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between gap-1 text-[10px] font-mono">
                    <button
                      onClick={() => handleSelectQuickTopic(topic)}
                      className="text-amber-300 hover:text-amber-200 font-bold flex items-center gap-1"
                    >
                      <span>Ver Respuesta</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleOpenArticleDirect(topic.articleId)}
                        className="text-slate-400 hover:text-slate-200 underline underline-offset-2"
                        title="Abrir tratado académico completo"
                      >
                        Tratado
                      </button>
                      {onNavigateToLabTool && (
                        <button
                          onClick={() => onNavigateToLabTool(topic.labToolId)}
                          className="text-sky-400 hover:text-sky-300 font-bold"
                          title="Probar en el simulador interactivo"
                        >
                          Simulador
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Nivel 2: Casuísticas de Clase, Caso Netflix y Temario por Sesiones */}
        <div>
          <span className="text-[11px] font-mono font-bold uppercase text-amber-400 block mb-2">
            Ruta B · Casuísticas de Laboratorio, Caso Netflix y Temario Teórico por Sesiones
          </span>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
            {CANONICAL_CONSULTATION_TOPICS.map(topic => {
              const IconComponent = topic.icon;
              const isSelected = selectedTopicId === topic.id;

              return (
                <button
                  key={topic.id}
                  onClick={() => handleSelectQuickTopic(topic)}
                  className={`p-2.5 rounded-xl border text-left transition-all flex flex-col gap-1 ${
                    isSelected
                      ? 'bg-amber-500/25 border-amber-500/60 text-amber-200 shadow-md ring-1 ring-amber-500/30'
                      : 'bg-slate-900/50 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/40 hover:border-slate-700'
                  }`}
                >
                  <div className="flex items-center gap-1.5">
                    <IconComponent className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-300' : 'text-slate-500'}`} />
                    <span className="text-xs font-bold leading-tight line-clamp-1">{topic.title}</span>
                  </div>
                  <span className="text-[10px] text-slate-400 font-mono line-clamp-1 leading-tight">
                    {topic.subtitle}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </GlassCard>

      {/* ── VIEW 1: SCALABLE QUESTION & ANSWER KNOWLEDGE BASE ── */}
      {activeTab === 'qa' && (
        <div className="flex flex-col gap-6">
          {/* Filter & Search Bar */}
          <GlassCard className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            {/* Category Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
              {QA_CATEGORIES.map(cat => {
                const count =
                  cat.id === 'all'
                    ? KNOWLEDGE_BASE_QA.length
                    : KNOWLEDGE_BASE_QA.filter(q => q.category === cat.id).length;

                return (
                  <button
                    key={cat.id}
                    onClick={() => {
                      setSelectedQACategory(cat.id);
                      setSelectedTopicId(null);
                    }}
                    className={`px-3 py-1.5 rounded-xl font-mono text-xs whitespace-nowrap transition border flex items-center gap-1.5 flex-shrink-0 ${
                      selectedQACategory === cat.id
                        ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 font-bold shadow-sm'
                        : 'bg-slate-950/80 border-slate-800 text-slate-400 hover:text-slate-200'
                    }`}
                  >
                    <span>{cat.label}</span>
                    <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-slate-800 text-slate-400">
                      {count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Search Input */}
            <SearchBar
              value={searchQuery}
              onChange={setSearchQuery}
              placeholder="Buscar pregunta, comando o concepto..."
              className="min-w-[240px] sm:max-w-xs"
            />
          </GlassCard>

          {/* Q&A Cards List */}
          <div className="flex flex-col gap-4">
            {filteredQA.length === 0 ? (
              <GlassCard className="text-center py-12 text-slate-500 font-mono text-sm">
                No se encontraron preguntas que coincidan con &ldquo;{searchQuery}&rdquo;.
                <div className="mt-3">
                  <button
                    onClick={handleClearFilters}
                    className="px-3 py-1.5 bg-amber-500/20 text-amber-300 border border-amber-500/30 rounded-lg text-xs"
                  >
                    Limpiar Filtros
                  </button>
                </div>
              </GlassCard>
            ) : (
              filteredQA.map((item, idx) => {
                const isExpanded = expandedQAIds.has(item.id);
                const isCopiedState = isCopied(`qa-${item.id}`);
                const suggestedTool = getSuggestedLabToolForQA(item);

                return (
                  <div
                    key={item.id}
                    className="bg-slate-900/70 border border-slate-800/90 rounded-2xl overflow-hidden transition-all shadow-md hover:border-slate-700/80"
                  >
                    {/* Q&A Card Header */}
                    <div
                      onClick={() => toggleQA(item.id)}
                      className="p-4 sm:p-5 flex flex-col sm:flex-row items-start justify-between gap-3 cursor-pointer bg-slate-900/40 hover:bg-slate-900/80 transition"
                    >
                      <div className="flex items-start gap-3 sm:gap-3.5 flex-1 min-w-0">
                        <span className="w-7 h-7 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center font-mono font-bold text-xs flex-shrink-0 mt-0.5">
                          {idx + 1}
                        </span>
                        <div className="flex flex-col gap-1.5 flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap">
                            <span
                              className={`text-[10px] font-mono px-2 py-0.5 rounded-md border font-semibold ${item.badgeColor}`}
                            >
                              {item.categoryLabel}
                            </span>
                            {item.apaCitation && (
                              <span className="text-[10px] font-mono text-slate-400 break-words">
                                Fuente: {item.apaCitation}
                              </span>
                            )}
                          </div>
                          <h3 className="text-sm sm:text-base font-bold text-slate-100 leading-snug break-words">
                            {item.question}
                          </h3>
                          <p className="text-xs text-slate-300 font-mono mt-0.5 leading-relaxed break-words">
                            {item.shortSummary}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-start flex-shrink-0">
                        <CopyButton
                          text=""
                          isCopied={isCopiedState}
                          onCopy={() => handleCopyQA(item)}
                          label="Copiar Respuesta"
                        />
                        <button
                          onClick={e => {
                            e.stopPropagation();
                            toggleQA(item.id);
                          }}
                          className="p-1 text-slate-400 hover:text-slate-200 transition"
                        >
                          {isExpanded ? (
                            <ChevronUp className="w-5 h-5 text-amber-400" />
                          ) : (
                            <ChevronDown className="w-5 h-5" />
                          )}
                        </button>
                      </div>
                    </div>

                    {/* Expandable Detailed Content */}
                    {isExpanded && (
                      <div className="p-4 sm:p-5 border-t border-slate-800/80 bg-slate-950/60 flex flex-col gap-4">
                        {/* Detailed Development */}
                        <div className="flex flex-col gap-2">
                          <h4 className="text-xs font-mono font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            Respuesta Literal y Desarrollo Académico Fundamentado
                          </h4>
                          <div className="space-y-1.5 text-xs text-slate-200 font-mono leading-relaxed bg-slate-900/60 p-3.5 rounded-xl border border-slate-800">
                            {item.detailedContent.map((paragraph, pIdx) => (
                              <p key={pIdx} className="whitespace-pre-line">
                                {paragraph}
                              </p>
                            ))}
                          </div>
                        </div>

                        {/* Key Takeaways */}
                        <div className="bg-amber-500/5 border border-amber-500/20 rounded-xl p-3.5 flex flex-col gap-1.5">
                          <h4 className="text-[11px] font-mono font-bold text-amber-300 uppercase">
                            <Lightbulb className="w-4 h-4 text-emerald-400 inline-block mr-2" />
                            Puntos Clave y Criterios de Evaluación
                          </h4>
                          <ul className="space-y-1 text-xs text-amber-200/90 font-mono">
                            {item.keyTakeaways.map((takeaway, tIdx) => (
                              <li key={tIdx} className="flex items-start gap-2">
                                <span className="text-amber-400 font-bold">•</span>
                                <span>{takeaway}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Tags and Direct Simulator Link */}
                        <div className="flex items-center justify-between gap-3 pt-2 border-t border-slate-800/50 flex-wrap text-xs font-mono">
                          <div className="flex items-center gap-1.5 flex-wrap">
                            <Tag className="w-3.5 h-3.5 text-slate-500" />
                            {item.tags.map((tag, tIdx) => (
                              <Badge key={tIdx} variant="slate" size="sm">
                                #{tag}
                              </Badge>
                            ))}
                          </div>
                          <div className="flex items-center gap-3">
                            {onNavigateToLabTool && (
                              <button
                                onClick={() => onNavigateToLabTool(suggestedTool)}
                                className="px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-300 border border-sky-500/30 hover:bg-sky-500/25 font-bold flex items-center gap-1.5 transition"
                              >
                                <Microscope className="w-3.5 h-3.5" />
                                <span>Probar en Simulador Interactivo</span>
                              </button>
                            )}
                            {item.apaCitation && (
                              <button
                                onClick={() => setActiveTab('bibliography')}
                                className="text-[11px] text-amber-400 hover:text-amber-300 underline underline-offset-2"
                              >
                                Ver Fuente APA 7: {item.apaCitation}
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}

      {/* ── VIEW 2: THEORETICAL ENCYCLOPEDIC ARTICLES ── */}
      {activeTab === 'articles' && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Article Selector Column */}
          <div className="md:col-span-1 flex flex-col gap-2">
            <div className="flex items-center justify-between gap-2 mb-1">
              <span className="text-xs font-mono text-slate-400 uppercase tracking-wider">
                Tratados ({filteredArticles.length})
              </span>
            </div>

            <div className="mb-2">
              <input
                type="text"
                value={articleSearch}
                onChange={e => setArticleSearch(e.target.value)}
                placeholder="Filtrar tratados..."
                className="w-full px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
              />
            </div>

            <div className="flex flex-col gap-1.5 max-h-[700px] overflow-y-auto pr-1">
              {filteredArticles.map(art => {
                const isSelected = art.id === currentArticle.id;
                return (
                  <button
                    key={art.id}
                    onClick={() => setActiveArticle(art.id)}
                    className={`text-left p-2.5 rounded-xl border text-xs font-mono transition-all flex flex-col gap-0.5 ${
                      isSelected
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-200 shadow-sm font-bold'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                    }`}
                  >
                    <span className="text-[10px] text-amber-400/80 font-normal">
                      {art.category}
                    </span>
                    <span className="line-clamp-2 leading-snug">{art.title}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Article Content Viewer */}
          <GlassCard className="md:col-span-3 flex flex-col gap-4">
            <div className="flex items-start justify-between gap-4 border-b border-slate-800 pb-4 flex-wrap">
              <div>
                <span className="text-xs font-mono text-amber-400 uppercase tracking-wider block mb-1">
                  {currentArticle.category}
                </span>
                <h3 className="text-lg font-bold text-slate-100">{currentArticle.title}</h3>
                <span className="text-xs text-slate-400 font-mono mt-1 block">
                  Referencia canónica verificable: {currentArticle.citation}
                </span>
              </div>
              <div className="flex items-center gap-2 flex-wrap">
                {onNavigateTab && (
                  <>
                    <button
                      onClick={() => onNavigateTab('lab')}
                      className="px-3 py-1.5 rounded-lg bg-amber-500/20 text-amber-300 border border-amber-500/40 hover:bg-amber-500/30 text-xs font-mono font-semibold transition flex items-center"
                      title="Probar este módulo de forma visual e interactiva"
                    >
                      <Microscope className="w-4 h-4 mr-1.5" /> Laboratorio
                    </button>
                    <button
                      onClick={() => onNavigateTab('practice')}
                      className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-300 hover:text-white hover:bg-slate-700 text-xs font-mono transition flex items-center"
                      title="Ir a resolver ejercicios de autoevaluación"
                    >
                      <Edit3 className="w-4 h-4 mr-1.5" /> Práctica
                    </button>
                  </>
                )}
                <CopyButton
                  text={currentArticle.content}
                  isCopied={isCopied(`art-${currentArticle.id}`)}
                  onCopy={() => copy(currentArticle.content, `art-${currentArticle.id}`)}
                  label="Copiar Tratado"
                />
              </div>
            </div>

            <pre className="bg-slate-950 p-4 rounded-xl border border-slate-800 text-xs font-mono text-slate-200 overflow-x-auto whitespace-pre-wrap leading-relaxed">
              {currentArticle.content}
            </pre>
          </GlassCard>
        </div>
      )}

      {/* ── VIEW 3: APA 7 BIBLIOGRAPHY DIRECTORY ── */}
      {activeTab === 'bibliography' && (
        <div className="flex flex-col gap-4">
          <GlassCard className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                Directorio Bibliográfico Verificable en Formato APA 7.ª Edición
              </h3>
              <p className="text-xs text-slate-400 font-mono mt-0.5">
                Incluye el artículo de examen (Polanía Tovar, 2024), estándares IETF RFC, NIST FIPS/SP, BSI, ICAO, OpenSSL y arquitectura Netflix
              </p>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={bibSearch}
                onChange={e => setBibSearch(e.target.value)}
                placeholder="Buscar autor, RFC, NIST, Polanía..."
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
              />
              <Badge variant="amber" size="md">
                {filteredBib.length} Fuentes Verificables
              </Badge>
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredBib.map(ref => {
              const isCopiedRef = isCopied(`ref-${ref.id}`);
              return (
                <GlassCard key={ref.id} hoverEffect className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2">
                    <Badge variant="amber" size="sm">
                      {ref.category}
                    </Badge>
                    <CopyButton
                      text=""
                      isCopied={isCopiedRef}
                      onCopy={() => handleCopyCitation(ref)}
                      label="Copiar Cita APA 7"
                    />
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-slate-100 leading-snug">{ref.topic}</h4>
                    <p className="text-xs text-slate-300 font-mono mt-2 p-2.5 bg-slate-950 rounded-lg border border-slate-800 leading-relaxed">
                      {ref.author} ({ref.year}). <em>{ref.title}</em>. {ref.source}.
                    </p>
                  </div>

                  <p className="text-xs text-slate-400 font-sans leading-relaxed">{ref.notes}</p>

                  <div className="mt-auto pt-2 border-t border-slate-800/80 flex items-center justify-between gap-2 text-xs font-mono">
                    <span className="text-[10px] text-amber-400 font-bold">
                      Cita en texto: {ref.inTextCitation}
                    </span>
                    <a
                      href={ref.doiOrUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[11px] text-sky-400 hover:text-sky-300 flex items-center gap-1 transition"
                    >
                      <span>Verificar Fuente Oficial</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </GlassCard>
              );
            })}
          </div>
        </div>
      )}

      {/* ── VIEW 4: MAPA Y MATRIZ DE RELACIONES CRIPTOGRÁFICAS Y NORMATIVAS ── */}
      {activeTab === 'matrix' && (
        <div className="flex flex-col gap-4">
          <GlassCard borderGlow="amber" className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <GitFork className="w-5 h-5 text-amber-400" />
                <h3 className="text-sm font-bold font-mono uppercase text-slate-100">
                  Matriz Multidisciplinaria de Relaciones Criptográficas, Normativas y Legales
                </h3>
              </div>
              <p className="text-xs text-slate-400 font-mono mt-1">
                Conecta la evolución matemática (clásica vs moderna) con estándares internacionales (ISO 27001 / CCN-STIC), el marco legal peruano (RENIEC, Ley 30096, SBS) y laboratorios interactivos.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex rounded-lg bg-slate-950 p-1 border border-slate-800">
                <button
                  onClick={() => setMatrixFilterDomain('all')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'all'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Todos ({CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX.length})
                </button>
                <button
                  onClick={() => setMatrixFilterDomain('sustitucion')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'sustitucion'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Sustitución
                </button>
                <button
                  onClick={() => setMatrixFilterDomain('transposicion')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'transposicion'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Transposición
                </button>
                <button
                  onClick={() => setMatrixFilterDomain('aritmetica_modular')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'aritmetica_modular'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Álgebra Modular
                </button>
                <button
                  onClick={() => setMatrixFilterDomain('integridad_hash')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'integridad_hash'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Integridad Hash
                </button>
                <button
                  onClick={() => setMatrixFilterDomain('asimetria_firmas')}
                  className={`px-2.5 py-1 text-[11px] font-mono rounded transition ${
                    matrixFilterDomain === 'asimetria_firmas'
                      ? 'bg-amber-500/20 text-amber-300 font-bold'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Firma &amp; PKI
                </button>
              </div>

              <input
                type="text"
                value={matrixSearch}
                onChange={e => setMatrixSearch(e.target.value)}
                placeholder="Filtrar ley, amenaza, control..."
                className="px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs font-mono text-slate-200 placeholder:text-slate-500 focus:outline-none focus:border-amber-500/50"
              />
            </div>
          </GlassCard>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {filteredMatrix.map(item => (
              <GlassCard key={item.id} hoverEffect className="flex flex-col justify-between gap-4">
                <div className="flex flex-col gap-3">
                  <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-800">
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-wider text-amber-400 font-bold">
                        Dominio: {item.domain}
                      </span>
                      <h4 className="text-sm font-bold text-slate-100 mt-0.5">{item.technique}</h4>
                    </div>
                    {onNavigateTab && (
                      <button
                        onClick={() => onNavigateTab(item.practicalLabRoute as MainTabType)}
                        className="flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono font-bold rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition whitespace-nowrap"
                      >
                        <span>Simulador: {item.practicalLabLabel}</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed font-sans">
                    {item.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono mt-1">
                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-sky-900/30 sm:col-span-2">
                      <span className="text-[10px] text-sky-400 uppercase font-bold block mb-1">
                        Fundamento Matemático y Teórico
                      </span>
                      <span className="text-slate-300">{item.mathFoundation}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-emerald-900/30">
                      <span className="text-[10px] text-emerald-400 uppercase font-bold block mb-1">
                        Control ISO/IEC 27001 &amp; CCN
                      </span>
                      <span className="text-slate-200">{item.isoControl}</span>
                    </div>

                    <div className="p-2.5 rounded-lg bg-slate-950/80 border border-blue-900/30">
                      <span className="text-[10px] text-blue-400 uppercase font-bold block mb-1">
                        Marco Legal Peruano
                      </span>
                      <span className="text-slate-200">{item.peruvianLegalFramework}</span>
                    </div>
                  </div>

                  <div className="p-2.5 rounded-lg bg-rose-950/20 border border-rose-900/30 text-xs font-mono">
                    <span className="text-[10px] text-rose-400 uppercase font-bold flex items-center gap-1 mb-1">
                      <AlertTriangle className="w-3 h-3" />
                      Amenaza o Delito Mitigado
                    </span>
                    <span className="text-rose-200/90">{item.mitigatedThreat}</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-[11px] font-mono text-slate-400">
                  <span className="text-emerald-400/90 font-semibold">Validado bajo estándares formales</span>
                  <button
                    onClick={() => {
                      setActiveTab('articles');
                    }}
                    className="text-amber-400 hover:text-amber-300 flex items-center gap-1 transition"
                  >
                    <span>Ver Tratados Teóricos Relacionados</span>
                    <ArrowRight className="w-3 h-3" />
                  </button>
                </div>
              </GlassCard>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
