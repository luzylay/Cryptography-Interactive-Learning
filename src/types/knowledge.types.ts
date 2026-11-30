// Knowledge Base, Encyclopedia, and Decision Matrix Types
import { CipherToolId } from './index';

export type QACategory =
  | 'all'
  | 'fundamentos'
  | 'simetrico'
  | 'asimetrico'
  | 'hashes'
  | 'distribuidos_dnie'
  | 'fuerza_bruta'
  | 'herramientas_lab'
  | 'esteganografia'
  | 'cifrado_moderno'
  | 'criptoanalisis';

export interface QAItem {
  id: string;
  category: Exclude<QACategory, 'all'>;
  categoryLabel: string;
  question: string;
  shortSummary: string;
  detailedContent: string[];
  keyTakeaways: string[];
  tags: string[];
  apaCitation?: string;
  badgeColor: string;
}

export interface EncyclopediaArticle {
  id: string;
  title: string;
  category: string;
  citation: string;
  content: string;
}

export interface DecisionSecurityProperty {
  id: string;
  name: string;
  description: string;
  standardReference: string;
  classicalWeakness: string;
  modernSolution: string;
}

export interface AlgorithmComparisonRow {
  algorithm: string;
  type: string;
  keySpace: string;
  knownAttacks: string;
  nistStatus: 'OBSOLETO' | 'HISTORICO' | 'LEGADO' | 'ESTANDAR_ACTIVO' | 'POST_CUANTICO';
  modernEquivalent: string;
}

export interface CryptographicRelationship {
  id: string;
  technique: string;
  domain: string;
  mathFoundation: string;
  isoControl: string;
  peruvianLegalFramework: string;
  mitigatedThreat: string;
  practicalLabRoute: string;
  practicalLabLabel: string;
  description: string;
  apaCitation?: string;
  articleId?: string;
  labToolId?: CipherToolId;
}
