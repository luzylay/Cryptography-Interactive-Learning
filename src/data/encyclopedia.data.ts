// Decoupled Academic Encyclopedia and APA 7 References

import { EncyclopediaArticle, CryptographicRelationship } from '../types/knowledge.types';

export type ApaReferenceCategory =
  | 'Libro de Texto Base'
  | 'Tratado Histórico Original'
  | 'Artículo Científico (Journal)'
  | 'Documento Histórico Militar'
  | 'Estándar Internacional / Normativa'
  | 'Norma Técnica Nacional e Internacional'
  | 'Guía de Seguridad Gubernamental / Estándar'
  | 'Documento Técnico Oficial del Estado Peruano'
  | 'Informe Defensorial Oficial del Estado Peruano'
  | 'Artículo Científico (Conferencia CRYPTO)'
  | 'Artículo Científico / Grupo de Investigación'
  | 'Libro / Manual Académico'
  | 'Artículo Científico (Review)';

export interface ApaReference {
  id: string;
  topic: string;
  category: ApaReferenceCategory;
  author: string;
  year: string;
  title: string;
  source: string;
  doiOrUrl: string;
  displayUrlLabel: string;
  inTextCitation: string;
  notes: string;
}

export const APA_REFERENCES: ApaReference[] = [
  {
    id: 'nist_sp800_57',
    topic: 'Gestión de Claves Criptográficas y Equivalencia de Longitudes de Clave',
    category: 'Estándar Internacional / Normativa',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '2020',
    title: 'Recommendation for Key Management: Part 1 – General',
    source: 'NIST Special Publication 800-57 Part 1 Rev. 5, Gaithersburg, MD, EE. UU.',
    doiOrUrl: 'https://doi.org/10.6028/NIST.SP.800-57pt1r5',
    displayUrlLabel: 'NIST CSRC - DOI: 10.6028/NIST.SP.800-57pt1r5',
    inTextCitation: '(NIST SP 800-57 Part 1 Rev. 5, 2020)',
    notes: 'Estándar oficial que establece los niveles de seguridad efectiva (80, 112, 128, 192, 256 bits), equivalencias de longitudes de clave entre algoritmos simétricos (AES), RSA y Curvas Elípticas (ECC), y periodos de vigencia técnica recomendados.',
  },
  {
    id: 'rfc9580_openpgp',
    topic: 'Especificación del Estándar Criptográfico OpenPGP (Crypto Refresh)',
    category: 'Estándar Internacional / Normativa',
    author: 'Wouters, P. (Ed.)',
    year: '2024',
    title: 'OpenPGP Crypto Refresh',
    source: 'RFC 9580, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc9580',
    displayUrlLabel: 'IETF RFC Editor - RFC 9580 (Actualización de RFC 4880)',
    inTextCitation: '(Wouters / IETF RFC 9580, 2024)',
    notes: 'Especificación actualizada del formato de mensajes y paquetes OpenPGP, incorporando de manera estándar cifrado AEAD (AES-GCM, OCB), EdDSA (Ed25519) y gestión moderna de claves y firmas digitales.',
  },
  {
    id: 'fips186_5_dss',
    topic: 'Estándar de Firma Digital (DSS) y Retiro Oficial de DSA',
    category: 'Estándar Internacional / Normativa',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '2023',
    title: 'Digital Signature Standard (DSS)',
    source: 'Federal Information Processing Standards Publication (FIPS PUB 186-5), EE. UU.',
    doiOrUrl: 'https://doi.org/10.6028/NIST.FIPS.186-5',
    displayUrlLabel: 'NIST FIPS PUB 186-5 (Febrero 2023)',
    inTextCitation: '(NIST / FIPS PUB 186-5, 2023)',
    notes: 'Normativa federal que ratifica el retiro formal de DSA para generación de nuevas claves e impulsa el uso mandatorio de RSA (>=2048/3072 b), ECDSA y EdDSA.',
  },
  {
    id: 'bsi_tr02102',
    topic: 'Mecanismos Criptográficos y Longitud de Claves Europeos',
    category: 'Estándar Internacional / Normativa',
    author: 'Federal Office for Information Security (BSI)',
    year: '2024',
    title: 'Cryptographic Mechanisms: Recommendations and Key Lengths',
    source: 'Technical Guideline BSI TR-02102-1, Bonn, Alemania',
    doiOrUrl: 'https://www.bsi.bund.de/EN/The-BSI/Standards-and-Certifications/Technical-Guidelines/TR-02102/tr02102_node.html',
    displayUrlLabel: 'BSI TR-02102-1 - Guía Técnica Federal Alemana',
    inTextCitation: '(BSI TR-02102-1, 2024)',
    notes: 'Guía técnica europea para la evaluación de resistencia de claves asimétricas ante algoritmos de factorización GNFS y migración poscuántica.',
  },
  {
    id: 'rfc5280_x509',
    topic: 'Infraestructura de Clave Pública X.509 v3 y Perfil de Certificados / Listas de Revocación (CRL)',
    category: 'Estándar Internacional / Normativa',
    author: 'Cooper, D., Santesson, S., Farrell, S., Boeyen, S., Housley, R., & Polk, W.',
    year: '2008',
    title: 'Internet X.509 Public Key Infrastructure Certificate and Certificate Revocation List (CRL) Profile',
    source: 'RFC 5280, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc5280',
    displayUrlLabel: 'IETF RFC 5280 - Perfil Oficial PKI X.509 v3',
    inTextCitation: '(Cooper et al. / IETF RFC 5280, 2008)',
    notes: 'Base normativa de los certificados de clave pública jerárquicos X.509 utilizados en S/MIME, TLS y entornos corporativos con Autoridades Certificadoras (CA).',
  },
  {
    id: 'gnupg_project',
    topic: 'Documentación y Arquitectura del Motor Criptográfico GnuPG / Kleopatra',
    category: 'Estándar Internacional / Normativa',
    author: 'The GnuPG Project',
    year: '2026',
    title: 'The GNU Privacy Guard - Documentation and Architecture Manual',
    source: 'GnuPG.org Open Source Suite (Gpg4win / Kleopatra)',
    doiOrUrl: 'https://www.gnupg.org/documentation/manuals/gnupg/',
    displayUrlLabel: 'GnuPG.org - Manual de Arquitectura de GnuPG & Kleopatra',
    inTextCitation: '(The GnuPG Project, 2026)',
    notes: 'Manual de referencia técnica del motor subyacente de Kleopatra para derivación de claves S2K, formato OpenPGP, agentes de firma y gestión de almacenes de claves.',
  },
  {
    id: 'ramio1999',
    topic: 'Criptosistemas Clásicos, Aritmética Modular (mod 27) y Discos Cifradores',
    category: 'Libro de Texto Base',
    author: 'Ramió Aguirre, J.',
    year: '1999',
    title: 'Aplicaciones criptográficas',
    source: 'Capítulo 3: Criptosistemas clásicos (2.ª ed., pp. 1–105). Departamento de Publicaciones de la Escuela Universitaria de Informática, Universidad Politécnica de Madrid (UPM). ISBN: 84-87238-57-2 / 83-87238-57-2. Depósito Legal M-23136-1999',
    doiOrUrl: 'https://dialnet.unirioja.es/servlet/libro?codigo=200844',
    displayUrlLabel: 'Dialnet - Registro Bibliográfico UPM / Univ. de La Rioja',
    inTextCitation: '(Ramió Aguirre, 1999, pp. 5–42)',
    notes: 'Texto guía oficial del curso para la clasificación de cifradores clásicos, el disco de Alberti (Figura 1.4, p. 7), máquinas de Wheatstone y Bazeries, y el uso del alfabeto castellano con Ñ (módulo 27).',
  },
  {
    id: 'polybius150bc',
    topic: 'Tabla Cuadrada de Polibio y Telégrafo Óptico de Antorchas',
    category: 'Tratado Histórico Original',
    author: 'Polibio de Megalópolis',
    year: '1981',
    title: 'Historias (Libros IX-XV, Libro X: §§ 45–47 – Señales de antorchas y sistema de transmisión)',
    source: 'Edición y traducción de M. Balasch Recort, Biblioteca Clásica Gredos, Madrid (Manuscrito original griego redactado c. 150 a.C.)',
    doiOrUrl: 'https://archive.org/details/polybiushistories',
    displayUrlLabel: 'Biblioteca Clásica Gredos / Internet Archive - Historias de Polibio (Libro X)',
    inTextCitation: '(Polibio, c. 150 a.C./1981, Hist. X, 45-47)',
    notes: 'Primera formulación histórica de cifrado fraccionario y codificación por coordenadas bidimensionales (filas y columnas 1 a 5), origen conceptual de los sistemas telegráficos ópticos y la discretización digital.',
  },
  {
    id: 'alberti1568',
    topic: 'Disco Cifrador de Alberti y Criptografía Polialfabética',
    category: 'Tratado Histórico Original',
    author: 'Alberti, L. B.',
    year: '1568',
    title: 'De componendis cyfris [Tratado de cifras / De Cifris]',
    source: 'En Opuscoli morali di Leon Batista Alberti gentil\'huomo firentino (pp. 200–245). Appresso Francesco Franceschi (Manuscrito original redactado en Roma, c. 1466)',
    doiOrUrl: 'https://archive.org/details/opvscolimoralidi00albe',
    displayUrlLabel: 'Internet Archive - Escaneo Facsímil del Tratado Original (1568)',
    inTextCitation: '(Alberti, 1466/1568)',
    notes: 'Primer tratado en la historia occidental que describe el disco cifrador de dos círculos concéntricos y el concepto de sustitución polialfabética móvil.',
  },
  {
    id: 'hill1929',
    topic: 'Cifrador de Hill (Álgebra Matricial Modular)',
    category: 'Artículo Científico (Journal)',
    author: 'Hill, L. S.',
    year: '1929',
    title: 'Cryptography in an algebraic alphabet',
    source: 'The American Mathematical Monthly, 36(6), 306–312',
    doiOrUrl: 'https://www.jstor.org/stable/2298294',
    displayUrlLabel: 'JSTOR - Publicación Original (DOI: 10.2307/2298294)',
    inTextCitation: '(Hill, 1929, pp. 306–312)',
    notes: 'Publicación seminal donde Lester S. Hill formula el primer cifrador poligráfico basado en transformaciones lineales y matrices invertibles módulo m.',
  },
  {
    id: 'hill1931',
    topic: 'Aparatos de Transformación Lineal y Matrices 3×3 de Hill',
    category: 'Artículo Científico (Journal)',
    author: 'Hill, L. S.',
    year: '1931',
    title: 'Concerning certain linear transformation apparatus of cryptography',
    source: 'The American Mathematical Monthly, 38(3), 135–154',
    doiOrUrl: 'https://www.jstor.org/stable/2300963',
    displayUrlLabel: 'JSTOR - Publicación Original (DOI: 10.2307/2300963)',
    inTextCitation: '(Hill, 1931, pp. 135–154)',
    notes: 'Extensión matemática formal para matrices de orden n >= 3 y diseño electromecánico de ruedas para multiplicación matricial.',
  },
  {
    id: 'vigenere1586',
    topic: 'Cifrador de Vigenère y Tabula Recta',
    category: 'Tratado Histórico Original',
    author: 'Vigenère, B. de.',
    year: '1586',
    title: 'Traicté des chiffres, ou Secrètes manières d\'escrire',
    source: 'Chez Abel L\'Angelier. Digitalizado por Bibliothèque nationale de France (Gallica)',
    doiOrUrl: 'https://gallica.bnf.fr/ark:/12148/bpt6k1052608j',
    displayUrlLabel: 'BnF Gallica - Facsímil Digital de la Bibliothèque Nationale de France',
    inTextCitation: '(Vigenère, 1586)',
    notes: 'Tratado fundamental sobre la tabla cuadrada (Tabula Recta ideada originalmente por Johannes Trithemius en 1518 y Giovan Battista Bellaso en 1553, popularizada bajo el nombre de Vigenère).',
  },
  {
    id: 'kasiski1863',
    topic: 'Test de Kasiski (Criptoanálisis de Cifradores Polialfabéticos)',
    category: 'Tratado Histórico Original',
    author: 'Kasiski, F. W.',
    year: '1863',
    title: 'Die Geheimschriften und die Dechiffrir-Kunst [Las escrituras secretas y el arte de descifrar]',
    source: 'E. S. Mittler und Sohn. Digitalizado por la Bayerische Staatsbibliothek München',
    doiOrUrl: 'https://www.digitale-sammlungen.de/en/view/bsb10684725',
    displayUrlLabel: 'Bayerische Staatsbibliothek München - Edición Impresa Digitalizada (1863)',
    inTextCitation: '(Kasiski, 1863)',
    notes: 'Primera metodología sistemática y matemática publicada para romper el cifrado de Vigenère mediante el análisis de distancias entre subsecuencias repetidas.',
  },
  {
    id: 'friedman1922',
    topic: 'Índice de Coincidencia (IC) y Test de Friedman',
    category: 'Documento Histórico Militar',
    author: 'Friedman, W. F.',
    year: '1922',
    title: 'The index of coincidence and its applications in cryptography',
    source: 'War Department Document No. 1083 / Riverbank Publication No. 22. Government Printing Office',
    doiOrUrl: 'https://archive.org/details/41761039080018',
    displayUrlLabel: 'Internet Archive - Documento Técnico Desclasificado del Departamento de Guerra',
    inTextCitation: '(Friedman, 1922)',
    notes: 'Obra cumbre del criptoanálisis estadístico moderno donde se define formalmente el Índice de Coincidencia (IC) para determinar la longitud de clave y distinguir textos monoalfabéticos de polialfabéticos.',
  },
  {
    id: 'suetonio1985',
    topic: 'Cifrador del César (Origen Histórico Romano)',
    category: 'Tratado Histórico Original',
    author: 'Suetonio Tranquilo, C.',
    year: '1985',
    title: 'Vida de los doce césares (Libro I: Divus Iulius, cap. 56)',
    source: 'R. M. Agudo Cubas (Trad.). Editorial Gredos. (Obra original redactada c. 121 d.C.)',
    doiOrUrl: 'https://www.perseus.tufts.edu/hopper/text?doc=Perseus:text:1999.02.0061',
    displayUrlLabel: 'Perseus Digital Library - Tufts University (Texto Latino y Traducción)',
    inTextCitation: '(Suetonio, c. 121 d.C./1985, Libro I, cap. 56)',
    notes: 'Documento histórico que registra el uso militar por parte de Julio César de la sustitución con desplazamiento de 3 posiciones (k = 3, cambiando A por D).',
  },
  {
    id: 'kahn1996',
    topic: 'Historia Comprensiva de la Criptografía Mundial',
    category: 'Libro de Texto Base',
    author: 'Kahn, D.',
    year: '1996',
    title: 'The codebreakers: The comprehensive history of secret communication from ancient times to the internet',
    source: '(2.ª ed. rev.). Scribner. ISBN: 978-0684831305',
    doiOrUrl: 'https://archive.org/details/codebreakersstor0000kahn_k4s3',
    displayUrlLabel: 'Internet Archive - Préstamo de Biblioteca Digital (Edición Completa)',
    inTextCitation: '(Kahn, 1996, pp. 106–188)',
    notes: 'Considerada la historia canónica de referencia internacional de la criptografía desde la antigüedad hasta la era moderna.',
  },
  {
    id: 'fips463',
    topic: 'Estándar de Cifrado por Bloques: DES y Triple-DES (TDEA)',
    category: 'Documento Histórico Militar',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '1999',
    title: 'Data Encryption Standard (DES)',
    source: 'Federal Information Processing Standards Publication (FIPS PUB 46-3), U.S. Department of Commerce / NIST',
    doiOrUrl: 'https://csrc.nist.gov/publications/detail/fips/46-3/final',
    displayUrlLabel: 'NIST Computer Security Resource Center - FIPS PUB 46-3',
    inTextCitation: '(NIST / FIPS PUB 46-3, 1999)',
    notes: 'Especificación canónica del algoritmo DES y Triple DES (TDEA), fundamentado en la arquitectura de Feistel de 16 rondas, permutaciones inicial/inversa (IP/IP⁻¹), cajas S no lineales y modos de operación (ECB, CBC, CFB, OFB).',
  },
  {
    id: 'katsikeas2021',
    topic: 'Cienciometría y Mapeo Global de la Investigación en Ciberseguridad y Criptografía',
    category: 'Artículo Científico (Journal)',
    author: 'Katsikeas, S., Johnson, P., Ekstedt, M., & Lagerström, R.',
    year: '2021',
    title: 'Research communities in cyber security: A comprehensive literature review',
    source: 'Computer Science Review, 42, 100431. Elsevier BV. ISSN: 1574-0137',
    doiOrUrl: 'https://doi.org/10.1016/j.cosrev.2021.100431',
    displayUrlLabel: 'Elsevier ScienceDirect - DOI: 10.1016/j.cosrev.2021.100431',
    inTextCitation: '(Katsikeas et al., 2021, pp. 1–24)',
    notes: 'Estudio cienciométrico sobre 59,782 artículos y 98,373 autores (1949–2020) que detectó las 12 macro-comunidades de la ciberseguridad, demostrando la hegemonía histórica y matemática de la Criptografía (I & II) desde el surgimiento de DES y la clave pública.',
  },
  {
    id: 'fips197_aes',
    topic: 'Estándar de Cifrado Avanzado (AES / Rijndael)',
    category: 'Estándar Internacional / Normativa',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '2001',
    title: 'Advanced Encryption Standard (AES)',
    source: 'Federal Information Processing Standards Publication (FIPS PUB 197), U.S. Department of Commerce / NIST',
    doiOrUrl: 'https://doi.org/10.6028/NIST.FIPS.197-upd1',
    displayUrlLabel: 'NIST Computer Security Resource Center - FIPS PUB 197',
    inTextCitation: '(NIST / FIPS PUB 197, 2001)',
    notes: 'Especificación canónica del algoritmo AES (Rijndael) con tamaños de clave de 128, 192 y 256 bits, matriz de estado 4x4, transformaciones SubBytes, ShiftRows, MixColumns y AddRoundKey.',
  },
  {
    id: 'fips180_4_sha',
    topic: 'Estándar de Funciones Hash Seguras (SHA-1, SHA-224, SHA-256, SHA-384, SHA-512)',
    category: 'Estándar Internacional / Normativa',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '2015',
    title: 'Secure Hash Standard (SHS)',
    source: 'Federal Information Processing Standards Publication (FIPS PUB 180-4), U.S. Department of Commerce / NIST',
    doiOrUrl: 'https://doi.org/10.6028/NIST.FIPS.180-4',
    displayUrlLabel: 'NIST CSRC - FIPS PUB 180-4 (Secure Hash Standard)',
    inTextCitation: '(NIST / FIPS PUB 180-4, 2015)',
    notes: 'Especificación de las funciones de resumen criptográfico de la familia SHA-2, estableciendo la construcción iterativa de Merkle-Damgård, vectores iniciales y constantes de ronda.',
  },
  {
    id: 'rfc8446_tls13',
    topic: 'Protocolo de Seguridad de la Capa de Transporte (TLS) Versión 1.3',
    category: 'Estándar Internacional / Normativa',
    author: 'Rescorla, E.',
    year: '2018',
    title: 'The Transport Layer Security (TLS) Protocol Version 1.3',
    source: 'RFC 8446, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc8446',
    displayUrlLabel: 'IETF RFC Editor - RFC 8446 (TLS 1.3)',
    inTextCitation: '(Rescorla / IETF RFC 8446, 2018)',
    notes: 'Estándar que revoluciona las comunicaciones HTTPS reduciendo la latencia a 1-RTT, eliminando algoritmos obsoletos (MD5, SHA-1, RC4, DES, CBC estático) e imponiendo Secreto Perfecto hacia Adelante (PFS) mediante ECDHE.',
  },
  {
    id: 'nist_sp800_207_zt',
    topic: 'Arquitectura de Confianza Cero (Zero Trust) y Ciberseguridad en Teletrabajo',
    category: 'Estándar Internacional / Normativa',
    author: 'Rose, S., Borchert, O., Mitchell, S., & Connelly, S.',
    year: '2020',
    title: 'Zero Trust Architecture',
    source: 'NIST Special Publication 800-207, National Institute of Standards and Technology, Gaithersburg, MD',
    doiOrUrl: 'https://doi.org/10.6028/NIST.SP.800-207',
    displayUrlLabel: 'NIST CSRC - NIST SP 800-207 (Zero Trust Architecture)',
    inTextCitation: '(Rose et al. / NIST SP 800-207, 2020)',
    notes: 'Marco de referencia para la seguridad empresarial moderna pospandemia: abandono de la seguridad perimetral tradicional en favor de la verificación continua estricta de identidad, cifrado integral de extremo a extremo y principio de menor privilegio.',
  },
  {
    id: 'wheatstone1854',
    topic: 'Cifrador de Playfair, Matriz 5×5 y Cifrado Digrámico',
    category: 'Tratado Histórico Original',
    author: 'Wheatstone, C., & Playfair, L.',
    year: '1854',
    title: 'The Playfair Cipher: Polygraphic Substitution on a 5×5 Matrix',
    source: 'British Foreign Office Archives. Documentado en Kahn, D. (1996) The Codebreakers y Stallings, W. (2017) Cryptography and Network Security (7.ª ed.)',
    doiOrUrl: 'https://archive.org/details/codebreakersstor0000kahn_k4s3',
    displayUrlLabel: 'British Foreign Office & The Codebreakers (Kahn, 1996, pp. 198–202)',
    inTextCitation: '(Wheatstone & Playfair, 1854; Stallings, 2017)',
    notes: 'Primer cifrador digrámico de sustitución poligráfica simétrica de uso práctico militar. Utiliza una matriz cuadrada de 5×5 con unificación de I/J (y N/Ñ en castellano) y reglas geométricas de desplazamiento.',
  },
  {
    id: 'diffie_hellman1976',
    topic: 'Criptografía Asimétrica y Concepto de Clave Pública/Privada',
    category: 'Artículo Científico (Journal)',
    author: 'Diffie, W., & Hellman, M. E.',
    year: '1976',
    title: 'New directions in cryptography',
    source: 'IEEE Transactions on Information Theory, 22(6), 644–654',
    doiOrUrl: 'https://doi.org/10.1109/TIT.1976.1055638',
    displayUrlLabel: 'IEEE Xplore - DOI: 10.1109/TIT.1976.1055638',
    inTextCitation: '(Diffie & Hellman, 1976)',
    notes: 'Artículo seminal que introduce formalmente el concepto de criptografía de clave pública, funciones trampa unidireccionales y el intercambio seguro de claves sin canal secreto previo.',
  },
  {
    id: 'rfc8017_oaep',
    topic: 'Estándar RSA Criptográfico PKCS #1 v2.2 y Esquema OAEP',
    category: 'Estándar Internacional / Normativa',
    author: 'Moriarty, K. (Ed.), Kaliski, B., Jonsson, J., & Rusch, A.',
    year: '2016',
    title: 'PKCS #1: RSA Cryptography Specifications Version 2.2',
    source: 'RFC 8017, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc8017',
    displayUrlLabel: 'IETF RFC Editor - RFC 8017 (PKCS #1 v2.2)',
    inTextCitation: '(Moriarty et al. / IETF RFC 8017, 2016)',
    notes: 'Norma canónica que especifica el relleno OAEP (Optimal Asymmetric Encryption Padding) para RSA, previniendo ataques de texto cifrado adaptativo (Bleichenbacher) y oráculos de relleno.',
  },
  {
    id: 'rfc5531_rpc',
    topic: 'Protocolo de Llamada a Procedimiento Remoto (RPC Versión 2)',
    category: 'Estándar Internacional / Normativa',
    author: 'Thurlow, R.',
    year: '2009',
    title: 'RPC: Remote Procedure Call Protocol Specification Version 2',
    source: 'RFC 5531, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc5531',
    displayUrlLabel: 'IETF RFC Editor - RFC 5531 (RPC v2)',
    inTextCitation: '(Thurlow / IETF RFC 5531, 2009)',
    notes: 'Especificación canónica del protocolo RPC en sistemas distribuidos, detallando la serialización de parámetros (XDR), el rol de stubs cliente/servidor y mecanismos de autenticación e integridad.',
  },
  {
    id: 'icao9303_dnie',
    topic: 'Documentos de Viaje e Identidad Electrónicos (DNIe / eID & MRTD)',
    category: 'Estándar Internacional / Normativa',
    author: 'International Civil Aviation Organization (ICAO)',
    year: '2021',
    title: 'Machine Readable Travel Documents (Doc 9303 Part 9–11: Deployment of Biometric Identification and Electronic Storage of Data and Security Mechanisms)',
    source: 'ICAO Standard Publications, 8.ª ed., Montreal, Canadá',
    doiOrUrl: 'https://www.icao.int/publications/pages/publication.aspx?docnum=9303',
    displayUrlLabel: 'ICAO Doc 9303 - Estándar Oficial de Pasaportes y DNIs Electrónicos',
    inTextCitation: '(ICAO Doc 9303, 2021)',
    notes: 'Estándar internacional rector de los chips criptográficos en pasaportes y DNIs electrónicos, estableciendo la protección biométrica, firma de datos y protocolos seguros BAC y PACE.',
  },
  {
    id: 'bsi_tr03110_pace',
    topic: 'Protocolo de Establecimiento de Conexión Autenticada con Contraseña (PACE)',
    category: 'Estándar Internacional / Normativa',
    author: 'Federal Office for Information Security (BSI)',
    year: '2020',
    title: 'Advanced Security Mechanisms for Machine Readable Travel Documents - Part 2: Password Authenticated Connection Establishment (PACE)',
    source: 'Technical Guideline BSI TR-03110-2 v2.21, Bonn, Alemania',
    doiOrUrl: 'https://www.bsi.bund.de/EN/The-BSI/Standards-and-Certifications/Technical-Guidelines/TR-03110/TR-03110_node.html',
    displayUrlLabel: 'BSI TR-03110 - Guía Técnica PACE para Tarjetas Inteligentes',
    inTextCitation: '(BSI TR-03110, 2020)',
    notes: 'Especificación del protocolo criptográfico PACE utilizado en los chips de DNIe modernos (v3.0 y v4.0) con cifrado AES para crear canales seguros inalámbricos inmunes a escuchas pasivas.',
  },
  {
    id: 'kleppmann2017',
    topic: 'Sistemas Distribuidos, Tablas Hash y Almacenamiento Clave-Valor (NoSQL)',
    category: 'Libro de Texto Base',
    author: 'Kleppmann, M.',
    year: '2017',
    title: 'Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems',
    source: 'O\'Reilly Media. ISBN: 978-1449373320',
    doiOrUrl: 'https://dataintensive.net/',
    displayUrlLabel: 'O\'Reilly Media - Designing Data-Intensive Applications',
    inTextCitation: '(Kleppmann, 2017, pp. 69–90)',
    notes: 'Tratado fundamental sobre índices basados en tablas hash (Hash Indexes), particionamiento distribuido (Consistent Hashing) y contraste entre modelos relacionales y no relacionales (Key-Value Stores).',
  },
  {
    id: 'tanenbaum2017',
    topic: 'Principios y Paradigmas de Sistemas Distribuidos',
    category: 'Libro de Texto Base',
    author: 'Tanenbaum, A. S., & Van Steen, M.',
    year: '2017',
    title: 'Distributed Systems: Principles and Paradigms (3.ª ed.)',
    source: 'CreateSpace Independent Publishing Platform. ISBN: 978-1543057386',
    doiOrUrl: 'https://www.distributed-systems.net/',
    displayUrlLabel: 'Distributed-Systems.net - Libro de Texto de Tanenbaum & Van Steen',
    inTextCitation: '(Tanenbaum & Van Steen, 2017)',
    notes: 'Obra cumbre sobre arquitectura cliente-servidor, comunicación por llamadas a procedimiento remoto (RPC), serialización en stubs y seguridad distribuida.',
  },
  {
    id: 'nakamoto2008',
    topic: 'Blockchain, Hash SHA-256 y Prueba de Trabajo (Proof of Work)',
    category: 'Artículo Científico (Journal)',
    author: 'Nakamoto, S.',
    year: '2008',
    title: 'Bitcoin: A Peer-to-Peer Electronic Cash System',
    source: 'Bitcoin.org Whitepaper',
    doiOrUrl: 'https://bitcoin.org/bitcoin.pdf',
    displayUrlLabel: 'Bitcoin.org - Whitepaper Original de Satoshi Nakamoto (2008)',
    inTextCitation: '(Nakamoto, 2008)',
    notes: 'Artículo seminal que introduce la arquitectura Blockchain basada en encadenamiento inmutable por hash SHA-256, árboles de Merkle y algoritmo de consenso Proof-of-Work (PoW).',
  },
  {
    id: 'smid2021_aes_development',
    topic: 'Historia y Estandarización de AES por NIST (De DES a Rijndael)',
    category: 'Artículo Científico (Journal)',
    author: 'Smid, M. E.',
    year: '2021',
    title: 'Development of the Advanced Encryption Standard',
    source: 'Journal of Research of the National Institute of Standards and Technology, 126, 126024',
    doiOrUrl: 'https://doi.org/10.6028/jres.126.024',
    displayUrlLabel: 'NIST J. Res. - DOI: 10.6028/jres.126.024 (docs/references/subreferences/jres.126.024.pdf)',
    inTextCitation: '(Smid, 2021)',
    notes: 'Historia oficial exhaustiva escrita por el líder de la Security Technology Group de NIST. Documenta el ocaso de DES (ataques DESCHALL y EFF Deep Crack), el fracaso del Clipper Chip (SKIPJACK), la transición a 3DES, las conferencias de candidatos (15 postulantes, 5 finalistas) y la selección final de Rijndael por su rendimiento superior en tarjetas inteligentes y resistencia a ataques de canal lateral.',
  },
  {
    id: 'sitraka2024_aes_modes',
    topic: 'Evaluación de Modos de Operación AES (ECB, CBC, CFB, OFB, CTR, GCM) y Entropía',
    category: 'Artículo Científico (Journal)',
    author: 'Sitraka, R. R., & Malalatiana, R. H.',
    year: '2024',
    title: 'Evaluations of Crypto-System AES Using Multiple Bloc Ciphering Mode',
    source: 'Applied Engineering, 8(1), 14–30',
    doiOrUrl: 'https://doi.org/10.11648/j.ae.20240801.12',
    displayUrlLabel: 'SciencePG - Applied Engineering (docs/references/subreferences/Evaluations_of_Crypto-System_AES_Using_Multiple_Bl.pdf)',
    inTextCitation: '(Sitraka & Malalatiana, 2024)',
    notes: 'Estudio experimental riguroso sobre los 6 modos de operación de AES. Analiza el modo autenticado GCM con tag de autenticación sobre GF(2^128) para prevenir ataques de oráculo, la derivación de claves con SHA-256 y métricas estadísticas: histogramas planos, NPCR (99.61%), UACI (30.4%) y entropía de Shannon (H ≈ 7.64 / 8.0).',
  },
  {
    id: 'shakor2024_dynamic_aes_blockchain',
    topic: 'Cifrado Dinámico AES, Gestión de Claves con Blockchain y Curvas Elípticas (ECC)',
    category: 'Artículo Científico (Journal)',
    author: 'Shakor, M. Y., Khaleel, M. I., Safran, M., Alfarhood, S., & Zhu, M.',
    year: '2024',
    title: 'Dynamic AES Encryption and Blockchain Key Management: A Novel Solution for Cloud Data Security',
    source: 'IEEE Access, 12, 26334–26343',
    doiOrUrl: 'https://doi.org/10.1109/ACCESS.2024.3351119',
    displayUrlLabel: 'IEEE Access - DOI: 10.1109/ACCESS.2024.3351119 (docs/references/subreferences/Dynamic_AES_Encryption...)',
    inTextCitation: '(Shakor et al., 2024)',
    notes: 'Propone una arquitectura híbrida que combina generación dinámica de claves de sesión AES-256 mediante XOR de hashes SHA-256, encapsulamiento de claves con criptografía de curva elíptica (ECC) y almacenamiento descentralizado inmutable de claves en una Blockchain privada.',
  },
  {
    id: 'zhang2026_lens_sse',
    topic: 'Cifrado Simétrico con Búsqueda (SSE) y Grafo HNSW sobre Vectores Cifrados (LENS)',
    category: 'Artículo Científico (Journal)',
    author: 'Zhang, Y., Xu, Q., & Li, Y.',
    year: '2026',
    title: 'LENS: A graph-based ciphertext semantic retrieval scheme with lightweight representations',
    source: 'Information Sciences, 761, 124169',
    doiOrUrl: 'https://doi.org/10.1016/j.ins.2026.124169',
    displayUrlLabel: 'Elsevier Information Sciences (docs/references/subreferences/1-s2.0-S002002552601100X-main.pdf)',
    inTextCitation: '(Zhang, Xu, & Li, 2026)',
    notes: 'Esquema de recuperación semántica sobre datos cifrados en la nube (Searchable Symmetric Encryption - SSE) mediante navegación en grafos HNSW y producto escalar seguro (EASPE), demostrando seguridad formal IND2-CKA bajo perfil de fuga controlado.',
  },
  {
    id: 'kanwal2022_orthogonal_hill',
    topic: 'Cifrado de Hill con Matrices Ortogonales y Mapas Caóticos (Henon y Tent)',
    category: 'Artículo Científico (Journal)',
    author: 'Kanwal, S., Inam, S., Othman, M. T. B., Waqar, A., Ibrahim, M., Nawaz, F., Nawaz, Z., & Hamam, H.',
    year: '2022',
    title: 'An Effective Color Image Encryption Based on Henon Map, Tent Chaotic Map, and Orthogonal Matrices',
    source: 'Sensors, 22(12), 4359',
    doiOrUrl: 'https://doi.org/10.3390/s22124359',
    displayUrlLabel: 'MDPI Sensors - DOI: 10.3390/s22124359 (docs/references/subreferences/sensors-22-04359-v3.pdf)',
    inTextCitation: '(Kanwal et al., 2022)',
    notes: 'Optimización del cifrado de Hill clásico mediante generación de matrices clave ortogonales 3x3 a partir de ecuaciones de plano (A^t A = I), combinadas con permutación de Henon y difusión con mapa tent caótico, logrando espacio de clave > 2^240.',
  },
  {
    id: 'salman2024_gaussian_hill',
    topic: 'Cifrado de Hill Extendido con Enteros Gaussianos para Sistemas Bancarios',
    category: 'Artículo Científico (Journal)',
    author: 'Salman, S. A., Mohialden, Y. M., Abdulhameed, A., & Hussien, N. M.',
    year: '2024',
    title: 'A Novel Method for Hill Cipher Encryption and Decryption Using Gaussian Integers Implemented in Banking Systems',
    source: 'Iraqi Journal for Computer Science and Mathematics, 5(1), 277–284',
    doiOrUrl: 'https://doi.org/10.52866/ijcsm.2024.05.01.019',
    displayUrlLabel: 'IJCSM - DOI: 10.52866/ijcsm.2024.05.01.019 (docs/references/subreferences/A Novel Method for Hill...)',
    inTextCitation: '(Salman et al., 2024)',
    notes: 'Extensión matemática del Cifrado de Hill utilizando números complejos en el anillo de enteros gaussianos Z[i] mod 26 para transacciones bancarias, implementado con NumPy y Pandas y resistente a ataques de texto claro conocido.',
  },
  {
    id: 'ullman1988_data_structures',
    topic: 'Estructuras de Datos, Tablas de Dispersión y Algoritmos de Hashing Clásico',
    category: 'Libro de Texto Base',
    author: 'Ullman, J. D., Aho, A. V., & Hopcroft, J. E.',
    year: '1988',
    title: 'Estructura de Datos y Algoritmos',
    source: 'Addison-Wesley Iberoamericana, México D.F.',
    doiOrUrl: 'https://archive.org/details/data-structures-and-algorithms-aho-hopcroft-ullman',
    displayUrlLabel: 'Aho, Hopcroft & Ullman - Addison-Wesley (1988)',
    inTextCitation: '(Ullman, Aho & Hopcroft, 1988)',
    notes: 'Tratado clásico fundacional sobre estructuras de dispersión en memoria: cálculo de direcciones por residuo modular H(K)=(K mod N)+1, pliegue, cuadrado medio y resolución de colisiones mediante direccionamiento abierto (prueba lineal, cuadrática, doble hash) y encadenamiento.',
  },
  {
    id: 'carter_wegman1979_universal_hashing',
    topic: 'Clases Universales de Funciones Hash y Doble Dispersión Óptima',
    category: 'Artículo Científico (Journal)',
    author: 'Carter, J. L., & Wegman, M. N.',
    year: '1979',
    title: 'Universal Classes of Hash Functions',
    source: 'Journal of Computer and System Sciences, 18(2), 143-154',
    doiOrUrl: 'https://doi.org/10.1016/0022-0000(79)90044-8',
    displayUrlLabel: 'JCSS - DOI: 10.1016/0022-0000(79)90044-8 (IBM Thomas J. Watson)',
    inTextCitation: '(Carter & Wegman, 1979)',
    notes: 'Demostración matemática de clases de hashing universal y análisis formal de dispersión uniforme en esquemas de doble hashing (Doble Dirección), eliminando el agrupamiento primario.',
  },
  {
    id: 'stevens2017_shattered_sha1',
    topic: 'Criptoanálisis de SHA-1: Primera Colisión Práctica Idéntica (SHAttered)',
    category: 'Artículo Científico (Journal)',
    author: 'Stevens, M., Bursztein, E., Karpman, P., Albertini, A., & Markov, Y.',
    year: '2017',
    title: 'The First Collision for Full SHA-1',
    source: 'Advances in Cryptology – CRYPTO 2017, Lecture Notes in Computer Science (Vol. 10401, pp. 570-596). Springer, Cham',
    doiOrUrl: 'https://doi.org/10.1007/978-3-319-63688-7_19',
    displayUrlLabel: 'Google Research & CWI Amsterdam - SHAttered (2017)',
    inTextCitation: '(Stevens et al. / Google SHAttered, 2017)',
    notes: 'Hito histórico que demostró la ruptura práctica de SHA-1 generando dos archivos PDF con distinto contenido visual pero con exactamente la misma firma y hash SHA-1 de 160 bits (requiriendo 9×10^18 cálculos SHA-1 con GPU), provocando su descarte definitivo en navegadores y PKI.',
  },
  {
    id: 'fips202_sha3_keccak',
    topic: 'Estándar SHA-3: Construcción Esponja y Funciones Permutadas Keccak',
    category: 'Estándar Internacional / Normativa',
    author: 'National Institute of Standards and Technology (NIST)',
    year: '2015',
    title: 'SHA-3 Standard: Permutation-Based Hash and Extendable-Output Functions',
    source: 'Federal Information Processing Standards Publication (FIPS PUB 202), Gaithersburg, MD, EE. UU.',
    doiOrUrl: 'https://doi.org/10.6028/NIST.FIPS.202',
    displayUrlLabel: 'NIST FIPS PUB 202 - Estándar Oficial SHA-3 (Keccak)',
    inTextCitation: '(NIST FIPS PUB 202 / SHA-3, 2015)',
    notes: 'Especificación de la familia SHA-3 desarrollada por Bertoni, Daemen, Peeters y Van Assche mediante construcción esponja (fases de absorción y exprimido), inmune a ataques de extensión de longitud e implementada en aceleradores IP de hardware como Barco Silex.',
  },
  {
    id: 'polania2024_ssltls',
    topic: 'Protocolo Handshake SSL/TLS (8 Pasos), Subprotocolos, Certificados X.509 y Taxonomía de Ataques MITM',
    category: 'Artículo Científico (Journal)',
    author: 'Polanía Tovar, C. R.',
    year: '2024',
    title: 'Determinación de actividades y vulnerabilidades SSL/TLS y de encriptación (Determining SSL/TLS and encryption activities and vulnerabilities)',
    source: 'Revista Agunkuyâa, Volumen 14, Número 1, pp. 27–47. Fundación Universitaria del Área Andina. ISSN: 2027-9574',
    doiOrUrl: 'https://revia.areandina.edu.co/index.php/Cc/article/view/2415',
    displayUrlLabel: 'Revista Agunkuyâa Vol. 14 Núm. 1 (pp. 27-47, 2024) - Fundación Universitaria del Área Andina',
    inTextCitation: '(Polanía Tovar, 2024, pp. 27–47)',
    notes: 'Artículo académico base del examen final: detalla los 4 subprotocolos de SSL/TLS (Handshake, Record, Cipher Spec, Alert), los 8 pasos formales del Handshake (donde actúan la criptografía asimétrica y simétrica), la selección dinámica de Ciphersuites, firmas digitales MAC/DSA, niveles de validación DV/OV/EV y el desglose de ataques pasivos y activos (MITM, CBC, Compression, Export Key, Implementation Error, Renegotiation, ataque a Ciphersuites, FREAK 512 bits y Cross-protocol ECC).',
  },
  {
    id: 'rfc5246_tls12',
    topic: 'Especificación Oficial del Protocolo TLS Versión 1.2 y Flujo de Mensajes Handshake',
    category: 'Estándar Internacional / Normativa',
    author: 'Dierks, T., & Rescorla, E.',
    year: '2008',
    title: 'The Transport Layer Security (TLS) Protocol Version 1.2',
    source: 'RFC 5246, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc5246',
    displayUrlLabel: 'IETF RFC Editor - RFC 5246 (TLS 1.2 Specification)',
    inTextCitation: '(Dierks & Rescorla / IETF RFC 5246, 2008)',
    notes: 'Estándar oficial de TLS 1.2 utilizado en el laboratorio de análisis de tráfico en Wireshark (Puerto 443), definiendo la transición crítica en ClientKeyExchange, ChangeCipherSpec y Finished.',
  },
  {
    id: 'iana_rfc6335_ports',
    topic: 'Asignación Oficial de Puertos de Transporte TCP/UDP y Servicios Seguros vs Inseguros',
    category: 'Estándar Internacional / Normativa',
    author: 'Cotton, M., Eggert, L., Touch, J., Westerlund, M., & Cheshire, S. (IANA)',
    year: '2011',
    title: 'Internet Assigned Numbers Authority (IANA) Procedures for the Management of the Service Name and Transport Protocol Port Number Registry',
    source: 'RFC 6335 / BCP 165, Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://www.rfc-editor.org/rfc/rfc6335',
    displayUrlLabel: 'IETF RFC 6335 & IANA Service Name and Port Registry',
    inTextCitation: '(Cotton et al. / IETF RFC 6335, 2011)',
    notes: 'Normativa que clasifica los 65,535 puertos lógicos en Puertos Bien Conocidos (0–1023, como 80 HTTP, 443 HTTPS, 22 SSH/SFTP, 21 FTP, 23 Telnet, 25 SMTP), Puertos Registrados (1024–49151) y Puertos Dinámicos/Efímeros (49152–65535).',
  },
  {
    id: 'netflix_kvdal_cassandra',
    topic: 'Caso Netflix: Persistencia Políglota, Capa de Abstracción Clave-Valor (KV DAL), Apache Cassandra y EVCache',
    category: 'Artículo Científico (Journal)',
    author: 'Lakshman, A., Malik, P., & Netflix Technology Engineering',
    year: '2023',
    title: 'Cassandra: A Decentralized Structured Storage System & Introducing Netflix Key-Value Data Abstraction Layer (KV DAL)',
    source: 'ACM SIGOPS Operating Systems Review, 44(2), 35–40 & Netflix TechBlog Architecture Series',
    doiOrUrl: 'https://netflixtechblog.com/introducing-netflixs-key-value-data-abstraction-layer-1ea8a0a11b30',
    displayUrlLabel: 'Netflix TechBlog & ACM SIGOPS - Key-Value Data Abstraction Layer',
    inTextCitation: '(Lakshman & Malik, 2010; Netflix TechBlog, 2023)',
    notes: 'Documentación oficial de ingeniería de Netflix: explica su arquitectura de microservicios con persistencia políglota, el uso de Apache Cassandra para almacenar el historial de visualización y preferencias en bruto, EVCache (clave-valor en memoria) para lectura en milisegundos, Amazon Aurora para facturación ACID y el modelo de mapa de dos niveles (tabla hash con ID hasheado) en su KV Data Abstraction Layer.',
  },
  {
    id: 'openssl_cli_manual',
    topic: 'Manual Oficial de Línea de Comandos OpenSSL (genrsa, rsa, pkeyutl, dgst, enc)',
    category: 'Estándar Internacional / Normativa',
    author: 'The OpenSSL Project',
    year: '2024',
    title: 'OpenSSL Cryptography and SSL/TLS Toolkit: Command Line Manual (Version 3.3)',
    source: 'OpenSSL Foundation Official Documentation',
    doiOrUrl: 'https://docs.openssl.org/master/man1/',
    displayUrlLabel: 'OpenSSL.org - Manual Oficial de Comandos CLI (genrsa, rsa, pkeyutl, dgst)',
    inTextCitation: '(The OpenSSL Project, 2024)',
    notes: 'Referencia técnica verificable de los comandos utilizados en laboratorio para generación de claves privadas RSA (openssl genrsa), extracción de claves públicas (openssl rsa -pubout), cifrado/descifrado asimétrico (openssl pkeyutl) y auditoría de integridad SHA-256 (openssl dgst -sha256).',
  },
  {
    id: 'inacal_iso27001_2022',
    topic: 'Norma Técnica Peruana NTP-ISO/IEC 27001:2022: Seguridad de la Información, Ciberseguridad y Control A.8.24 (Criptografía)',
    category: 'Norma Técnica Nacional e Internacional',
    author: 'Instituto Nacional de Calidad (INACAL) & International Organization for Standardization (ISO/IEC)',
    year: '2022',
    title: 'Norma Técnica Peruana NTP-ISO/IEC 27001:2022. Seguridad de la información, ciberseguridad y protección de la privacidad — Sistemas de gestión de seguridad de la información — Requisitos',
    source: 'Dirección de Normalización - INACAL, Lima, Perú. (Alineada con ISO/IEC 27001:2022 e ISO/IEC 27002:2022)',
    doiOrUrl: 'https://www.inacal.gob.pe/',
    displayUrlLabel: 'INACAL - Catálogo Oficial de Normas Técnicas Peruanas (NTP-ISO/IEC 27001:2022)',
    inTextCitation: '(INACAL / ISO/IEC 27001, 2022)',
    notes: 'Norma técnica nacional que adopta el estándar internacional ISO/IEC 27001:2022 en el Perú. En el Anexo A (reorganizado en 4 temas: Organizacional, Personas, Físico y Tecnológico) destaca el Control Tecnológico A.8.24 ("Uso de la criptografía"), el cual exige definir reglas para la utilización de la criptografía y la gestión integral de claves a lo largo de todo su ciclo de vida (generación, almacenamiento seguro en HSM/TPM, distribución, rotación, revocación y destrucción segura), complementado por el Control A.8.20 ("Seguridad en redes") para el uso de canales cifrados como TLS.',
  },
  {
    id: 'ccn_stic_825_ens',
    topic: 'Guía CCN-STIC 825: Esquema Nacional de Seguridad (ENS) y Correspondencia con Certificaciones ISO/IEC 27001',
    category: 'Guía de Seguridad Gubernamental / Estándar',
    author: 'Centro Criptológico Nacional (CCN)',
    year: '2026',
    title: 'Guía de Seguridad de las TIC CCN-STIC 825: Esquema Nacional de Seguridad — Certificaciones 27001',
    source: 'Centro Criptológico Nacional (CCN-CERT), Ministerio de la Presidencia, Justicia y Relaciones con las Cortes (España)',
    doiOrUrl: 'https://www.ccn-cert.cni.es/guias/guias-series-ccn-stic/800-guia-esquema-nacional-de-seguridad/825-ccn-stic-825-ens-certificaciones-27001/file.html',
    displayUrlLabel: 'CCN-CERT - Guía CCN-STIC 825 ENS y Certificaciones 27001',
    inTextCitation: '(Centro Criptológico Nacional [CCN], 2026)',
    notes: 'Documento técnico que establece la correspondencia formal entre los controles de ISO/IEC 27001:2022 y las medidas de seguridad del Esquema Nacional de Seguridad (ENS, Real Decreto 311/2022). Detalla la homologación y dimensionamiento de algoritmos criptográficos para las categorías Básica, Media y Alta: cifrado simétrico robusto (AES-256-GCM), firmas asimétricas seguras (RSA >= 3072 bits, ECDSA P-384, Ed25519) y funciones hash seguras (familia SHA-2 y SHA-3), prohibiendo algoritmos con colisiones conocidas como MD5 y SHA-1.',
  },
  {
    id: 'reniec_refirma_iofe_2023',
    topic: 'Infraestructura Oficial de Firma Electrónica (IOFE), RENIEC ReFirma PDF y Estándares de Firma Digital en el Perú',
    category: 'Documento Técnico Oficial del Estado Peruano',
    author: 'Registro Nacional de Identificación y Estado Civil (RENIEC) - Dirección de Certificación y Servicios Digitales (DCSD)',
    year: '2023',
    title: 'Documento Técnico DT-DCSD/SDSCD-011: Guía de Usuario — Software de Firma Digital ReFirma PDF (Versión 1.0)',
    source: 'Sub Dirección de Servicios de Certificación Digital (SDSCD) - RENIEC, Lima, Perú',
    doiOrUrl: 'https://www.reniec.gob.pe/',
    displayUrlLabel: 'RENIEC - Documento Técnico DT-DCSD/SDSCD-011 ReFirma PDF e IOFE',
    inTextCitation: '(RENIEC / DCSD, 2023)',
    notes: 'Manual técnico oficial del software de firma digital ReFirma PDF, acreditado ante INDECOPI como Autoridad Administrativa Competente (AAC) dentro de la Infraestructura Oficial de Firma Electrónica (IOFE), en concordancia con la Ley N° 27269 (Ley de Firmas y Certificados Digitales) y el D.S. N° 029-2021-PCM. Detalla la arquitectura de firma basada en tarjetas inteligentes (DNIe), comunicación APDU/PKCS#11, cálculo del hash SHA-256 en la aplicación cliente, firma del hash dentro del coprocesador criptográfico mediante RSA de 2048 bits sin extraer la clave privada, generación de contenedores PAdES-BES/LTV, sellado de tiempo (TSA) y verificación de vigencia y no-revocación en línea mediante CRL y protocolo OCSP.',
  },
  {
    id: 'defensoria_ciberdelincuencia_2023',
    topic: 'Informe Defensorial N° 001-2023-DP/ADHPD: La Ciberdelincuencia en el Perú, Ley N° 30096 y Salvaguardas Criptográficas Obligatorias',
    category: 'Informe Defensorial Oficial del Estado Peruano',
    author: 'Defensoría del Pueblo del Perú - Adjuntía para los Derechos Humanos y las Personas con Discapacidad (ADHPD)',
    year: '2023',
    title: 'Informe Defensorial N° 001-2023-DP/ADHPD: La Ciberdelincuencia en el Perú — Estrategias y Retos del Estado',
    source: 'Serie Informes Defensoriales, Primera Edición, Lima, Perú. (Alineado con Ley N° 30096, Ley N° 30171 y Resolución SBS N° 504-2021)',
    doiOrUrl: 'https://www.defensoria.gob.pe/informes-defensoriales/',
    displayUrlLabel: 'Defensoría del Pueblo del Perú - Informe Defensorial N° 001-2023-DP/ADHPD',
    inTextCitation: '(Defensoría del Pueblo del Perú, 2023)',
    notes: 'Investigación exhaustiva sobre la ciberdelincuencia y la protección de derechos fundamentales en entornos digitales peruanos. Analiza la tipificación penal bajo la Ley N° 30096 (Ley de Delitos Informáticos) modificada por Ley N° 30171: fraude informático (Art. 8, el delito más recurrente en banca con más del 70% de denuncias), suplantación de identidad (Art. 9), acceso ilícito (Art. 2) e interceptación no autorizada (Art. 3). Establece el rol mandatorio de la criptografía (cifrado en reposo AES-256, cifrado en tránsito TLS 1.3 y firmas digitales seguras) y de la autenticación reforzada/MFA (Resolución SBS N° 504-2021) como controles tecnológicos ineludibles para mitigar Phishing, Smishing, SIM Swapping y ataques Man-in-the-Middle.',
  },
  {
    id: 'shattered_sha1_2017',
    topic: 'Ataque SHAttered: La Primera Colisión Práctica contra SHA-1 Completo y la Necesidad de Migración a SHA-256 y SHA-3',
    category: 'Artículo Científico (Conferencia CRYPTO)',
    author: 'Stevens, M., Bursztein, E., Karpman, P., Albertini, A., & Markov, Y.',
    year: '2017',
    title: 'The First Collision for Full SHA-1',
    source: 'Advances in Cryptology – CRYPTO 2017, Lecture Notes in Computer Science (LNCS), Vol. 10401, pp. 570–596. Springer, Cham',
    doiOrUrl: 'https://doi.org/10.1007/978-3-319-63688-7_19',
    displayUrlLabel: 'CRYPTO 2017 & CWI/Google - SHAttered: The First Collision for Full SHA-1',
    inTextCitation: '(Stevens et al. / SHAttered, 2017)',
    notes: 'Hito histórico en el criptoanálisis de funciones hash: demostración práctica de dos archivos PDF visualmente diferentes con el mismo resumen criptográfico SHA-1 ("38762cf7f55934b34d179ae6a4c80cadccbb7f0a"), alcanzada con un costo computacional de 2^63.1 evaluaciones de la función de compresión (aproximadamente 9 trillones de operaciones SHA-1, equivalente a 6,500 años de cómputo en CPU y 110 años en GPU). Este ataque probó que SHA-1 es inseguro para firmas digitales y certificados SSL/TLS, acelerando su revocación definitiva en navegadores, sistemas operativos y normativas de seguridad.',
  },
  {
    id: 'vaughn_borowczak_sac_2024',
    topic: 'Criterio Estricto de Avalancha (SAC) en SHA-256 y Resistencia a Ataques de Inversión',
    category: 'Artículo Científico (Journal)',
    author: 'Vaughn, R., & Borowczak, M.',
    year: '2024',
    title: 'Strict Avalanche Criterion of SHA-256 and Sub-Function-Removed Variants',
    source: 'Cryptography, Volumen 8, Número 3, Artículo 40, pp. 1–12. MDPI. ISSN: 2410-387X',
    doiOrUrl: 'https://doi.org/10.3390/cryptography8030040',
    displayUrlLabel: 'MDPI Cryptography - Strict Avalanche Criterion of SHA-256 (2024)',
    inTextCitation: '(Vaughn & Borowczak, 2024)',
    notes: 'Estudio matemático y experimental que demuestra que la función hash estándar SHA-256 cumple con alta precisión el Criterio Estricto de Avalancha (SAC - Strict Avalanche Criterion): al modificar un único bit en el mensaje de entrada, cada bit del resumen de 256 bits cambia con una probabilidad exacta de p = 0.5 (50%), garantizando máxima difusión y frustrando ataques basados en aproximaciones lineales o diferenciales.',
  },
  {
    id: 'softsolution_hash_utp_2024',
    topic: 'Técnicas de Hashing y Dispersión para Protección de Datos e Indexación en Tiempo Constante O(1)',
    category: 'Artículo Científico / Grupo de Investigación',
    author: 'Sánchez, S., Domínguez, P., Velásquez, L., & Tejedor-Morales, M. Y.',
    year: '2024',
    title: 'Hashing: Técnicas y Hash para la Protección de Datos',
    source: 'SoftSolution Group, Universidad Tecnológica de Panamá (UTP), Centro Regional de Coclé',
    doiOrUrl: 'https://utp.ac.pa/',
    displayUrlLabel: 'Universidad Tecnológica de Panamá - SoftSolution Group: Hashing y Protección de Datos',
    inTextCitation: '(Sánchez, Domínguez, Velásquez & Tejedor-Morales, 2024)',
    notes: 'Análisis comparativo entre el hashing en estructuras de datos clásicas (Residuo, Cuadrado Medio, Plegamiento y técnicas de resolución de colisiones por direccionamiento abierto frente a encadenamiento) y las funciones hash criptográficas unidireccionales (OWHF). Examina el balance entre velocidad de recuperación en tiempo constante O(1) y robustez frente a colisiones maliciosas.',
  },
  {
    id: 'ramio_criptografia_clasica_2020',
    topic: 'Criptosistemas Clásicos: Cifrados Monoalfabéticos, Polialfabéticos, Transposiciones y Criptoanálisis de Frecuencias',
    category: 'Libro / Manual Académico',
    author: 'Ramió Aguirre, J.',
    year: '2020',
    title: 'Criptosistemas Clásicos: Técnicas de Sustitución, Transposición y Métodos de Criptoanálisis',
    source: 'Universidad Politécnica de Madrid (UPM) y Red Temática de Seguridad de la Información (CriptoRed)',
    doiOrUrl: 'http://www.criptored.upm.es/',
    displayUrlLabel: 'CriptoRed UPM - Manual y Tratado de Criptosistemas Clásicos (Ramió Aguirre)',
    inTextCitation: '(Ramió Aguirre, 2020)',
    notes: 'Tratado de referencia sobre criptografía clásica: detalla los sistemas de sustitución monoalfabética (César, Afín), sustitución polialfabética (Disco de Alberti, Tabula Recta de Trithemius, Vigenère, Beaufort, Autoclave), sustitución digrámica (Playfair 5x5 con letra comodín), cifrado matricial de Hill, cifrados de transposición (series numéricas m1/m2/m3, filas con comodín, columnar simple y doble, escítala espartana) y técnicas de criptoanálisis estadístico (Test de Kasiski e Índice de Coincidencia de Friedman).',
  },
  {
    id: 'pqc_electronics_2026',
    topic: 'Criptografía Post-Cuántica (PQC), Algoritmos de Shor y Grover y Transición de Estándares NIST (FIPS 203, 204, 205)',
    category: 'Artículo Científico (Review)',
    author: 'Sookhak, M., et al.',
    year: '2026',
    title: 'Post-Quantum Cryptography and State-of-the-Art Migration: Security, Performance, and Implementation Challenges',
    source: 'Electronics, Volumen 15, Número 4, Artículo 1447, pp. 1–54. MDPI. ISSN: 2079-9292',
    doiOrUrl: 'https://doi.org/10.3390/electronics15041447',
    displayUrlLabel: 'MDPI Electronics - Post-Quantum Cryptography Migration (2026)',
    inTextCitation: '(Sookhak et al. / Electronics, 2026)',
    notes: 'Panorama exhaustivo sobre la amenaza de los computadores cuánticos: el algoritmo de Shor rompe RSA, DSA y ECDH en tiempo polinómico O(log N), mientras que el algoritmo de Grover reduce a la mitad la seguridad efectiva de las funciones hash (de 256 a 128 bits cuánticos) y del cifrado simétrico AES (de 256 a 128 bits). Detalla los nuevos estándares del NIST: FIPS 203 (ML-KEM basado en retículos), FIPS 204 (ML-DSA basado en retículos) y FIPS 205 (SLH-DSA basado en árboles de hash sin dependencias algebraicas) y los esquemas de migración híbrida clásica-cuántica.',
  },
  {
    id: 'peru_ds016_2024_jus',
    topic: 'Reglamento de la Ley N° 29733 de Protección de Datos Personales (Arts. 46, 47, 48, 51 y 52)',
    author: 'Ministerio de Justicia y Derechos Humanos [MINJUSDH]',
    year: '2024',
    title: 'Decreto Supremo N° 016-2024-JUS: Reglamento de la Ley N° 29733, Ley de Protección de Datos Personales (vigente desde el 31 de marzo de 2025)',
    source: 'Diario Oficial El Peruano',
    doiOrUrl: 'https://www.gob.pe/minjus',
    displayUrlLabel: 'gob.pe/minjus (D.S. 016-2024-JUS)',
    inTextCitation: '(MINJUSDH, 2024)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Establece obligaciones técnicas sobre control de accesos y trazabilidad (Art. 46), documento de seguridad (Art. 47), almacenamiento y respaldos (Arts. 48 y 51) y transferencia electrónica cifrada (Art. 52) bajo neutralidad tecnológica.',
  },
  {
    id: 'pcm_rsgtd_003_2023',
    topic: 'Obligatoriedad de SGSI con NTP-ISO/IEC 27001 en la Administración Pública',
    author: 'Presidencia del Consejo de Ministros [PCM] - Secretaría de Gobierno y Transformación Digital',
    year: '2023',
    title: 'Resolución de Secretaría de Gobierno y Transformación Digital N° 003-2023-PCM/SGTD',
    source: 'Plataforma Digital Única del Estado Peruano (gob.pe)',
    doiOrUrl: 'https://www.gob.pe/pcm',
    displayUrlLabel: 'gob.pe/pcm (R.S.G.T.D. 003-2023)',
    inTextCitation: '(PCM - SGTD, 2023)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Dispone la implementación obligatoria de un Sistema de Gestión de Seguridad de la Información basado en NTP-ISO/IEC 27001 en las entidades públicas del Sistema Nacional de Transformación Digital.',
  },
  {
    id: 'minsa_rm673_2025_sihce',
    topic: 'Seguridad de Datos Sensibles de Salud en Historias Clínicas Electrónicas (SIHCE)',
    author: 'Ministerio de Salud [MINSA]',
    year: '2025',
    title: 'Resolución Ministerial N° 673-2025/MINSA: Documento de Seguridad del Sistema de Información de Historias Clínicas Electrónicas (SIHCE)',
    source: 'Plataforma Digital Única del Estado Peruano (gob.pe)',
    doiOrUrl: 'https://www.gob.pe/minsa',
    displayUrlLabel: 'gob.pe/minsa (R.M. 673-2025)',
    inTextCitation: '(MINSA, 2025)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Define controles de confidencialidad, integridad y gestión de accesos para datos clínicos sensibles en el marco de la Ley N° 29733.',
  },
  {
    id: 'nist_sp800_38d_gcm',
    topic: 'Cifrado Autenticado en Modo Galois/Counter (AES-GCM, Nonce de 96 bits y Tag de 128 bits)',
    author: 'Dworkin, M.',
    year: '2007',
    title: 'Recommendation for Block Cipher Modes of Operation: Galois/Counter Mode (GCM) and GMAC (NIST Special Publication 800-38D)',
    source: 'National Institute of Standards and Technology (NIST)',
    doiOrUrl: 'https://doi.org/10.6028/NIST.SP.800-38D',
    displayUrlLabel: 'NIST SP 800-38D (DOI)',
    inTextCitation: '(Dworkin / NIST SP 800-38D, 2007)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Especificación técnica de AES-GCM (AEAD): exige Nonce único de 96 bits, produce etiqueta GHASH de 128 bits y autentica datos asociados (AAD).',
  },
  {
    id: 'pci_dss_tokenization_v4',
    topic: 'Seguridad de Datos Bancarios, Tarjetas de Pago y Tokenización (PCI DSS v4.0)',
    author: 'PCI Security Standards Council',
    year: '2022',
    title: 'Payment Card Industry Data Security Standard (PCI DSS) Version 4.0 and Tokenization Product Security Guidelines',
    source: 'PCI Security Standards Council',
    doiOrUrl: 'https://www.pcisecuritystandards.org/',
    displayUrlLabel: 'PCI SSC (PCI DSS v4.0)',
    inTextCitation: '(PCI SSC, 2022)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Estándar global para proteger datos de titulares de tarjetas (PAN y CVV) mediante cifrado fuerte en tránsito y reposo, tokenización y arquitectura de defensa en profundidad.',
  },
  {
    id: 'ccn_stic_807_criptologia',
    topic: 'Criptología de Empleo en el Esquema Nacional de Seguridad (Algoritmos, Parámetros y Refuerzo R1)',
    author: 'Centro Criptológico Nacional [CCN]',
    year: '2023',
    title: 'Guía de Seguridad de las TIC CCN-STIC 807: Criptología de Empleo en el Esquema Nacional de Seguridad',
    source: 'Centro Criptológico Nacional (CCN-CERT, Ministerio de Defensa de España)',
    doiOrUrl: 'https://www.ccn-cert.cni.es/es/guias/guias-series-ccn-stic/guias-de-acceso-publico-ccn-stic.html',
    displayUrlLabel: 'CCN-CERT (Guía CCN-STIC 807)',
    inTextCitation: '(CCN, 2023)',
    category: 'Guía de Seguridad Gubernamental / Estándar',
    notes: 'Establece los algoritmos, longitudes de clave y parámetros criptográficos autorizados por el CCN para confidencialidad, firma electrónica, sellos de tiempo, copias de seguridad, medios extraíbles y cifrado de disco (Refuerzo R1).',
  },
  {
    id: 'gusella_zatti_berkeley_1989',
    topic: 'Sincronización de Relojes Distribuida y Tolerancia a Fallos (Algoritmo de Berkeley)',
    author: 'Gusella, R., & Zatti, S.',
    year: '1989',
    title: 'The accuracy of the clock synchronization achieved by TEMPO in Berkeley UNIX 4.3BSD',
    source: 'IEEE Transactions on Software Engineering, 15(7), 847-853',
    doiOrUrl: 'https://doi.org/10.1109/32.29484',
    displayUrlLabel: 'IEEE TSE (Algoritmo de Berkeley)',
    inTextCitation: '(Gusella & Zatti, 1989)',
    category: 'Artículo Científico (Journal)',
    notes: 'Define el Algoritmo de Berkeley para sincronización interna de relojes mediante un nodo coordinador que descarta lecturas fuera de umbral por tolerancia a fallos, promedia los relojes válidos y distribuye ajustes relativos.',
  },
  {
    id: 'peru_ds052_2008_pcm_iofe',
    topic: 'Reglamento de la Ley N° 27269: Firma Digital (IOFE) vs Firma Electrónica Simple',
    author: 'Presidencia del Consejo de Ministros [PCM]',
    year: '2008',
    title: 'Decreto Supremo N° 052-2008-PCM: Reglamento de la Ley de Firmas y Certificados Digitales (Ley N° 27269)',
    source: 'Diario Oficial El Peruano (Normas Legales)',
    doiOrUrl: 'https://www.gob.pe/indecopi',
    displayUrlLabel: 'gob.pe/indecopi (D.S. 052-2008-PCM)',
    inTextCitation: '(PCM, 2008)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Establece que solo la firma digital generada dentro de la IOFE (acreditada por INDECOPI) posee la misma validez y eficacia jurídica que la firma manuscrita, diferenciándola de una firma electrónica simple como una imagen escaneada.',
  },
  {
    id: 'nist_sp800_63b_auth',
    topic: 'Gestión Segura de Contraseñas, Hashing con Sal y Autenticación (NIST SP 800-63B)',
    author: 'Grassi, P. A., Fenton, J. L., Newton, E. M., Perlner, R. A., Regenscheid, A. R., & Burr, W. E.',
    year: '2017',
    title: 'Digital Identity Guidelines: Authentication and Lifecycle Management (NIST Special Publication 800-63B)',
    source: 'National Institute of Standards and Technology (NIST)',
    doiOrUrl: 'https://doi.org/10.6028/NIST.SP.800-63b',
    displayUrlLabel: 'NIST SP 800-63B (DOI)',
    inTextCitation: '(Grassi et al. / NIST SP 800-63B, 2017)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Estándar técnico que prohíbe almacenar contraseñas en texto plano, exige hashing con sal y funciones derivadoras resistentes (PBKDF2, scrypt, Argon2), respalda el uso de gestores de contraseñas y define requisitos de longitud mínima y MFA.',
  },
  {
    id: 'microsoft_sam_dpapi_bitlocker',
    topic: 'Almacenamiento de Hashes (SAM), Protección de Claves (DPAPI) y Cifrado de Disco (BitLocker)',
    author: 'Microsoft Corporation',
    year: '2024',
    title: 'Windows Security Documentation: Security Account Manager (SAM), Data Protection API (DPAPI) and BitLocker Drive Encryption',
    source: 'Microsoft Learn',
    doiOrUrl: 'https://learn.microsoft.com/en-us/windows/security/',
    displayUrlLabel: 'Microsoft Learn (SAM, DPAPI y BitLocker)',
    inTextCitation: '(Microsoft Corporation, 2024)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Documentación oficial sobre cómo Windows almacena hashes de contraseñas en la base de datos SAM, protege credenciales de aplicaciones mediante DPAPI y cifra volúmenes en reposo con BitLocker.',
  },
  {
    id: 'apple_platform_security_keychain',
    topic: 'Almacén Cifrado de Credenciales en macOS e iOS (Keychain y Secure Enclave)',
    author: 'Apple Inc.',
    year: '2024',
    title: 'Apple Platform Security: Keychain Data Protection and Hardware-Backed Key Management',
    source: 'Apple Support Documentation',
    doiOrUrl: 'https://support.apple.com/guide/security/welcome/web',
    displayUrlLabel: 'Apple Platform Security (Keychain)',
    inTextCitation: '(Apple Inc., 2024)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Detalla el cifrado de credenciales en Keychain usando AES-256-GCM y la custodia de llaves en hardware seguro (Secure Enclave).',
  },
  {
    id: 'peru_dl1412_gobierno_digital',
    topic: 'Ley de Gobierno Digital e Identidad Digital Nacional (ID GOB.PE e ID Perú)',
    author: 'Presidencia del Consejo de Ministros [PCM]',
    year: '2018',
    title: 'Decreto Legislativo N° 1412, Ley de Gobierno Digital, y su Reglamento aprobado por Decreto Supremo N° 029-2021-PCM',
    source: 'Diario Oficial El Peruano (Normas Legales)',
    doiOrUrl: 'https://www.gob.pe/pcm',
    displayUrlLabel: 'gob.pe/pcm (D.L. 1412 y D.S. 029-2021-PCM)',
    inTextCitation: '(PCM, 2018, 2021)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Establece el marco de gobernanza de identidad digital en el Perú y crea la Plataforma Nacional de Autenticación (ID GOB.PE), designando a RENIEC como gestor de la identidad digital para ciudadanos peruanos mediante ID Perú.',
  },
  {
    id: 'reniec_idperu_mpv_2024',
    topic: 'Plataforma de Autenticación ID Perú y Mesa de Partes Virtual del RENIEC',
    author: 'Registro Nacional de Identificación y Estado Civil [RENIEC]',
    year: '2024',
    title: 'Plataforma Nacional de Autenticación de la Identidad Digital (ID Perú) y Mesa de Partes Virtual Institucional',
    source: 'Portal Oficial del RENIEC (idperu.reniec.gob.pe / gob.pe/reniec)',
    doiOrUrl: 'https://idperu.reniec.gob.pe/',
    displayUrlLabel: 'idperu.reniec.gob.pe (RENIEC)',
    inTextCitation: '(RENIEC, 2024)',
    category: 'Documento Técnico Oficial del Estado Peruano',
    notes: 'Describe los mecanismos de autenticación de ciudadanos mediante DNIe (certificado digital en chip con PIN de 6 dígitos) y aplicación móvil ID Perú con biometría facial y prueba de vida para trámites en línea y Mesa de Partes Virtual.',
  },
  {
    id: 'rfc4880_openpgp',
    topic: 'Estándar OpenPGP: Formato de Claves, Cifrado Híbrido, S2K y Firmas Digitales (RFC 4880)',
    author: 'Callas, J., Donnerhacke, L., Finney, H., Shaw, D., & Thayer, R.',
    year: '2007',
    title: 'OpenPGP Message Format (RFC 4880)',
    source: 'Internet Engineering Task Force (IETF)',
    doiOrUrl: 'https://datatracker.ietf.org/doc/html/rfc4880',
    displayUrlLabel: 'IETF RFC 4880 (OpenPGP)',
    inTextCitation: '(Callas et al. / RFC 4880, 2007)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Especificación oficial de OpenPGP que sustenta GnuPG y Kleopatra: pares de claves primaria/subclave, protección de clave secreta con S2K, formato ASCII Armor (.asc), cifrado híbrido con clave de sesión y certificados de revocación.',
  },
  {
    id: 'gpg4win_kleopatra_manual',
    topic: 'Manual Oficial de Kleopatra (Gpg4win) para Gestión de Certificados OpenPGP y X.509',
    author: 'Gpg4win Initiative',
    year: '2024',
    title: 'Gpg4win Compendium: Kleopatra Certificate Manager for OpenPGP and S/MIME (X.509)',
    source: 'Gpg4win / The GnuPG Project',
    doiOrUrl: 'https://www.gpg4win.org/doc/en/gpg4win-compendium.html',
    displayUrlLabel: 'gpg4win.org (Compendium Kleopatra)',
    inTextCitation: '(Gpg4win Initiative, 2024)',
    category: 'Estándar Internacional / Normativa',
    notes: 'Guía oficial sobre creación de pares de claves, verificación de huellas digitales (fingerprint), certificación de confianza (Web of Trust), firmado/cifrado de archivos (.gpg/.asc) y revocación en Kleopatra.',
  },
];


export const ENCYCLOPEDIA_ARTICLES: EncyclopediaArticle[] = [
  {
    id: 'playfair',
    title: 'Cifrador de Playfair (Matriz 5×5 y Cifrado Digrámico)',
    category: 'Sustitución Poligráfica',
    citation: '(Wheatstone & Playfair, 1854; Kahn, 1996; Stallings, 2017; Diapositivas S08)',
    content: `EL CIFRADOR DE PLAYFAIR (MATRIZ 5×5 Y CIFRADO POR DÍGRAFOS)
────────────────────────────────────────────────────────────────────────
Cita académica: (Wheatstone & Playfair, 1854; Kahn, 1996; Stallings, 2017; Diapositivas S08)

1. ORIGEN HISTÓRICO Y PROBLEMA QUE RESUELVE
   • Diseñado por Charles Wheatstone en 1854 y promovido por Lord Playfair ante el Ministerio de Guerra británico.
   • El Gran Salto Conceptual:
     Los cifrados monoalfabéticos previos (como César o Afín) sustituyen una letra suelta a la vez. En cualquier idioma natural, letras comunes (como 'E' o 'A' en español con ~13%) delatan el mensaje al contar sus frecuencias.
     Playfair introdujo la sustitución DIGRÁMICA (bloques de 2 letras juntas). Al haber 25×25 = 625 pares posibles, el análisis unigramático de frecuencias queda completamente inutilizado.

2. PREPARACIÓN DEL TEXTO EN DÍGRAFOS Y REGLAS DE LA LETRA NULA ('X')
   • División en pares: El mensaje se divide estrictamente de 2 en 2 caracteres (ej. "HO LA").
   • Regla de Letras Gemelas Consecutivas:
     No se permite un par con dos letras iguales (ej. "LL" o "SS"), pues la geometría de la matriz colapsaría.
     Solución: Se inserta una letra nula separadora 'X' (o 'Z' si ya es una X) entre ambas.
     Ejemplo: "CASTILLO" → CAS TI LX LO | "SOMBRAS" → SX SO MB RA SL.
   • Regla de Longitud Impar:
     Si el mensaje termina en un número impar de letras y la última queda sin pareja, se añade una 'X' al final.
     Ejemplo: "HOY" (3 letras) → HO YX.

3. CONSTRUCCIÓN DE LA MATRIZ 5×5
   • Una cuadrícula de 5 filas × 5 columnas contiene exactamente 25 casillas.
   • Unificación de Letras:
     - Estándar internacional: 'I' y 'J' comparten la misma celda (I/J).
     - Convención universitaria en español (S08): 'I' y 'J' comparten celda (I/J) y 'N' y 'Ñ' comparten celda (N/Ñ).
   • Llenado de la Cuadrícula:
     1. Se escribe la palabra clave (ej. "MIEDO" o "VERANO AZUL") sin repetir letras ya usadas.
     2. Se completan las celdas vacías con el resto del abecedario en riguroso orden alfabético.

4. LAS 3 REGLAS GEOMÉTRICAS DE CIFRADO
   Al ubicar las dos letras M1 y M2 del par en la matriz, solo existen tres situaciones:
   A. Misma Fila (Horizontal):
      Cada letra se desplaza 1 posición a la DERECHA (+1 mod 5). Salto circular Pac-Man: de columna 5 pasa a columna 1.
   B. Misma Columna (Vertical):
      Cada letra se desplaza 1 posición hacia ABAJO (+1 mod 5). Salto circular Pac-Man: de fila 5 pasa a fila 1.
   C. Rectángulo (Distinta Fila y Distinta Columna):
      Cada letra conserva su PROPIA FILA y toma la COLUMNA de su compañera:
      M1[F1, C1] → C1[F1, C2]
      M2[F2, C2] → C2[F2, C1]

5. DESCIFRADO
   • Misma fila: 1 paso a la IZQUIERDA (-1 mod 5).
   • Misma columna: 1 paso hacia ARRIBA (-1 mod 5).
   • Rectángulo: Exactamente la MISMA regla (cada una conserva su fila y toma la columna de la otra).

6. VULNERABILIDAD Y CRIPTOANÁLISIS
   • Aunque resiste frecuencias simples de 1 letra, es vulnerable al análisis de frecuencia de dígrafos en textos largos (frecuencia de pares comunes como ES, EN, DE, LA).
   • Propiedad simétrica: Un par de letras en rectángulo genera el par inverso al invertir los caracteres (AB → CD implica BA → DC).`,
  },
  {
    id: 'fundamentos_pilares',
    title: 'Fundamentos: Criptografía, Criptoanálisis y los 6 Pilares',
    category: 'Fundamentos de Seguridad',
    citation: '(NIST SP 800-57, 2020; ISO/IEC 7498-2; Ramió Aguirre, 1999)',
    content: `FUNDAMENTOS CONCEPTUALES Y LOS 6 PILARES DE LA SEGURIDAD
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST SP 800-57 Part 1 Rev. 5; ISO/IEC 7498-2, 1989; Ramió Aguirre, 1999)

1. DEFINICIONES CANÓNICAS
   • Criptografía: Ciencia y disciplina matemática encargada de transformar datos legibles en mensajes cifrados inteligibles únicamente por entidades que poseen la clave secreta o privada legítima.
   • Criptoanálisis: Estudio analítico, estadístico y matemático enfocado en vulnerar, descifrar o evaluar la robustez de criptogramas y algoritmos sin autorización ni posesión previa de la clave.
   • Ocultamiento (Information Hiding): Estrategia de seguridad diseñada para esconder la presencia o existencia misma del canal o mensaje de datos.

2. LOS 6 PILARES DE LA SEGURIDAD DE LA INFORMACIÓN (ISO 7498-2 / Parkerian Hexad)
   1. Confidencialidad: Restricción del acceso a la lectura de datos exclusivamente a usuarios autorizados.
   2. Integridad: Certeza técnica de que los datos no han sufrido modificaciones no autorizadas, corrupciones o inserciones en reposo o tránsito.
   3. Disponibilidad: Garantía de operatividad y acceso expedito a los servicios y datos cuando un usuario legítimo lo requiera.
   4. Autenticación (Autenticidad): Validación indiscutible de la identidad del emisor o del origen legítimo del mensaje.
   5. No Repudio (Irrenunciabilidad): Imposibilidad matemática de que el emisor niegue haber originado o transmitido el mensaje (garantizado con firma digital).
   6. Control de Acceso: Determinación y verificación de privilegios específicos para interactuar con la información.`,
  },
  {
    id: 'esteganografia_estegoanalisis',
    title: 'Esteganografía, Fuerza Bruta y Estegoanálisis',
    category: 'Ocultación de Información',
    citation: '(Katsikeas et al., 2021; Katzenbeisser & Petitcolas, 2000; NIST SP 800-63B; MITRE ATT&CK T1110)',
    content: `ESTEGANOGRAFÍA DIGITAL, FUERZA BRUTA Y ESTEGOANÁLISIS
────────────────────────────────────────────────────────────────────────
Cita académica: (Katsikeas et al., 2021; Katzenbeisser & Petitcolas, 2000; Westfeld & Pfitzmann, 1999; MITRE ATT&CK T1110)

1. MECANISMOS DE INSERCIÓN ESTEGANOGRÁFICA
   • Técnica LSB (Least Significant Bit):
     Los bits menos significativos de cada muestra de audio o canal RGB de un píxel poseen un impacto visual/auditivo mínimo. Sustituir el bit 0 permite codificar texto o binarios sin deformar perceptiblemente la imagen original.
   • Clave Esteganográfica (Stego-Key):
     Contraseña o semilla matemática que define la secuencia pseudoaleatoria de píxeles donde se incrustan los bits secretos o cifra la carga útil antes de incrustarla.
   • Contraste con Criptografía:
     La Criptografía oculta el CONTENIDO (produce ruido visible o texto ilegible). La Esteganografía oculta la EXISTENCIA (produce un portador aparentemente normal).

2. ATAQUES PARA OBTENER LA INFORMACIÓN OCULTA
   • Ataque de Fuerza Bruta / Diccionario a la Stego-Key:
     Cuando la extracción requiere una contraseña o semilla pseudoaleatoria, el atacante o perito forense ejecuta herramientas automatizadas (ej. Stegcracker, Stegdetect) con diccionarios de contraseñas (wordlists) para probar sistemáticamente todas las combinaciones hasta validar la cabecera/checksum del archivo oculto.
   • Prueba de Chi-Cuadrado (χ²):
     La inserción aleatoria o secuencial de bits LSB empareja artificialmente las frecuencias de pares de valores adyacentes (PoVs: 2k y 2k+1), revelando una signatura estadística anormal.
   • Ataque por Portador Conocido (Known-Cover):
     Resta directa bit a bit (XOR) entre la matriz del archivo original y la del archivo sospechoso para extraer los bits modificados.
   • Análisis de Planos de Bits (Bit-Plane Slicing):
     Extracción aislada del plano LSB; en una imagen natural es ruido blanco puro, mientras que con datos incrustados muestra patrones geométricos o texturas artificiales.

3. VECTORES DE USO DEL ATAQUE DE FUERZA BRUTA EN CIBERSEGURIDAD
   • Cuentas de Usuario (Active Directory / Credential Stuffing):
     Pruebas sistemáticas de contraseñas débiles contra identidades de dominio o servicios federados (MITRE ATT&CK T1110; NIST SP 800-63B).
   • Redes Wi-Fi (SSID / WPA2-WPA3 Handshake / WPS):
     Crackeo offline del intercambio 4-way handshake (EAPOL) capturado en el aire o ataque al PIN WPS (IEEE 802.11i).
   • Servicios SSH (Puerto 22):
     Escaneo y ataques automatizados de diccionario contra credenciales administrativas remotas (RFC 4252).
   • Servidores Web (Formularios de Login / APIs):
     Ataques dirigidos a endpoints de autenticación (/wp-login.php, paneles de control, Basic Auth) sin limitación de tasa (OWASP Top 10).`,
  },
  {
    id: 'seleccion_cifrado_moderno',
    title: 'Selección Criptográfica: Firma de Código vs Correo Seguro',
    category: 'Criptosistemas Modernos & NIST',
    citation: '(NIST SP 800-57, 2020; FIPS 186-5, 2023; RFC 9580, 2024)',
    content: `CRITERIOS DE SELECCIÓN DE CIFRADO Y LONGITUD DE CLAVE
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST SP 800-57 Part 1 Rev. 5, 2020; FIPS PUB 186-5, 2023; RFC 9580, 2024)

1. CERTIFICADOS DE FIRMA DE CÓDIGO (Code Signing)
   • Recomendación Moderna: EdDSA (Curva Edwards Ed25519) o ECDSA (Curva NIST P-384).
     - Longitud: 256 bits (Ed25519) o 384 bits (P-384).
     - Ventajas: Firmas compactas de 64 bytes, verificación casi instantánea durante la instalación masiva de binarios y resistencia a ataques de canal lateral.
   • Alternativa de Alta Compatibilidad: RSA de 3072 o 4096 bits (con SHA-256 o SHA-384).

2. CIFRADO DE CORREOS ELECTRÓNICOS DE MÁXIMA CONFIDENCIALIDAD (OpenPGP / S/MIME)
   • Esquema Híbrido:
     1. Cifrado del Mensaje (Simétrico): AES-256 en modo GCM (Autenticado / AEAD) o ChaCha20-Poly1305.
        - Longitud de clave: 256 bits (máxima inmunidad criptográfica).
     2. Envoltura de Clave Asimétrica: ECDH (Curve25519 de 256 bits / NIST P-384) o RSA-4096.
     3. Firma Digital Integrada: Ed25519 / RSA-4096 con función de hash SHA-512.`,
  },
  {
    id: 'alberti',
    title: 'El Disco de Alberti y Cifrado Polialfabético',
    category: 'Historia y Mecánica',
    citation: '(Ramió Aguirre, 1999, pp. 7–9; Alberti, 1466/1568; Kahn, 1996)',
    content: `EL DISCO CIFRADOR DE ALBERTI (Siglo XVI)
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, p. 7; Alberti, 1466/1568)

Leon Battista Alberti presentó en 1466 su obra "De Cifris", en la que describió el primer dispositivo de cifrado polialfabético de la historia humana.

1. ESTRUCTURA MECÁNICA
   • Disco Exterior (Fijo): Tradicionalmente contenía 24 caracteres: las 20 letras del alfabeto latino en mayúsculas (omitiendo H, J, K, Ñ, U, W, Y) más cuatro dígitos (1, 2, 3, 4) para la inserción de códigos nulos o frases predefinidas (Ramió Aguirre, 1999, p. 7).
   • Disco Interior (Móvil/Giratorio): Contenía 24 caracteres en minúsculas en un orden mixto o desordenado, incluyendo caracteres como '&', 'h', 'k', 'y'.

2. PRINCIPIO DE OPERACIÓN Y ROTACIÓN
   • El operador establece una clave de alineación inicial (por ejemplo, alineando el número '1' exterior con el signo '&' interior).
   • Cada letra del mensaje se busca en el disco exterior y se sustituye por la letra que queda exactamente debajo en el disco interior.
   • Durante el cifrado de un mismo mensaje, el disco interior se gira k posiciones (por ejemplo cada 4 letras o según una palabra clave), cambiando por completo el alfabeto de cifra.

3. RUPTURA DEL ANÁLISIS MONOALFABÉTICO
   • Al cambiar periódicamente de alfabeto, una misma letra en claro (ej. 'E') se cifra con letras diferentes en el criptograma ('v', 'a', 'o', etc.).
   • Esto aplana el histograma de frecuencias e inutiliza el ataque clásico de frecuencias de Al-Kindi.`,
  },
  {
    id: 'mod27vs26',
    title: 'Aritmética Modular: Mod 27 (Con Ñ) vs Mod 26 (Sin Ñ)',
    category: 'Matemáticas y Estándares',
    citation: '(Ramió Aguirre, 1999, pp. 2–5)',
    content: `CONVENCIONES DEL ALFABETO EN CRIPTOGRAFÍA ACADÉMICA
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, pp. 2–5)

En los cursos universitarios hispanohablantes coexisten dos convenciones formales:

1. CASTELLANO ESTÁNDAR (Módulo 27)
   • Incluye la letra 'Ñ' en la posición 14:
     A=0, B=1, C=2, D=3, E=4, F=5, G=6, H=7, I=8, J=9, K=10, L=11, M=12,
     N=13, Ñ=14, O=15, P=16, Q=17, R=18, S=19, T=20, U=21, V=22, W=23,
     X=24, Y=25, Z=26.
   • Aritmética modular: Todo cálculo se realiza con mod 27.
   • Fórmulas de César:
       C_i = (M_i + k) mod 27
       M_i = (C_i - k + 27) mod 27

2. INTERNACIONAL / INGLÉS (Módulo 26)
   • Excluye la letra 'Ñ' (se translitera a 'N' o 'NH'):
     A=0, B=1, ..., Z=25.
   • Todo cálculo se realiza con mod 26.
   • Condición de coprimatidad para Cifrado Afín o Hill:
       mcd(a, 26) = 1 (es decir, 'a' no puede ser par ni divisible por 13).
       En cambio, en mod 27: mcd(a, 27) = 1 (basta que 'a' no sea múltiplo de 3).`,
  },
  {
    id: 'hill',
    title: 'Cifrador de Hill y Álgebra Matricial',
    category: 'Álgebra Lineal Modular',
    citation: '(Hill, 1929; Hill, 1931; Ramió Aguirre, 1999, pp. 28–35)',
    content: `EL CIFRADOR MATRICIAL DE LESTER HILL (1929)
────────────────────────────────────────────────────────────────────────
Cita académica: (Hill, 1929, pp. 306–312; Ramió Aguirre, 1999, p. 28)

Lester S. Hill propuso en 1929 el primer criptosistema poligráfico algebraico basado en álgebra lineal modular sobre Z_m.

1. MODELO MATEMÁTICO (Orden n = 2)
   • Vector texto en claro: M = [M_1, M_2]
   • Matriz clave 2x2: K = [[a, b], [c, d]]
   • Cifrado: C = K · M mod m
       C_1 = (a·M_1 + b·M_2) mod m
       C_2 = (c·M_1 + d·M_2) mod m

2. CONDICIÓN DE INVERSIBILIDAD
   • Una matriz K es invertible en Z_m si y solo si:
       mcd(det(K), m) = 1
   • En mod 27: det(K) no debe ser múltiplo de 3.
   • Matriz inversa: K⁻¹ = [inv(det(K), m)] · [[d, -b], [-c, a]] mod m`,
  },
  {
    id: 'clasificacion',
    title: 'Taxonomía de los Criptosistemas Clásicos',
    category: 'Clasificación Teórica',
    citation: '(Ramió Aguirre, 1999, pp. 1–4; Kahn, 1996)',
    content: `CLASIFICACIÓN GENERAL DE CRIPTOSISTEMAS CLÁSICOS
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, pp. 1–4)

A. CRIPTOSISTEMAS POR TRANSPOSICIÓN
   Las letras no se alteran, únicamente se reorganizan en el espacio.
   • Por series / grupos: Escítala espartana (cilindro y cinta).
   • Por rejilla / columnas: Transposición columnar simple o permutada por clave.

B. CRIPTOSISTEMAS POR SUSTITUCIÓN MONOALFABÉTICA
   Utilizan un único alfabeto de sustitución para todo el mensaje.
   • Monográmica (1 letra → 1 letra):
     - Desplazamiento puro: Cifrador del César (Suetonio, c. 121 d.C./1985; C_i = M_i + k mod m).
     - Decimación pura: C_i = a · M_i mod m.
     - Sustitución Afín: C_i = (a · M_i + b) mod m.
     - César mixto: Alfabeto con clave permutada.
   • Poligráfica (n letras → n letras):
     - Digrámica: Cifrador de Playfair (matriz 5×5).
     - N-grámica: Cifrador de Hill (matrices n×n en mod m; Hill, 1929).

C. CRIPTOSISTEMAS POR SUSTITUCIÓN POLIALFABÉTICA
   Utilizan múltiples alfabetos durante el cifrado del mensaje.
   • Periódicos: Cifrador de Vigenère (Vigenère, 1586), Cifrador de Beaufort.
   • Progresivos / Mecánicos: Disco de Alberti (Alberti, 1568), Cilindro de Bazeries, Ruedas de Wheatstone, Máquina Enigma.
   • No periódicos: Cifrador de Vernam (One-Time Pad, secreto perfecto si la clave es aleatoria).`,
  },
  {
    id: 'kasiski_friedman',
    title: 'Criptoanálisis: Test de Kasiski e Índice de Friedman',
    category: 'Criptoanálisis',
    citation: '(Kasiski, 1863; Friedman, 1922; Ramió Aguirre, 1999, pp. 38–42)',
    content: `MÉTODOS DE RUPTURA DE CIFRADORES POLIALFABÉTICOS
────────────────────────────────────────────────────────────────────────
Cita académica: (Kasiski, 1863; Friedman, 1922; Ramió Aguirre, 1999, pp. 38–42)

1. TEST DE KASISKI (Major Friedrich Kasiski, 1863)
   • En un cifrador polialfabético con clave repetida de longitud m (como Vigenère), si dos secuencias idénticas de texto en claro coinciden con la misma fase de la clave, producirán el mismo texto cifrado.
   • Procedimiento:
     1. Buscar cadenas repetidas de longitud ≥ 3 en el criptograma.
     2. Calcular las distancias entre repeticiones.
     3. El máximo común divisor (MCD) de las distancias es un múltiplo muy probable de la longitud de la clave m.

2. ÍNDICE DE COINCIDENCIA (William F. Friedman, 1922)
   • Mide la probabilidad de que dos caracteres seleccionados al azar en un texto sean idénticos.
   • Fórmula:
       IC = [ ∑ f_i · (f_i - 1) ] / [ N · (N - 1) ]
   • Valores de referencia:
     - Texto en español monoalfabético: IC ≈ 0.0745 (Ramió Aguirre, 1999, p. 40)
     - Texto en inglés monoalfabético:   IC ≈ 0.0667 (Friedman, 1922, p. 14)
     - Texto aleatorio / Vigenère largo: IC ≈ 0.0385 (1/26) o 0.0370 (1/27)`,
  },
  {
    id: 'normalizacion_bloques',
    title: 'Normalización de Texto y Bloques de 5 Letras (Pentagramas)',
    category: 'Convenciones Criptográficas',
    citation: '(Ramió Aguirre, 1999, pp. 5–6; Kahn, 1996, pp. 98–102)',
    content: `TRATAMIENTO DE ESPACIOS Y FORMATEO EN PENTAGRAMAS
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, pp. 5–6; Kahn, 1996)

1. ¿POR QUÉ SE ELIMINAN LOS ESPACIOS Y SIGNOS? (Normalización)
   • En criptografía clásica, los espacios en blanco, comas, puntos y tildes NUNCA forman parte del alfabeto de cifrado ni se cifran de forma independiente.
   • Justificación de seguridad:
     - Si se preservaran los espacios originales, el criptoanalista conocería la longitud exacta de cada palabra individual.
     - En español, una palabra aislada de 1 letra es casi con seguridad 'A' o 'Y'; una de 2 letras suele ser 'DE', 'EN', 'EL', 'LA', 'NO', 'SI', etc.
     - Esto permitiría romper la cifra en minutos mediante análisis sintáctico elemental.
   • Por tanto, el texto claro se normaliza en un flujo continuo de letras mayúsculas continuas antes de aplicar cualquier fórmula matemática:
     "A PERRO FLACO" → "APERROFLACO"

2. FORMATEO EN BLOQUES DE 5 LETRAS (Pentagramas)
   • Tras cifrar el texto continuo, el resultado se divide en grupos fijos de 5 letras:
     Ejemplo: "YGBKK FRIYP FMFOF LFNGÑ IEYL"
   • Origen histórico:
     - Convención militar y de telegrafía Morse para facilitar la transmisión manual, lectura sin fatiga visual y detección rápida de caracteres omitidos.
     - Los espacios entre bloques de 5 letras NO guardan ninguna relación con la separación original de palabras del mensaje en claro.`,
  },
  {
    id: 'feistel_des',
    title: 'De la Cifra Clásica a la Cifra por Bloques: Red de Feistel y DES (FIPS 46-3)',
    category: 'Criptografía Simétrica Moderna',
    citation: '(NIST / FIPS PUB 46-3, 1999; Feistel, 1973; Shannon, 1949)',
    content: `EVOLUCIÓN HACIA CIFRADORES POR BLOQUES: LA ARQUITECTURA DE FEISTEL Y DES
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST FIPS PUB 46-3, 1999; Feistel, 1973)

1. PUENTE CONCEPTUAL: DE CLAUDE SHANNON A HORST FEISTEL
   • En 1949, Claude Shannon estableció que para construir una cifra resistente se requiere combinar:
     - Confusión (sustitución no lineal): Oculta la relación entre el texto en claro y la clave.
     - Difusión (permutación/transposición): Dispersa la influencia estadística de cada bit en todo el criptograma.
   • Horst Feistel (IBM, 1973) diseñó una arquitectura iterativa que divide el bloque en dos mitades (L, R) y aplica rondas sucesivas de sustitución y permutación.

2. ESTRUCTURA MATEMÁTICA DE LA RED DE FEISTEL (FIPS 46-3)
   • Bloque de entrada: 64 bits (L₀, R₀ de 32 bits cada uno tras la Permutación Inicial IP).
   • En cada ronda n (n = 1 ... 16):
       L_n = R_{n-1}
       R_n = L_{n-1} ⊕ f(R_{n-1}, K_n)
   • Simetría de Descifrado:
     Para descifrar se utiliza exactamente el mismo circuito algebraico, pero aplicando las subclaves en orden inverso (K₁₆, K₁₅, ..., K₁):
       R_{n-1} = L_n
       L_{n-1} = R_n ⊕ f(L_n, K_n)

3. LA FUNCIÓN DE CIFRADO f(R, K) Y LAS CAJAS S (S-BOXES)
   • Expansión E: Transforma 32 bits de R en 48 bits mediante duplicación posicional controlada.
   • Mezcla con la clave: E(R) ⊕ K_n (48 bits).
   • Cajas de Selección S₁...S₈: Dividen los 48 bits en 8 grupos de 6 bits (B₁...B₈).
     - Cada caja S_i mapea 6 bits de entrada a 4 bits de salida no lineal.
     - Fórmulas de índices: El 1.º y 6.º bit forman la fila (0..3); los 4 bits centrales forman la columna (0..15).
   • Permutación P: Reordena los 32 bits resultantes para garantizar la difusión en las siguientes rondas.

4. TRIPLE-DES (TDEA / ANSI X9.52)
   • Con el avance de la computación, el espacio de claves de 56 bits de DES se volvió vulnerable a ataques por fuerza bruta (Matsui, 1994).
   • FIPS 46-3 estandarizó TDEA (Triple-DES) con un paquete de 3 claves (K₁, K₂, K₃):
       C = E_{K3}( D_{K2}( E_{K1}(M) ) )
       M = D_{K1}( E_{K2}( D_{K3}(C) ) )
   • Si K₁ = K₂ = K₃, TDEA es 100% retrocompatible con DES simple (D_{K}(E_{K}(M)) = M).`,
  },
  {
    id: 'katsikeas_taxonomy',
    title: 'Taxonomía y Comunidades Científicas de la Ciberseguridad (Katsikeas et al., 2021)',
    category: 'Cienciometría e Investigación',
    citation: '(Katsikeas, Johnson, Ekstedt, & Lagerström, 2021)',
    content: `MAPA DE LAS 12 COMUNIDADES DE INVESTIGACIÓN EN CIBERSEGURIDAD
────────────────────────────────────────────────────────────────────────
Cita académica: (Katsikeas et al., 2021, Computer Science Review, Elsevier)

El estudio de Katsikeas et al. (KTH Royal Institute of Technology) analizó 59,782 artículos y 98,373 autores (1949–2020) mediante el algoritmo de Louvain, descubriendo 12 macro-comunidades científicas:

1. CRIPTOGRAFÍA (Comunidades I & II - El Pilar Fundacional)
   • Representó más del 70% de toda la investigación mundial en ciberseguridad en los años 80 tras el nacimiento de DES (FIPS 46) y la Criptografía Asimétrica (Diffie-Hellman 1976, RSA 1978).
   • Sub-comunidades clave:
     - Seguridad demostrable (Modelo de Oráculo Aleatorio; Bellare & Rogaway, 1993).
     - Cifradores de bloque y criptoanálisis (DES, AES, Criptoanálisis Diferencial/Lineal).
     - Curvas elípticas (Miller, 1986; Koblitz, 1987).
     - Cifrado totalmente homomórfico (FHE; Gentry, 2009).
     - Cifrado basado en atributos (ABE; Sahai & Waters).
     - Criptoanálisis por canales laterales (DPA; Kocher et al., 1999).

2. OCULTACIÓN DE INFORMACIÓN (Information Hiding)
   • Esteganografía: Ocultación de la existencia del mensaje (Shannon, 1949).
   • Marcas de agua digitales (Watermarking): Protección de procedencia e integridad (Cox et al., 1997).
   • Criptografía visual y cifrado de imágenes caóticas.

3. OTRAS MACRO-COMUNIDADES IDENTIFICADAS
   • Detección de Intrusiones: Modelos de anomalías y grafos de ataque (Denning, 1987).
   • Redes de Sensores e IoT: Protocolos SPINS (Perrig et al., 2002) y gestión de claves.
   • Malware y Análisis de Flujo de Información (Enck et al., TaintDroid).
   • Autenticación: Contraseñas con hash (Lamport, 1981) y 2FA/MFA.
   • Control de Acceso: Modelos RBAC (Sandhu et al., 1996; NIST).
   • Criptografía Cuántica: Distribución Cuántica de Claves (QKD / Protocolo BB84; Bennett & Brassard).`,
  },
  {
    id: 'sistemas_numeracion_xor',
    title: 'Sistemas de Numeración, Conversión de Bases y Álgebra Booleana en Criptografía',
    category: 'Fundamentos Matemáticos',
    citation: '(Ramió Aguirre, 1999; Shannon, 1949)',
    content: `SISTEMAS DE NUMERACIÓN Y ÁLGEBRA BOOLEANA EN CRIPTOGRAFÍA (S11)
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, pp. 45–52; Shannon, 1949)

1. BASES NUMÉRICAS Y CODIFICACIÓN BINARIA
   • Binario (Base 2): Alfabeto fundamental {0, 1} de la computación digital. Todo carácter ASCII se representa en un octeto (8 bits, 0x00 a 0xFF).
   • Hexadecimal (Base 16): Alfabeto {0-9, A-F}. Representa de forma compacta 4 bits (nibble) por dígito. Es el estándar de facto para representar claves, IVs y criptogramas.
   • Octal (Base 8): Alfabeto {0-7}. Cada dígito agrupa 3 bits.
   • Base64 (RFC 4648): Mapea bloques de 6 bits a un conjunto de 64 caracteres legibles (A-Z, a-z, 0-9, +, /) para transmisión sobre canales de texto (MIME, PEM, JSON).

2. EL OPERADOR XOR (⊕) COMO FUNDAMENTO CRIPTOGRÁFICO
   • Propiedades algebraicas:
     1. Conmutatividad: A ⊕ B = B ⊕ A
     2. Asociatividad: (A ⊕ B) ⊕ C = A ⊕ (B ⊕ C)
     3. Elemento neutro: A ⊕ 0 = A
     4. Involución / Auto-inverso: A ⊕ A = 0
     5. Reversibilidad simétrica: Si C = M ⊕ K, entonces M = C ⊕ K
   • Teorema del Secreto Perfecto de Shannon (1949):
     Si la clave K es verdaderamente aleatoria, de igual longitud que el mensaje M y se utiliza una sola vez (One-Time Pad / Cifrador de Vernam), la distribución de probabilidad condicional P(M|C) = P(M), garantizando seguridad incondicional contra adversarios con capacidad de cómputo infinita.`,
  },
  {
    id: 'aes_rijndael',
    title: 'El Estándar AES (Rijndael), Campos Finitos GF(2^8) y Modos de Operación',
    category: 'Criptografía Simétrica Moderna',
    citation: '(NIST FIPS PUB 197, 2001; Daemen & Rijmen, 2002)',
    content: `ADVANCED ENCRYPTION STANDARD (AES / RIJNDAEL - FIPS 197) (S12)
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST FIPS PUB 197, 2001; Daemen & Rijmen, 2002)

1. ARQUITECTURA GENERAL Y TAMAÑOS DE CLAVE
   • Bloque estándar: 128 bits fijos estructurados en una matriz de estado de 4×4 bytes.
   • Variantes según longitud de clave:
     - AES-128: Clave de 128 bits, 10 rondas de transformación.
     - AES-192: Clave de 192 bits, 12 rondas de transformación.
     - AES-256: Clave de 256 bits, 14 rondas de transformación (Nivel militar / Top Secret).

2. LAS 4 TRANSFORMACIONES DE RONDA
   1. SubBytes: Sustitución byte a byte no lineal usando la S-Box de Rijndael. Se basa en el cálculo del inverso multiplicativo en el campo finito GF(2^8) con polinomio irreducible m(x) = x^8 + x^4 + x^3 + x + 1 (0x11B), seguido de una transformación afín sobre GF(2) para eliminar simetrías algebraicas.
   2. ShiftRows: Permutación posicional que rota cíclicamente a la izquierda los bytes de cada fila (Fila 0: 0, Fila 1: 1, Fila 2: 2, Fila 3: 3 bytes).
   3. MixColumns: Multiplicación matricial de cada columna por el polinomio fijo c(x) = 03·x^3 + 01·x^2 + 01·x + 02 módulo x^4 + 1 en GF(2^8), proporcionando máxima difusión inter-bytes. (Se omite en la última ronda).
   4. AddRoundKey: Operación XOR bit a bit entre la matriz de estado y la subclave de ronda de 128 bits provista por el algoritmo KeyExpansion.

3. MODOS DE OPERACIÓN DE CIFRADO POR BLOQUES (SP 800-38A)
   • ECB (Electronic Codebook): Cifra cada bloque de forma independiente. Inseguro: preserva patrones repetitivos (vulnerabilidad del pingüino).
   • CBC (Cipher Block Chaining): Aplica XOR entre el bloque de texto claro y el bloque cifrado anterior, utilizando un Vector de Inicialización (IV) pseudoaleatorio y único para el primer bloque.
   • GCM (Galois/Counter Mode): Modo autenticado AEAD que combina el modo CTR con multiplicación de Galois (GHASH) para garantizar simultáneamente Confidencialidad e Integridad con altísimo rendimiento hardware.`,
  },
  {
    id: 'hash_functions_integrity',
    title: 'Funciones Hash Criptográficas: MD5, SHA-1, SHA-2, SHA-3 y Resistencia a Colisiones',
    category: 'Integridad y Resumen',
    citation: '(NIST FIPS PUB 180-4, 2015; NIST FIPS PUB 202, 2015; Stevens et al. / Google SHAttered, 2017; RFC 1321; RFC 2104)',
    content: `FUNCIONES DE RESUMEN CRIPTOGRÁFICO, ARQUITECTURA SHA-2/SHA-3 Y CÓDIGOS HMAC (S13)
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST FIPS PUB 180-4, 2015; NIST FIPS PUB 202, 2015; Stevens et al., 2017; RFC 1321; RFC 2104)

1. PROPIEDADES FUNDAMENTALES DE SEGURIDAD (ISO/IEC 10118)
   • Longitud de salida fija: Transforma cualquier mensaje de longitud arbitraria en un compendio determinista (ej. 256 bits en SHA-256, 160 bits en SHA-1).
   • Eficiencia computacional: H(M) se evalúa de manera casi instantánea en CPU/hardware.
   • Efecto Avalancha (Avalanche Effect): Modificar 1 solo bit en el mensaje de entrada debe alterar aproximadamente el 50% de los bits del hash final.
   • Resistencia a Preimagen (Unidireccionalidad): Dado h, es inviable computacionalmente hallar M tal que H(M) = h (complejidad 2^n).
   • Resistencia a Segunda Preimagen: Dado M₁, es inviable hallar un segundo mensaje distinto M₂ ≠ M₁ tal que H(M₁) = H(M₂) (complejidad 2^n).
   • Resistencia a Colisiones: Es inviable hallar dos mensajes arbitrarios cualesquiera M₁ ≠ M₂ con H(M₁) = H(M₂). Por la Paradoja del Cumpleaños, el costo teórico es 2^(n/2).

2. EVOLUCIÓN HISTÓRICA, VULNERABILIDADES Y RUPTURA PRÁCTICA
   • MD5 (128 bits, RFC 1321): Roto formalmente en 2004 por Wang et al. Se generan colisiones en milisegundos con computadores domésticos. PROHIBIDO para seguridad y firmas.
   • SHA-1 (160 bits, FIPS 180-1):
     - Retirado formalmente de uso criptográfico por NIST y los principales navegadores (Google Chrome, Microsoft Edge, Mozilla Firefox).
     - Hito Histórico SHAttered (2017 - Stevens, Bursztein et al., Google Research & CWI Amsterdam): Demostró la primera colisión práctica idéntica generando dos documentos PDF con distinto contenido gráfico visible pero exactamente el mismo compendio SHA-1 de 160 bits, tras ejecutar 9×10^18 operaciones SHA-1 asistidas por clústeres GPU. Esto certificó que SHA-1 es inseguro para firmas digitales y certificados PKI.
   • Familia SHA-2 (SHA-224, SHA-256, SHA-384, SHA-512, FIPS 180-4):
     - Basada en la construcción clásica de Merkle-Damgård con división en bloques de 512 bits (SHA-256) o 1024 bits (SHA-512) y 64/80 rondas de compresión no lineal con funciones booleanas (Ch, Maj, Σ, σ).
     - Vigente y robusta para autenticación de software, firmas digitales y protocolos TLS 1.3.
   • Familia SHA-3 / Keccak (FIPS PUB 202):
     - Diseñada por Guido Bertoni, Joan Daemen, Michaël Peeters y Gilles Van Assche tras ganar la competencia pública de 5 años convocada por NIST (2007–2012).
     - Arquitectura en Esponja (Sponge Construction): A diferencia de Merkle-Damgård, utiliza una función de permutación fija iterada en dos fases:
       1. Fase de Absorción (Absorbing): Los bloques del mensaje entran vía XOR en los primeros 'r' bits (tasa o bitrate) del estado interno de 1600 bits.
       2. Fase de Exprimido (Squeezing): Se extraen bloques de salida hasta completar la longitud deseada.
     - Ventaja Crítica: Inmune por diseño a los ataques de extensión de longitud (Length Extension Attacks) que afectan a hashes puros de Merkle-Damgård sin HMAC.
     - Implementación Industrial: Adoptada en aceleradores de hardware y núcleos IP de seguridad (como los chips criptográficos de Barco Silex) para validación de alta velocidad en comercio electrónico, transacciones financieras y protección de derechos de autor (DRM).

3. HMAC (Keyed-Hash Message Authentication Code - RFC 2104)
   • Garantiza simultáneamente Integridad y Autenticidad de origen mediante una clave secreta K compartida.
   • Fórmula Matemática: HMAC(K, M) = H( (K ⊕ opad) || H( (K ⊕ ipad) || M ) )
     - ipad (inner pad) = constante 0x36 repetida hasta el tamaño de bloque.
     - opad (outer pad) = constante 0x5c repetida hasta el tamaño de bloque.
   • Blindaje estructural: La doble ejecución concéntrica previene que un adversario manipule el mensaje añadiendo datos extra sin conocer la clave secreta.

4. ALMACENAMIENTO DE CONTRASEÑAS VS AUDITORÍA DE INTEGRIDAD (CHECKSUMS)
   • Checksums de Archivos (ej. File Checksum Utility, sha256sum):
     - El objetivo es detectar corrupción accidental o manipulación maliciosa de archivos descargados o respaldados. Se calcula H(Archivo) y se contrasta con el valor publicado por el autor. Si coinciden, la integridad está verificada.
   • Peligro de Hashes Rápidos en Contraseñas:
     - Funciones como MD5 o SHA-256 fueron diseñadas para ser ultrarrápidas en hardware; por tanto, un atacante con tarjetas GPU modernas puede calcular miles de millones de hashes por segundo en ataques de fuerza bruta offline o mediante Tablas Arcoíris.
     - Práctica Segura Obligatoria (NIST SP 800-63B): Las contraseñas NUNCA deben guardarse con un hash simple. Requieren Sal criptográfica aleatoria (Salt) y funciones de derivación lentas y de memoria intensiva (Argon2id, bcrypt, PBKDF2, scrypt).`,
  },
  {
    id: 'digital_signatures_pki',
    title: 'Firma Digital, Infraestructura de Clave Pública (PKI) y Protocolo TLS 1.3',
    category: 'Autenticación y Protocolos Seguros',
    citation: '(NIST FIPS PUB 186-5, 2023; RFC 8446, 2018; RFC 5280, 2008)',
    content: `FIRMA DIGITAL, JERARQUÍA X.509 Y PROTOCOLO TLS 1.3 (S14–S15)
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST FIPS PUB 186-5, 2023; IETF RFC 8446, 2018; RFC 5280, 2008)

1. PROCESO MATEMÁTICO DE LA FIRMA DIGITAL
   • Emisión: El emisor calcula h = H(M) y cifra el hash con su clave privada d: S = h^d mod n (en RSA) o genera el par (r, s) (en ECDSA/Ed25519).
   • Verificación: El receptor descifra la firma con la clave pública del emisor e: h' = S^e mod n y la compara con el hash local h'' = H(M).
   • Si h' == h'', se certifican tres pilares inquebrantables:
     1. Integridad (el mensaje no fue alterado).
     2. Autenticidad (solo el poseedor de la clave privada pudo generarla).
     3. No Repudio (el emisor no puede negar jurídicamente su autoría).

2. INFRAESTRUCTURA DE CLAVE PÚBLICA (PKI) Y CERTIFICADOS X.509 v3
   • Problema fundamental: ¿Cómo sabemos que la clave pública le pertenece realmente a quien dice ser?
   • Solución: Una Autoridad Certificadora (CA) confiable firma digitalmente el certificado X.509 del servidor.
   • Cadena de Confianza: Root CA (almacenada en el SO/navegador) → Intermediate CA → Certificado de Servidor (Leaf).
   • Niveles de Validación:
     - DV (Domain Validation): Validación básica del control del dominio.
     - OV (Organization Validation): Validación legal y registral de la empresa.
     - EV (Extended Validation): Auditoría corporativa integral con máxima reputación.
   • Revocación: Listas CRL (Certificate Revocation Lists) y protocolo en línea OCSP (Online Certificate Status Protocol).

3. PROTOCOLO TLS 1.3 (RFC 8446) Y CONEXIÓN HTTPS
   • Handshake 1-RTT: Reduce el retardo de conexión a un único viaje de ida y vuelta intercambiando claves efímeras ECDHE desde el ClientHello.
   • Secreto Perfecto hacia Adelante (PFS - Perfect Forward Secrecy): Cada sesión genera claves temporales efímeras. Si la clave privada de la CA se compromete en el futuro, las sesiones pasadas no pueden descifrarse.
   • Eliminación de algoritmos obsoletos: Prohíbe RSA estático para intercambio de claves, RC4, 3DES, MD5, SHA-1 y compresión TLS (ataques CRIME/BREACH).`,
  },
  {
    id: 'teletrabajo_pandemia_seguridad',
    title: 'Ciberseguridad y Criptografía en Tiempos de Pandemia: VPNs, MFA y Confianza Cero',
    category: 'Ciberseguridad Moderna',
    citation: '(NIST SP 800-207, 2020; Katsikeas et al., 2021; ISO/IEC 27001:2022)',
    content: `CIBERSEGURIDAD EN TELETRABAJO Y CONTEXTO POSPANDEMIA (S16–S17)
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST SP 800-207, 2020; Katsikeas et al., 2021; ISO/IEC 27001:2022)

1. VECTORES DE AMENAZA DURANTE LA TRANSICIÓN AL TELETRABAJO (COVID-19)
   • Dispersión del perímetro defensivo: Conexiones desde redes domésticas no seguras y dispositivos personales (BYOD - Bring Your Own Device).
   • Campañas masivas de Phishing e Ingeniería Social: Suplantación de entidades de salud, videoconferencias (Zoom, Teams) y alertas sanitarias falsas.
   • Ransomware Corporativo (RaaS): Secuestro extorsivo de datos corporativos mediante cifrado asimétrico/híbrido malicioso de bases de datos.

2. MECANISMOS CRIPTOGRÁFICOS DE PROTECCIÓN
   • Redes Privadas Virtuales (VPN):
     - IPSec VPN (RFC 4301): Opera en capa de red (Capa 3). Utiliza protocolos AH (Authentication Header para integridad) y ESP (Encapsulating Security Payload para cifrado y autenticación) en modo Túnel o Transporte con IKEv2.
     - SSL/TLS VPN (OpenVPN / WireGuard): Opera en capa de transporte/aplicación, facilitando acceso granular por navegador o cliente seguro.
   • Autenticación Multifactor (MFA / 2FA - NIST SP 800-63B):
     - Factores: 1. Algo que sabes (contraseña), 2. Algo que tienes (token TOTP RFC 6238, llave física FIDO2/WebAuthn), 3. Algo que eres (biometría).

3. ARQUITECTURA DE CONFIANZA CERO (ZERO TRUST - NIST SP 800-207)
   • Principio canónico: "Nunca confiar, siempre verificar" (Never trust, always verify).
   • Pilares clave:
     1. Verificación continua de identidad y postura de seguridad del dispositivo.
     2. Microsegmentación de redes internas para evitar desplazamiento lateral del atacante.
     3. Principio de Menor Privilegio (PoLP): Concesión estricta de permisos temporales mínimos necesarios.
     4. Cifrado integral de todos los datos, tanto en tránsito (TLS 1.3 / mTLS) como en reposo (AES-256-XTS).`,
  },
  {
    id: 'cifrado_transposicion_clasico',
    title: 'Cifradores por Transposición: Series (m1, m2, m3), Columnas, Filas y Escítala',
    category: 'Criptosistemas Clásicos',
    citation: '(Ramió Aguirre, 1999, pp. 88–96; Kahn, 1996)',
    content: `CIFRADORES POR TRANSPOSICIÓN Y PERMUTACIÓN GEOMÉTRICA (S04)
────────────────────────────────────────────────────────────────────────
Cita académica: (Ramió Aguirre, 1999, pp. 88–96; Kahn, 1996)

1. PRINCIPIO FUNDAMENTAL DE LA TRANSPOSICIÓN
   • A diferencia de los cifrados por sustitución (donde las letras se reemplazan por otras), en la transposición los caracteres originales del texto en claro se conservan intactos, pero sus posiciones son reordenadas (permutadas).
   • El histograma unigramático es idéntico al del texto en claro, por lo que el criptoanalista detecta el método y recurre a técnicas de anagramación o análisis de digramas.

2. TRANSPOSICIÓN POR SERIES (MS1, MS2, MS3)
   • El mensaje M = m₁m₂m₃...m_N se particiona en subseries disjuntas:
     - MS1: Posiciones que son Números Primos.
     - MS2: Posiciones que son Números Pares.
     - MS3: Posiciones que son Números Impares restantes.
   • El Debate del Número 1:
     - En el texto clásico de Ramió Aguirre (1999, p. 90), el número 1 fue catalogado dentro de la serie de números primos (MS1).
     - En la teoría de números moderna y por criterio docente (Criterio del Profesor), el número 1 NO es primo (tiene un solo divisor), por lo que pertenece a la serie de impares (MS3).
   • Cifrado: M' = MS1 + MS2 + MS3.
   • Descifrado: Se reconstruye la permutación inversa mapeando cada C_k a su posición original m_{p_k}.

3. TRANSPOSICIÓN POR COLUMNAS Y COMODÍN DE RELLENO (NULL / PADDING)
   • Se escribe el texto en claro horizontalmente en una cuadrícula de NC columnas (clave por palabra o número fijo).
   • Si la última fila queda incompleta, se rellena con un comodín o carácter nulo ('X').
   • Se permutan las columnas según el orden alfabético de la clave y se extraen verticalmente de arriba hacia abajo.
   • Descifrado: Se calcula el número de filas NF = ceil(LC / NC), se reconstruyen las columnas y se lee horizontalmente fila por fila.

4. TRANSPOSICIÓN POR FILAS (NF NIVELES)
   • El mensaje se escribe verticalmente de arriba hacia abajo en tantas filas como indique la clave NF.
   • Se completa con el comodín ('X') si no es múltiplo de NF.
   • El criptograma se obtiene leyendo horizontalmente fila por fila (Fila 1, Fila 2, ..., Fila NF).
   • Descifrado: Con LC y NF, se calcula NC = LC / NF. Se escribe horizontalmente en NF filas de NC columnas y se lee verticalmente de arriba hacia abajo columna por columna.`,
  },
  {
    id: 'cripto_simetrica_des_3des_aes',
    title: 'Criptografía Simétrica: Fundamentos, Clave Secreta y Algoritmos DES, 3DES y AES',
    category: 'Criptografía Simétrica',
    citation: '(NIST FIPS PUB 197, 2001; NIST FIPS PUB 46-3, 1999; NIST SP 800-67, 2017; Stallings, 2017)',
    content: `CRIPTOGRAFÍA SIMÉTRICA O DE CLAVE SECRETA Y CIFRADORES POR BLOQUES
────────────────────────────────────────────────────────────────────────
Cita académica: (NIST FIPS PUB 197, 2001; NIST FIPS PUB 46-3, 1999; NIST SP 800-67, 2017; Stallings, 2017)

1. FUNDAMENTOS DE LA CRIPTOGRAFÍA SIMÉTRICA
   • Principio de Clave Única: Emplea una sola clave secreta K compartida tanto para la operación de cifrado como para la de descifrado: C = E_K(M) y M = D_K(C).
   • Seguridad centrada en la clave (Principio de Kerckhoffs, 1883): La fortaleza y confidencialidad del sistema no dependen de ocultar el algoritmo (el cual debe ser público para ser auditado por la comunidad científica), sino únicamente de salvaguardar el secreto de la clave.
   • Debilidad Fundamental: El problema de distribución y compartición de la clave (Key Distribution Problem). Transmitir la clave K de forma segura entre emisor y receptor requiere un canal seguro previo. En una red de N usuarios, el número de claves bilaterales requeridas crece cuadráticamente: N × (N - 1) / 2.
   • Parámetros Esenciales de Seguridad:
     1. Unidireccionalidad computacional de la clave: Resulta matemáticamente inviable deducir la clave K a partir del conocimiento del texto cifrado C (e incluso con pares conocidos texto plano/cifrado).
     2. Criterio Económico-Temporal: El costo computacional, temporal y financiero necesario para quebrar el criptosistema debe exceder ampliamente el valor comercial o estratégico de la información resguardada, y el tiempo de descifrado debe sobrepasar la vigencia temporal de su confidencialidad.

2. DATA ENCRYPTION STANDARD (DES - FIPS 46-3)
   • Historia: Diseñado por IBM (Lucifer) y estandarizado en 1977 por el NBS (actual NIST) como FIPS PUB 46.
   • Parámetros: Bloque de 64 bits. Clave nominal de 64 bits con 8 bits de paridad, resultando en una clave efectiva de 56 bits (2^56 combinaciones).
   • Arquitectura: Red de Feistel de 16 rondas con Permutación Inicial (IP) e Inversa (IP⁻¹).
   • Función F: Expansión E (32 a 48 bits), suma XOR con la subclave K_i (48 bits), 8 Cajas S no lineales (S-Boxes de 6 a 4 bits, fuente primaria de confusión) y permutación P (difusión).
   • Modos de Operación: ECB (Electronic Codebook), CBC (Cipher Block Chaining), CFB, OFB y CTR.
   • Vulnerabilidad por Fuerza Bruta: Su espacio de 2^56 claves se demostró insuficiente en 1998 cuando la EFF quebró una clave en 56 horas con "Deep Crack". Hoy se quiebra en menos de 24 horas con clústeres de GPUs. Retirado oficialmente por NIST.

3. TRIPLE DES (3DES / TDEA - NIST SP 800-67 REV. 2)
   • Esquema EDE (Encrypt-Decrypt-Encrypt): C = E_K3( D_K2( E_K1( M ) ) ).
   • Descifrado: M = D_K1( E_K2( D_K3( C ) ) ).
   • Retrocompatibilidad: Si K1 = K2 = K3, el esquema colapsa a DES estándar (E_K(D_K(E_K(M))) = E_K(M)).
   • Variantes de Clave:
     - 3-Key 3DES (168 bits nominales): Seguridad efectiva de 112 bits debido al ataque Meet-in-the-Middle (MitM en 2^112 operaciones).
     - 2-Key 3DES (112 bits nominales, K1 = K3): Seguridad efectiva de ~80 bits.
   • Retiro Oficial por NIST: Conserva el bloque de 64 bits. El ataque Sweet32 (2016) demostró que tras 32 GB de datos cifrados en modo CBC se producen colisiones de bloques aprovechables para secuestro de sesiones HTTPS. El NIST retiró formalmente 3DES el 31 de diciembre de 2023.

4. ADVANCED ENCRYPTION STANDARD (AES / RIJNDAEL - FIPS 197)
   • Estandarización: Diseñado por Joan Daemen y Vincent Rijmen. Ganó el concurso abierto del NIST en 2001.
   • Matriz de Estado: Bloques fijos de 128 bits organizados en una matriz de 4×4 bytes.
   • Longitudes de Clave y Rondas:
     - AES-128: Clave de 128 bits → 10 rondas.
     - AES-192: Clave de 192 bits → 12 rondas.
     - AES-256: Clave de 256 bits → 14 rondas (resistente ante computación cuántica por algoritmo de Grover).
   • Las 4 Transformaciones de la Red de Sustitución-Permutación (SPN):
     1. SubBytes: Sustitución no lineal byte a byte mediante la S-Box de Rijndael, calculada sobre el campo finito GF(2^8) con el polinomio irreducible m(x) = x^8 + x^4 + x^3 + x + 1 seguido de una transformación afín.
     2. ShiftRows: Rotación cíclica de filas (Fila 0: 0, Fila 1: 1, Fila 2: 2, Fila 3: 3 bytes a la izquierda) para difusión inter-columnas.
     3. MixColumns: Multiplicación matricial de cada columna en GF(2^8) por el polinomio c(x) = {03}x^3 + {01}x^2 + {01}x + {02} mod x^4 + 1. (Se omite en la última ronda).
     4. AddRoundKey: Operación XOR bit a bit entre la matriz de estado y la subclave de ronda expandida.

5. MATRIZ DE VENTAJAS Y DESVENTAJAS COMPARATIVAS
┌────────────┬─────────────┬──────────────┬───────────────┬──────────────────────────┬────────────────────────┐
│ Algoritmo  │ Bloque      │ Clave Efect. │ Rondas        │ Ventajas                 │ Desventajas            │
├────────────┼─────────────┼──────────────┼───────────────┼──────────────────────────┼────────────────────────┤
│ DES        │ 64 bits     │ 56 bits      │ 16 (Feistel)  │ Simplicidad histórica    │ Clave corta, roto por  │
│            │             │              │               │ en circuitos de los 70   │ fuerza bruta (2^56)    │
├────────────┼─────────────┼──────────────┼───────────────┼──────────────────────────┼────────────────────────┤
│ 3DES       │ 64 bits     │ 112/168 bits │ 48 (3xFeistel)│ Mitigó la clave corta;   │ Muy lento (3x cómputo);│
│            │             │ (efect. 112) │               │ retrocompatible con DES  │ Sweet32 (bloque 64b)   │
├────────────┼─────────────┼──────────────┼───────────────┼──────────────────────────┼────────────────────────┤
│ AES        │ 128 bits    │ 128, 192,    │ 10, 12, 14    │ Ultrarrápido (AES-NI);   │ Requiere código de     │
│ (Rijndael) │             │ 256 bits     │ (SPN)         │ inmune a Sweet32; 256b   │ tiempo constante contra│
│            │             │              │               │ resiste Grover cuántico  │ canal lateral de caché │
└────────────┴─────────────┴──────────────┴───────────────┴──────────────────────────┴────────────────────────┘`,
  },
  {
    id: 'cripto_asimetrica_cleopatra_hibrido',
    title: 'Criptografía Asimétrica: RSA, DSA, ElGamal, Cleopatra (Gpg4win) y Cifrado Híbrido',
    category: 'Criptografía Asimétrica',
    citation: '(Diffie & Hellman, 1976; Rivest et al., 1978; RFC 9580, 2024; RFC 8017, 2016)',
    content: `CRIPTOGRAFÍA ASIMÉTRICA, GESTIÓN EN CLEOPATRA Y CIFRADO HÍBRIDO
────────────────────────────────────────────────────────────────────────
Cita académica: (Diffie & Hellman, 1976; Rivest, Shamir & Adleman, 1978; RFC 9580, 2024; RFC 8017, 2016)

1. PRINCIPIOS MATEMÁTICOS DE LA CLAVE PÚBLICA (DIFFIE-HELLMAN, 1976)
   • Funciones Trampa Unidireccionales (Trapdoor One-Way Functions):
     Son funciones matemáticas y = f(x) fáciles de computar para cualquier entrada x, pero computacionalmente inviables de invertir (hallar x dado y) salvo que se conozca un dato secreto complementario denominado "trampa" (la clave privada).
   • Par Asimétrico:
     - Clave Pública: Se comparte y divulga abiertamente. En confidencialidad se utiliza para CIFRAR.
     - Clave Privada: Se mantiene en estricto secreto por su titular. Se utiliza para DESCIFRAR.
     - Inversión en Firma Digital: La clave privada FIRMA y la clave pública VERIFICA.
   • Escalabilidad de Gestión: Para N participantes, se necesitan únicamente 2N claves (distribución lineal O(N)), superando la complejidad O(N^2) de la criptografía simétrica.

2. ALGORITMOS ASIMÉTRICOS PRINCIPALES
   • RSA (Rivest, Shamir & Adleman, 1978):
     - Fundamento: Dificultad computacional de factorizar el producto n = p × q de dos números primos gigantescos.
     - Función de Euler: φ(n) = (p - 1)(q - 1). Clave pública (e, n) con mcd(e, φ(n)) = 1; clave privada d ≡ e⁻¹ (mod φ(n)).
     - Cifrado: C = M^e mod n. Descifrado: M = C^d mod n.
     - Esquema de Relleno Obligatorio: RSA-OAEP (Optimal Asymmetric Encryption Padding - RFC 8017) para evitar ataques de texto cifrado elegido adaptativo (Bleichenbacher).
   • DSA (Digital Signature Algorithm - FIPS 186):
     - Fundamento: Problema del logaritmo discreto sobre subgrupos de campos finitos.
     - Diseñado exclusivamente para firma digital (no cifra datos).
     - Retiro por NIST: En FIPS 186-5 (2023), el NIST retiró DSA para generación de nuevas claves en favor de RSA y Curvas Elípticas.
   • ElGamal (Taher ElGamal, 1985):
     - Fundamento: Intercambio de claves Diffie-Hellman sobre grupos multiplicativos finitos.
     - Característica: Cifrado probabilístico (el mismo mensaje produce criptogramas distintos en cada ejecución debido al parámetro efímero k).

3. GESTIÓN PRÁCTICA CON CLEOPATRA (KLEOPATRA / GPG4WIN)
   • Cleopatra es el gestor gráfico de certificados OpenPGP y X.509 de la suite Gpg4win (basada en GnuPG).
   • Flujo de Generación de Claves:
     1. Menú "Archivo" → "Nuevo par de claves OpenPGP...".
     2. Ingresar Nombre Real y Correo Electrónico.
     3. "Configuración avanzada": Seleccionar algoritmo (RSA 3072/4096 bits o curva Ed25519) y fecha de caducidad.
     4. Frase de Paso (Passphrase): Contraseña de alta entropía que cifra la clave privada en disco mediante derivación S2K (String-to-Key / PBKDF2) con miles de rondas de hash.
   • Exportación de Claves:
     - Clave Pública: Se exporta a un archivo de texto plano ASCII Armor (\`.asc\` con encabezado \`-----BEGIN PGP PUBLIC KEY BLOCK-----\`). Puede compartirse por correo o subirse a servidores de claves HKP (keys.openpgp.org).
     - Clave Privada: Se resguarda en copia de seguridad protegida por contraseña o token de hardware (YubiKey / Smart Card). NUNCA se comparte.
   • Cifrado y Descifrado en Comunicaciones:
     - El emisor importa la clave pública del receptor en Cleopatra y cifra un archivo.
     - El receptor abre el archivo cifrado (\`.gpg\` o \`.asc\`), Cleopatra solicita su frase de paso para desbloquear la clave privada local, y recupera el texto claro.

4. ARQUITECTURA DE CIFRADO HÍBRIDO (HYBRID ENCRYPTION)
   • Problema: RSA es matemáticamente pesado (1000 veces más lento que AES) y no puede cifrar mensajes mayores a su módulo (máx. 190 bytes para RSA-2048 con OAEP).
   • Solución Híbrida:
     1. El emisor genera una clave de sesión simétrica efímera y aleatoria K_sesion de 256 bits.
     2. Los datos voluminosos M (documentos, bases de datos de varios gigabytes) se cifran a gran velocidad con AES-256-CBC o GCM usando K_sesion: C_datos = AES(M, K_sesion).
     3. La clave pequeña K_sesion (32 bytes) se cifra con la clave pública RSA del receptor usando OAEP: C_clave = RSA_Pub(K_sesion).
     4. Se envía el contenedor: [C_clave (256 bytes) || C_datos].
     5. El receptor descifra primero K_sesion con su clave privada RSA, y luego descifra los datos completos M con AES.`,
  },
  {
    id: 'fuerza_bruta_espacio_claves',
    title: 'Ataques de Fuerza Bruta: Diccionarios, Desencriptadores y Longitud de Clave',
    category: 'Criptoanálisis y Seguridad',
    citation: '(Stallings, 2017; NIST SP 800-131A Rev. 2, 2019; Shannon, 1949)',
    content: `ATAQUES DE FUERZA BRUTA, HERRAMIENTAS Y MATEMÁTICA DEL ESPACIO DE CLAVES
────────────────────────────────────────────────────────────────────────
Cita académica: (Stallings, 2017; NIST SP 800-131A Rev. 2, 2019; Shannon, 1949)

1. MECÁNICA DEL ATAQUE DE FUERZA BRUTA (EXHAUSTIVE KEY SEARCH)
   • Consiste en evaluar sistemáticamente cada una de las claves posibles de un algoritmo criptográfico hasta dar con aquella que produce un texto en claro inteligible o que genera el mismo hash objetivo.
   • A diferencia de los ataques criptoanalíticos (que explotan debilidades algebraicas o estadísticas en las cajas S, permutaciones o números aleatorios), la fuerza bruta es un ataque puramente exhaustivo que siempre tiene éxito si se cuenta con tiempo y cómputo suficientes.

2. DICCIONARIOS DE DATOS Y PROGRAMAS DESENCRIPTADORES
   • Diccionarios (Wordlists):
     - Listas de millones de contraseñas reales filtradas en brechas de seguridad (ej. RockYou.txt con 14.3 millones de contraseñas, SecLists).
     - Motores de Reglas (Rule-Based Attacks): Generan permutaciones automáticas aplicando sustituciones leet (\`e\` → \`3\`, \`a\` → \`@\`), sufijos numéricos (\`2024\`, \`!\`) y combinaciones fonéticas.
   • Programas Desencriptadores Modernos:
     - Hashcat: Motor de descifrado forense acelerado masivamente por GPU (CUDA y OpenCL). Capaz de probar decenas de miles de millones de hashes NTLM o MD5 por segundo en un clúster doméstico.
     - John the Ripper: Suite de auditoría multiplataforma para contraseñas de sistemas operativos (Unix shadow, Windows SAM), archivos comprimidos cifrados (ZIP, RAR) y documentos PDF.
     - Hydra y Medusa: Herramientas de ataque de fuerza bruta en red contra servicios de autenticación remota (SSH, RDP, HTTP POST login).
   • Tablas Arcoíris (Rainbow Tables): Tablas precalculadas que utilizan cadenas de reducción tiempo-memoria para invertir hashes que carecen de sal (salt).

3. RELACIÓN MATEMÁTICA CON LA LONGITUD DE LA CLAVE (EXPONENCIALIDAD 2^k)
   • El espacio de búsqueda de una clave binaria de k bits es N = 2^k.
   • Principio de Duplicación Exponencial:
     Cada bit adicional incorporado a la clave DUPLICA el tamaño total del espacio de búsqueda: 2^{k+1} = 2 × 2^k.
   • Análisis Comparativo de Longitudes:
     - 56 bits (DES): 2^56 ≈ 7.2 × 10^16 claves. Con un equipo de GPUs probando 10^11 claves/s, se recorre en 20 horas. Inseguro.
     - 80 bits (2-Key 3DES / SHA-1): 2^80 ≈ 1.2 × 10^24 claves. Quebrado por supercomputadoras y redes de botnets. Retirado por NIST.
     - 112 bits (3-Key 3DES efectivo): 2^112 ≈ 5.19 × 10^33 claves. Límite de seguridad alcanzable por estados nacionales para espionaje selectivo (retirado en 2023).
     - 128 bits (AES-128): 2^128 ≈ 3.4 × 10^38 claves. Inalcanzable con la física del universo conocido: si toda la supercomputadora más potente del mundo probara 10^18 combinaciones por segundo, tardaría más de 10^13 años (mucho más que la edad del universo, ~13.8 mil millones de años).
     - 256 bits (AES-256): 2^256 ≈ 1.15 × 10^77 claves. Resiste el Algoritmo Cuántico de Grover (que reduce la búsqueda a la raíz cuadrada: 2^{256/2} = 2^128 operaciones cuánticas efectivas).`,
  },
  {
    id: 'sistemas_distribuidos_rpc_dnie',
    title: 'Criptografía en Sistemas Distribuidos (RPC, Stubs) y el DNI Electrónico (DNIe)',
    category: 'Sistemas Distribuidos y DNIe',
    citation: '(Tanenbaum & Van Steen, 2017; RFC 5531, 2009; ICAO Doc 9303, 2021; BSI TR-03110, 2020)',
    content: `SISTEMAS DISTRIBUIDOS, RPC, STUBS Y CRIPTOGRAFÍA EN EL DNI ELECTRÓNICO (DNIe)
────────────────────────────────────────────────────────────────────────
Cita académica: (Tanenbaum & Van Steen, 2017; RFC 5531, 2009; ICAO Doc 9303, 2021; BSI TR-03110, 2020)

1. COMUNICACIONES CLIENTE-SERVIDOR Y LLAMADAS A PROCEDIMIENTO REMOTO (RPC)
   • Modelo Cliente-Servidor: Comunicación entre procesos distribuidos en nodos de red separados que intercambian solicitudes y respuestas sobre canales de transporte.
   • RPC (Remote Procedure Call - RFC 5531 / Birrell & Nelson, 1984): Abstracción que permite a una aplicación invocar métodos y rutinas alojadas en una máquina remota con la misma sintaxis que una función local.
   • El Papel de los Stubs en la Seguridad Criptográfica:
     - Client Stub: Intercepta la llamada a la función local, realiza el empaquetado de argumentos en formato estándar (Marshaling / Serialización XDR/Protobuf), cifra los parámetros confidenciales con clave simétrica (AES-256) y genera un hash o firma digital HMAC para autenticación.
     - Server Stub (Skeleton): Recibe la trama del socket de red, ejecuta la desencriptación simétrica de la carga útil, valida el resumen hash para confirmar la integridad, desempaca los tipos de datos (Unmarshaling) y ejecuta la función local del servidor.
   • Validación de Integridad mediante Hashes: Previene la inyección y alteración maliciosa de parámetros en tránsito (ataques Man-in-the-Middle) verificando que Hash(Payload_recibido) == Hash(Payload_enviado).

2. ARQUITECTURA CRIPTOGRÁFICA DEL DNI ELECTRÓNICO (DNIe)
   • Chip Criptográfico (Smart Card / Tarjeta Inteligente):
     - Microcontrolador seguro con memoria protegida (ROM, Flash/EEPROM) y coprocesador criptográfico por hardware resistente a intrusiones físicas y análisis de consumo eléctrico (DPA - Differential Power Analysis).
     - Dispositivo Cualificado de Creación de Firma (QSCD): Las claves privadas se generan dentro del silicio mediante generadores físicos de números aleatorios (TRNG) y NUNCA son leídas ni exportadas fuera del chip.
   • Certificados Digitales X.509 y Datos Biométricos:
     - Certificado de Autenticación: Acredita la identidad electrónica del ciudadano ante servicios telemáticos.
     - Certificado de Firma Digital Cualificada: Proporciona a las transacciones firma con plena equivalencia jurídica con la firma manuscrita.
     - Datos Biométricos (ICAO Doc 9303): Plantilla de huellas dactilares (Minutiae) y fotografía facial almacenadas bajo Control de Acceso Extendido (EAC).
   • Clave PIN Confidencial:
     - Número secreto que autoriza el uso de la clave privada dentro del chip.
     - Tres intentos consecutivos erróneos bloquean el chip por seguridad física.

3. PROCESO DE FIRMA DIGITAL DE UN DOCUMENTO PDF CON DNIe
   1. El software de usuario (Adobe Acrobat, AutoFirma) calcula localmente el resumen hash SHA-256 del archivo PDF completo.
   2. Envía exclusivamente los 32 bytes del hash al chip del DNIe a través del protocolo APDU (ISO/IEC 7816).
   3. El chip exige la verificación exitosa del PIN del ciudadano.
   4. El coprocesador interno del chip cifra el hash con la clave privada asimétrica (RSA-2048/3072 o ECC Brainpool): S = Hash^d mod n.
   5. El software anfitrión recibe la firma S y la incrusta en el PDF conforme a la norma europea PAdES (PDF Advanced Electronic Signatures), adjuntando el certificado del firmante y un sello de tiempo (TSA).

4. PROTOCOLOS DE CANAL SEGURO DEL CHIP: USO INTERNO DE AES Y 3DES
   • En la interfaz inalámbrica NFC/RFID (DNIe 3.0 y 4.0), las señales de radio podrían ser interceptadas por lectores clandestinos en las inmediaciones.
   • Protocolos de Comunicación Segura (Secure Messaging):
     - BAC (Basic Access Control) y PACE (Password Authenticated Connection Establishment - BSI TR-03110 / ICAO Doc 9303).
     - El lector y el chip negocian claves de sesión efímeras utilizando la clave CAN o MRZ impresa físicamente en la tarjeta.
     - Cifrado del Canal: Históricamente se utilizó 3DES en modo CBC para proteger las tramas APDU; en las generaciones modernas de DNIe se utiliza AES-128 o AES-256 en modo CBC/GCM, garantizando simultáneamente la Confidencialidad e la Integridad de la comunicación contra espionaje y manipulación.`,
  },
  {
    id: 'funciones_hash_tablas_nosql',
    title: 'Tablas Hash, Técnicas de Dispersión, Manejo de Colisiones y Bases NoSQL Clave-Valor',
    category: 'Funciones Hash y NoSQL',
    citation: '(Ullman, Aho & Hopcroft, 1988; Carter & Wegman, 1979; NIST FIPS PUB 180-4, 2015; Kleppmann, 2017; Tanenbaum & Van Steen, 2017)',
    content: `TABLAS HASH, TÉCNICAS DE DISPERSIÓN, SOLUCIÓN DE COLISIONES Y BASES CLAVE-VALOR
────────────────────────────────────────────────────────────────────────
Cita académica: (Ullman, Aho & Hopcroft, 1988; Carter & Wegman, 1979; NIST FIPS 180-4, 2015; Kleppmann, 2017)

1. TÉCNICAS CLÁSICAS DE CÁLCULO DE DIRECCIONES EN TABLAS DE DISPERSIÓN
   Las técnicas de dispersión mapean una clave natural o numérica K a una posición en un arreglo de tamaño N:
   
   A. Hashing por Residuo o Función Modular (Ullman, Aho & Hopcroft, 1988):
      • Ecuación Fundamental: H(K) = (K mod N) + 1  (indexación en base 1)
      • Mecanismo: Divide el valor entero de la clave entre el tamaño N de la tabla y toma el resto.
      • Regla de Diseño: N debe seleccionarse preferentemente como un número primo que no esté próximo a potencias de 2 o 10, para maximizar la dispersión uniforme de residuos.
      • Ventajas: Cálculo computacional ultra-rápido de una sola operación; preserva la independencia lógica y física de las claves.
      • Limitaciones: No tolera registros de longitud variable sin preprocesamiento; sensible a patrones aritméticos comunes en las claves si N no es primo.

   B. Hashing por Pliegue (Folding):
      • Ecuación: H(K) = digmensig(d₁..dᵢ) + (d₂..dᵢ) + ... + 1
      • Mecanismo: La clave se divide en segmentos sucesivos de igual longitud (salvo el último que puede contener menos dígitos). Estos bloques se superponen y se suman algebraicamente. El resultado se reduce módulo N y se le suma 1.
      • Ventajas: Sencillo de implementar en hardware/software; aprovecha todos los dígitos de claves muy extensas (ej. códigos ISBN o números de serie).
      • Limitaciones: Puede arrojar distribuciones erráticas o sesgadas si las particiones presentan regularidades o simetrías numéricas repetitivas.

   C. Hashing por Cuadrado Medio (Mid-Square):
      • Ecuación: H(K) = extractCentralDigits(K²) + 1
      • Mecanismo: Se eleva la clave K al cuadrado (K²) y se extraen los dígitos intermedios o centrales, cuyo número de cifras corresponde al orden de magnitud de la tabla N (ej. si N = 100, se extraen 2 dígitos centrales).
      • Ventajas: Excelente distribución probabilística cuando la tabla opera con factores de carga bajos (α < 0.5), ya que prácticamente todos los dígitos de la clave original participan en la determinación del valor central del cuadrado.
      • Limitaciones: Rango numérico limitado por el desbordamiento de enteros (overflow) al elevar al cuadrado claves grandes en registros numéricos de 32 o 64 bits.

2. MANEJO Y TÉCNICAS DE SOLUCIÓN DE COLISIONES
   Una colisión se define matemáticamente como H(k₁) = H(k₂) con k₁ ≠ k₂. Se analizan dos familias cardinales:

   A. Direccionamiento Abierto (Open Addressing):
      Todas las llaves se almacenan directamente dentro del arreglo principal:
      • 1. Prueba Lineal (Linear Probing):
           hᵢ(K) = (h₀(K) + i) mod N  para i = 1, 2, ...
           - Recorre secuencialmente casilla por casilla hasta hallar un espacio vacío.
           - Defecto Crítico: Agrupamiento Primario (Primary Clustering). Las llaves colisionadas tienden a amontonarse en bloques contiguos, degradando el tiempo de búsqueda a O(N) conforme el factor de carga α = n/N se aproxima a 1.
      • 2. Prueba Cuadrática (Quadratic Probing):
           hᵢ(K) = (h₀(K) + c₁·i + c₂·i²) mod N
           - Utiliza un desplazamiento no lineal. Rompe el agrupamiento primario, aunque puede provocar agrupamiento secundario si dos claves tienen el mismo hash inicial.
      • 3. Doble Dirección o Doble Hashing (Double Hashing):
           hᵢ(K) = (h₀(K) + i · h₂(K)) mod N
           - Aplica una segunda función hash h₂(K) independiente que determina el tamaño del salto (con h₂(K) coprimo respecto a N, ej. 1 + (K mod (N - 1))).
           - Propiedad Demostrada (Carter & Wegman, 1979): Ofrece un comportamiento casi óptimo sin conglomerados, dispersando uniformemente las llaves incluso con factores de carga moderados a altos.

   B. Encadenamiento Separado (Separate Chaining):
      • Cada celda del arreglo actúa como cabecera de una lista enlazada dinámica.
      • Ventajas: Altamente dinámico y resistente; la tabla nunca rechaza inserciones por "estar llena", manteniendo un tiempo promedio O(1 + α).
      • Comparación con Arreglos Anidados: Crear subvectores preasignados por casilla es ineficiente e inviable por el desperdicio masivo y desbordamiento de memoria preasignada.

3. CUADRO COMPARATIVO: MÉTODOS DE CÁLCULO DE DIRECCIONES (SEGÚN FACTOR DE CARGA)
   ┌──────────────────┬─────────────────────────────────────┬─────────────────────────────────────┐
   │ Método           │ Principales Ventajas                │ Desventajas y Limitaciones          │
   ├──────────────────┼─────────────────────────────────────┼─────────────────────────────────────┤
   │ Hash por Residuo │ Inmediatez O(1); óptimo con N primo;│ Sensible al factor de carga alto si │
   │                  │ preserva independencia de claves.   │ las claves no son coprimas con N.   │
   ├──────────────────┼─────────────────────────────────────┼─────────────────────────────────────┤
   │ Medio Cuadrado   │ Rápido; dispersión muy uniforme en  │ Riesgo de desbordamiento de enteros │
   │                  │ tablas con factores de carga bajos. │ en K²; requiere normalizar dígitos. │
   ├──────────────────┼─────────────────────────────────────┼─────────────────────────────────────┤
   │ Hash por Pliegue │ Cálculo simple; procesa claves muy  │ Resultados erráticos si los dígitos │
   │                  │ largas sumando segmentos contiguos. │ de la clave son redundantes/sesgados│
   └──────────────────┴─────────────────────────────────────┴─────────────────────────────────────┘

4. EL SALTO HACIA LAS BASES DE DATOS NOSQL CLAVE-VALOR
   • En bases de datos tradicionales (PostgreSQL, Oracle), los índices B-Tree mantienen un costo de búsqueda O(log N).
   • En sistemas NoSQL modernos (Amazon DynamoDB, Redis, Memcached), los motores operan sobre gigantescas Tablas Hash Distribuidas (DHT).
   • Mediante Hashing Consistente (Consistent Hashing - Karger et al., 1997), las claves se dispersan sobre un anillo circular de 2^128 posiciones, permitiendo localizar en microsegundos qué nodo o partición física del clúster almacena el dato sin necesidad de bloqueos globales ni recorridos secuenciales.`,
  },
  {
    id: 'laboratorio_openssl_cyberchef',
    title: 'Laboratorio Práctico: OpenSSL CLI (Proceso Asimétrico, genrsa, rsa, pkeyutl, dgst, cat vs xxd) y CyberChef',
    category: 'Laboratorio y Práctica',
    citation: '(The OpenSSL Project, 2024; RFC 8017 / PKCS #1 v2.2, 2016; GCHQ CyberChef)',
    content: `GUÍA DE LABORATORIO: OPENSSL CLI (PROCESO ASIMÉTRICO, INTEGRIDAD SHA-256, CAT VS XXD) Y CYBERCHEF
────────────────────────────────────────────────────────────────────────
Cita académica: (The OpenSSL Project, 2024; RFC 8017 / PKCS #1 v2.2, 2016; GCHQ CyberChef)

1. PROCESO COMPLETO DE ENCRIPTACIÓN ASIMÉTRICA EN OPENSSL CLI (PREGUNTA 4 DE EXAMEN)
   El cifrado asimétrico en OpenSSL utiliza un par de llaves matemáticamente vinculadas donde la CLAVE PÚBLICA CIFRA y la CLAVE PRIVADA DESCIFRA:

   • Etapa 1 - Creación del archivo en texto plano:
     $ echo "Mensaje secreto de laboratorio" > mensaje.txt
     $ cat mensaje.txt
     (Se crea el archivo original y con el comando cat se visualiza su contenido legible en consola).

   • Etapa 2 - Generación de la Clave Privada RSA (2048 bits):
     $ openssl genrsa -out privada.pem 2048
     $ cat privada.pem
     (Se genera primero la llave privada en formato PEM Base64. Al ejecutar cat privada.pem se observa el bloque de caracteres y símbolos codificados que se debe mantener en estricto secreto).

   • Etapa 3 - Extracción / Exportación de la Clave Pública:
     $ openssl rsa -in privada.pem -pubout -out publica.pem
     $ cat publica.pem
     (A partir de la clave privada se calcula y exporta la clave pública en publica.pem, la cual sí se comparte).

   • Etapa 4 - Cifrado del archivo con la Clave Pública:
     $ openssl pkeyutl -encrypt -pubin -inkey publica.pem -in mensaje.txt -out mensaje_cifrado.enc
     (En versiones anteriores también: openssl rsautl -encrypt -pubin -inkey publica.pem -in mensaje.txt -out mensaje_cifrado.enc).

   • Etapa 5 - Visualización del cifrado (Diferencia técnica entre cat y xxd):
     $ xxd mensaje_cifrado.enc
     - Aclaración fundamental del profesor: El comando xxd realiza un volcado en hexadecimal de archivos binarios (como el archivo cifrado), pero NO es el comando para leer texto ni llaves. Para visualizar texto legible o inspeccionar los archivos de llaves .pem se debe utilizar siempre el comando cat.

   • Etapa 6 - Descifrado del archivo con la Clave Privada:
     $ openssl pkeyutl -decrypt -inkey privada.pem -in mensaje_cifrado.enc -out mensaje_descifrado.txt

   • Etapa 7 - Visualización del mensaje recuperado:
     $ cat mensaje_descifrado.txt
     (Comprueba que el contenido volvió a ser texto claro idéntico al original).

2. EXPLICACIÓN PARÁMETRO POR PARÁMETRO DE LOS COMANDOS DE GENERACIÓN DE CLAVES
   A) Comando de Clave Privada:
      openssl genrsa -out privada.pem 2048
      • openssl: Invoca la herramienta criptográfica OpenSSL en la terminal.
      • genrsa: Subcomando que ordena generar una clave privada con el algoritmo asimétrico RSA.
      • -out privada.pem: Parámetro de salida (output) que define el nombre del archivo donde se guardará la clave privada.
      • 2048: Longitud de la clave en bits (estándar moderno recomendado equivalente a 112 bits de seguridad simétrica).

   B) Comando de Clave Pública:
      openssl rsa -in privada.pem -pubout -out publica.pem
      • openssl: Invoca la herramienta OpenSSL.
      • rsa: Subcomando para procesar y gestionar claves RSA.
      • -in privada.pem: Parámetro de entrada (input) que indica el archivo de clave privada de origen.
      • -pubout: Instrucción que ordena extraer y exportar únicamente la clave pública.
      • -out publica.pem: Parámetro de salida (output) con el nombre del archivo donde se guardará la clave pública.

3. CASUÍSTICA DE EXAMEN: AUDITORÍA DE INTEGRIDAD CON OPENSSL (ARCHIVO prueba.txt CON UN PUNTO)
   • Planteamiento del caso: Se recibe un archivo prueba.txt que ha transitado por la red junto con su hash SHA-256 original conocido (que inicia por ejemplo en 845b...), y se desea descartar si fue interceptado o modificado.
   • Comando de verificación en OpenSSL:
     $ openssl dgst -sha256 prueba.txt
     (Alternativa en Windows CMD: certutil -hashfile prueba.txt SHA256).
   • Qué ocurre al agregar un solo punto (.) al contenido del archivo:
     Por el Efecto Avalancha de SHA-256, basta modificar un único carácter (agregar un punto al final del texto y guardar) para que el nuevo hash calculado cambie radicalmente desde el inicio (pasando de empezar en 845b... a empezar en 3f7...).
   • Evidencia y conclusión técnica:
     Al comparar el hash inicial con el hash recién calculado se demuestra que NO COINCIDEN, lo cual constituye evidencia irrefutable de que el archivo fue alterado y su INTEGRIDAD fue comprometida (recordando que el hash verifica integridad, no confidencialidad).

4. CIFRADO SIMÉTRICO Y RECETAS EN CYBERCHEF
   • Cifrado Simétrico AES-256-CBC en OpenSSL:
     $ openssl enc -aes-256-cbc -salt -pbkdf2 -in mensaje.txt -out mensaje.enc -k MiClaveSecreta
     $ openssl enc -d -aes-256-cbc -pbkdf2 -in mensaje.enc -out recuperado.txt -k MiClaveSecreta
   • Pipelines en CyberChef:
     - Simétrico: Operación "AES Encrypt" (Modo CBC, Key 256 bits en Hex, IV 128 bits en Hex, Padding PKCS#7).
     - Asimétrico: Operación "RSA Encrypt" / "RSA Decrypt" con esquema OAEP y SHA-256.`,
  },
  {
    id: 'protocolo_handshake_8_pasos_wireshark',
    title: 'Protocolo SSL/TLS: Los 4 Subprotocolos, los 8 Pasos del Handshake (Simetría y Asimetría) y Evidencia en Wireshark',
    category: 'Protocolos y Seguridad en Red',
    citation: '(Polanía Tovar, 2024, pp. 30–35; Dierks & Rescorla / IETF RFC 5246, 2008; Rescorla / IETF RFC 8446, 2018)',
    content: `EL PROTOCOLO SSL/TLS, LOS 8 PASOS DEL HANDSHAKE Y AUDITORÍA EN TIEMPO REAL CON WIRESHARK (PREGUNTA 1 DE EXAMEN)
────────────────────────────────────────────────────────────────────────
Cita académica: (Polanía Tovar, 2024, pp. 30–35; Dierks & Rescorla / IETF RFC 5246, 2008)

1. DEFINICIÓN Y LOS 4 SUBPROTOCOLOS DE SSL/TLS (PÁGINAS 30–32 DEL PDF)
   • El protocolo Secure Sockets Layer (SSL, creado por Netscape en 1994, versiones 2.0 en 1995 y 3.0 en 1996, hoy obsoletas) y su sucesor estándar Transport Layer Security (TLS 1.0 en 1999, 1.1 en 2006, 1.2 en 2008 y 1.3 en 2018) tienen como finalidad mantener la integridad, confidencialidad y autenticidad de las comunicaciones cliente-servidor (principalmente en HTTPS sobre TCP puerto 443 y SMTP con STARTTLS).
   • El protocolo SSL/TLS consta de cuatro subprotocolos fundamentales:
     1. Handshake Protocol (Protocolo de enlace o apretón de manos): Realiza el establecimiento de sesión y la negociación de opciones determinando las claves simétricas por sesión que la capa de registro utiliza de forma masiva.
     2. Record Protocol (Capa de registro): Los mensajes tienen un encabezado y un valor hash; la carga útil se puede comprimir y encapsula la verificación de integridad y longitud.
     3. Cipher Spec Protocol (Especificación de cifrado): Marca el comienzo de la comunicación segura, activando el conjunto criptográfico acordado por el servidor y el cliente para cifrar todos los mensajes. (No es un algoritmo de cifrado simétrico en sí mismo, sino el subprotocolo interruptor que lo activa).
     4. Alert Protocol (Alerta): Informa cualquier error o advertencia mediante descripción de alerta y nivel de gravedad.

2. EXPLICACIÓN DE LA COMUNICACIÓN CLIENTE-SERVIDOR EN LOS 8 PASOS DEL HANDSHAKE (PÁGINAS 31–33)
   La capa de protocolo de enlace realiza el establecimiento de sesión y la negociación de opciones, determinando las claves simétricas por sesión. Implica la negociación de sesiones, versiones del protocolo SSL/TLS, conjuntos de cifrado, intercambios de cadenas de certificados y cualquier autenticación necesaria. La comunicación entre el cliente y el servidor durante la fase de handshake se realiza con el mensaje con formas predefinidas:

   1- El cliente envía "Cliente Hola" (Client Hello), con la versión de TLS/SSL y los conjuntos de cifrado que admite (viaja en formato de texto limpio, pág. 42).
   2- El servidor responde con "Hola del servidor" (Server Hello): el conjunto de cifrado que eligió, el ID de sesión y su certificado digital. (El ciphersuite "se determina dinámicamente cuando la conexión se inicia" y "especifica el método de autenticación, el intercambio de claves, la función hash y la MAC", pág. 33).
   3- El cliente verifica el certificado digital del servidor mediante la clave pública del servidor. (Criptografía Asimétrica - Autenticación).
   4- El cliente envía un byte generado aleatoriamente, que servirá para obtener la clave secreta. Ese byte se cifra con la clave pública del servidor y el servidor lo descifra con su clave privada. (Criptografía Asimétrica - Intercambio de Clave).
   5- Si el servidor lo solicitó, el cliente envía también su certificado digital y el servidor puede verificar su identidad.
   6- El servidor verifica el certificado del cliente. (Criptografía Asimétrica - Autenticación Mutua Opcional).
   7- El cliente envía "cliente finalizado" (Client Finished), cifrado con la clave secreta generada antes. (Criptografía Simétrica).
   8- El servidor envía "servidor finalizado" (Server Finished) para indicar que también terminó.

   • Transición al cifrado de sesión: Finalizado el handshake, entra en acción el subprotocolo Cipher Spec ("comienzo de la comunicación segura, ya que el conjunto criptográfico acordado se utiliza para cifrar todos los mensajes", pág. 32), y a lo largo de la sesión tanto el servidor como el cliente envían y reciben mensajes utilizando un mecanismo de cifrado simétrico (AES en modos CBC o GCM, siendo GCM el más seguro y compatible con TLS 1.2 y 1.3, pág. 33).

3. PROCEDIMIENTO PARA EVIDENCIAR EL HANDSHAKE EN TIEMPO REAL, PUERTOS Y COMUNICACIÓN (WIRESHARK)
   El cliente que se conecta a un servidor mediante HTTPS abrirá una conexión TCP y establecerá una sesión TLS directamente (pág. 30). Para evidenciarlo en tiempo real con la herramienta Wireshark:

   1- Capturar el tráfico en tiempo real con Wireshark en la interfaz de red activa mientras se entra a un sitio HTTPS.
   2- Filtrar en la barra superior por: tls
   3- Ir al menú Estadísticas -> Gráfica de flujo (Statistics -> Flow Graph).
   4- Mostrar el puerto 443 del servidor (HTTPS). Por ahí sale el Server Hello de regreso hacia el puerto efímero de la máquina cliente.
   5- Identificar la secuencia cronológica de mensajes entre cliente y servidor:
      • Client Hello (cliente -> servidor:443)
      • Server Hello, Certificate, Server Key Exchange, Server Hello Done (servidor:443 -> cliente)
      • Client Key Exchange, Change Cipher Spec, Encrypted Handshake Message (cliente -> servidor:443). Esta es la fase de transición crítica donde se calculan las claves de sesión maestras y se activa el cifrado.
      • Change Cipher Spec, Encrypted Handshake Message (servidor:443 -> cliente)
      • Application Data: los datos de la aplicación ya viajan completamente cifrados.
   6- Abrir el paquete de transición en el panel de detalles y mostrar en la capa Transport Layer Security el tipo de contenido (Handshake), la presencia de la clave pública en el certificado y la versión del protocolo (TLS 1.2).`,
  },
  {
    id: 'ataques_vulnerabilidades_ssltls_certificados',
    title: 'Ataques a la Criptografía y Protocolos TLS y SSL: Pasivos, Activos, MITM, Ciphersuites, FREAK y ECC',
    category: 'Criptoanálisis y Seguridad',
    citation: '(Polanía Tovar, 2024, pp. 39–45; Stricot-Tarboton, Chaisiri & Ko, 2016; Mavrogiannopoulos et al., 2012)',
    content: `TAXONOMÍA DE ATAQUES A LA CRIPTOGRAFÍA Y PROTOCOLOS SSL/TLS (PREGUNTA 3 DE EXAMEN)
────────────────────────────────────────────────────────────────────────
Cita académica: (Polanía Tovar, 2024, pp. 39–45; Stricot-Tarboton et al., 2016; Mavrogiannopoulos et al., 2012)

1. LOS DOS GRANDES GRUPOS DE ATAQUES (PÁGINA 39 DEL PDF)
   1. Ataques Pasivos: Espían las conexiones sin modificarlas para conocer las identidades y capacidades criptográficas de clientes y servidores (versiones de protocolo, certificados y conjuntos de cifrado).
   2. Ataques Activos: Cambian o manipulan los mensajes enviados en la red, permitiendo que el atacante se haga pasar por el servidor o el cliente.

2. DESGLOSE OBJETIVO DE ATAQUES ACTIVOS Y VULNERABILIDADES (PÁGINAS 40–44 DEL PDF)
   • Ataque Man-In-The-Middle (MITM / Hombre en el medio - Pág. 40):
     El atacante se inserta secretamente entre el cliente y el servidor para interceptar y alterar el flujo de datos. Captura la clave pública del servidor y entrega su propia clave pública al cliente, quien da por sentado que es la del servidor legítimo y envía la información al atacante.

   • Cinco clases de vulnerabilidades explotadas en MITM (Págs. 40–41):
     1. Cipher Block Chaining (CBC): Si el último bloque no es múltiplo del tamaño de bloque, se llena con relleno (padding). El servidor solo verifica la longitud del relleno y el código MAC, pero ignora su contenido; el atacante manipula el relleno en modo CBC para descifrar mensajes HTTPS (ej. ataque Zombie Poodle, pág. 44).
     2. Compression (Compresión): Aprovecha la compresión del contenido en comunicaciones HTTPS comparando diferencias de tamaño en los mensajes, lo que permite inferir su contenido.
     3. Export Key (Claves de exportación): Explota claves débiles de grado de exportación (creadas para cumplir antiguas regulaciones de EE. UU. que limitaban la solidez del software) para romper y descifrar las comunicaciones HTTPS.
     4. Implementation Error (Errores de implementación): Aprovecha errores en el sistema o características de seguridad mal aplicadas en el software.
     5. Renegotiation (Renegociación): Explota la función que cambia parámetros de conexión HTTPS y claves a pedido en conexiones existentes.

   • Ataque a "Ciphersuites" (Pág. 42):
     Como la lista de algoritmos propuestos en el mensaje inicial ClientHello viaja en formato de texto limpio, el atacante MITM la intercepta y reemplaza el conjunto de cifrado del cliente por versiones más débiles o por una lista de cifrado NULL (sin protección alguna).

   • Ataque por longitudes cortas de claves criptográficas (Págs. 36, 42–43):
     Explota claves cortas mediante fuerza bruta (como DES de 56 bits, pág. 36) o engaña a servidores que mantienen soporte para modos de exportación (RSA_EXPORT limitadas a 512 bits) para degradar la conexión a claves débiles, especialmente en combinación con el ataque FREAK.

   • Ataques entre protocolos (Cross-protocol) e intercambio de claves ECC (Págs. 43–44):
     Manipulan mensajes del Handshake (como ServerKeyExchange) aprovechando la compatibilidad con protocolos antiguos o alterando la negociación entre cliente y servidor en intercambios efímeros de curva elíptica (ECDHE) y Diffie-Hellman efímero (DHE) para hacerse pasar por el servidor.

3. MECANISMOS DE PROTECCIÓN CONTRA MITM (PÁGINAS 41–42 DEL PDF)
   • Soluciones de terceros (Third-Party Solutions): Protección de la primera conexión a un nuevo dominio y certificación escalable.
   • Detección y mitigación usando conocimiento previo:
     - Registros DNS CAA (Certification Authority Authorization - RFC 6844) para restringir qué CA puede emitir certificados para un host.
     - Envío del certificado del servidor en la respuesta DNS y declarar sitios accesibles solo por HTTPS.
     - Extensión Public Key Pinning for HTTP (HPKP - RFC 7469) y declaración de huellas dactilares de servidor autorizadas.
     - Autenticación mutua robusta y verificación de todos los mensajes del handshake mediante códigos MAC en el mensaje Finished.`,
  },
  {
    id: 'puertos_protocolos_bd_transito_reposo',
    title: 'Puertos de Comunicación (Seguros vs Inseguros), Certificados X.509 (DV, OV, EV) y Cifrado de Bases de Datos',
    category: 'Infraestructura y Comunicaciones',
    citation: '(Cotton et al. / IETF RFC 6335, 2011; Polanía Tovar, 2024, pp. 30–39; Cooper et al. / IETF RFC 5280, 2008)',
    content: `PUERTOS DE COMUNICACIÓN, CERTIFICADOS DIGITALES (DV, OV, EV) Y ENCRIPTACIÓN EN TRÁNSITO Y EN REPOSO
────────────────────────────────────────────────────────────────────────
Cita académica: (IETF RFC 6335, 2011; Polanía Tovar, 2024, pp. 30–39; IETF RFC 5280, 2008)

1. CONCEPTO DE PUERTOS EN LAS COMUNICACIONES Y RANGOS IANA
   • Un puerto es un punto final lógico en la Capa de Transporte (TCP/UDP) que identifica a qué servicio o proceso específico del servidor se entregan los paquetes que llegan a una dirección IP.
   • Los 65,535 puertos se dividen en 3 categorías (IANA / RFC 6335):
     1. Puertos Bien Conocidos (0–1023): Servicios centrales de red (HTTP, HTTPS, SSH, FTP, SMTP, DNS).
     2. Puertos Registrados (1024–49151): Aplicaciones corporativas y motores de bases de datos (ej. SQL Server 1433, PostgreSQL 5432).
     3. Puertos Dinámicos o Efímeros (49152–65535): Puertos temporales abiertos por el cliente al iniciar una conexión.

2. TABLA DE PUERTOS INSEGUROS (TEXTO PLANO) VS PUERTOS SEGUROS (CIFRADOS)
   ┌─────────────────┬───────────────────┬───────────────────────────────────────┬─────────────────┬──────────────────────────┐
   │ Puerto Inseguro │ Protocolo         │ Riesgo (Sin Cifrado)                  │ Puerto Seguro   │ Protocolo Seguro         │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 80              │ HTTP              │ Páginas, formularios y cookies en     │ 443             │ HTTPS (HTTP sobre TLS)   │
   │                 │                   │ texto plano legible por sniffers.     │                 │                          │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 21 (y 20)       │ FTP               │ Usuario, clave y archivos en claro.   │ 22 (o 990)      │ SFTP (SSH) / FTPS (TLS)  │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 23              │ Telnet            │ Sesión remota y clave root en claro.  │ 22              │ SSH (Secure Shell)       │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 25              │ SMTP              │ Correos en texto plano por defecto.   │ 587 / 465       │ SMTP con STARTTLS / TLS  │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 110             │ POP3              │ Descarga de correos sin cifrar.       │ 995             │ POP3S (POP3 sobre TLS)   │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 143             │ IMAP              │ Sincronización de buzón sin cifrar.   │ 993             │ IMAPS (IMAP sobre TLS)   │
   ├─────────────────┼───────────────────┼───────────────────────────────────────┼─────────────────┼──────────────────────────┤
   │ 389             │ LDAP              │ Consultas de directorio en claro.     │ 636             │ LDAPS (LDAP sobre TLS)   │
   └─────────────────┴───────────────────┴───────────────────────────────────────┴─────────────────┴──────────────────────────┘

3. DIFERENCIA ENTRE PROTOCOLO SSL/TLS Y CERTIFICADO DIGITAL X.509 (DV, OV, EV)
   • Regla fundamental de clase: "Los certificados NO cifran por sí mismos; quien cifra es el protocolo TLS".
     - El certificado digital es un documento estándar X.509 emitido por una Autoridad de Certificación (CA) que identifica al titular y transporta su clave pública.
     - El protocolo TLS es el motor criptográfico que utiliza esa clave pública durante el Handshake (asimétrica) y luego cifra los datos de la sesión (simétrica).
   • Los 3 niveles de validación de certificados (Polanía Tovar, 2024, pág. 39):
     1. DV (Domain Validation - Validación de Dominio): Solo requiere que el solicitante demuestre autoridad sobre el dominio (alojar contenido web o acceder a un correo del dominio). Confianza de identidad básica.
     2. OV (Organization Validation - Validación de Organización): Exige que la CA emisora verifique legalmente la existencia de la organización solicitante. Confianza media/corporativa.
     3. EV (Extended Validation - Validación Extendida): Exige que la CA siga una guía extensa de auditoría para verificar la entidad solicitante. Tiene la mayor validez en garantía de identidad y reduce significativamente los ataques de phishing (pág. 39). (Los tres niveles brindan la misma fortaleza de cifrado técnico).

4. ENCRIPTACIÓN DE DATOS ALMACENADOS Y BASES DE DATOS (EN TRÁNSITO Y EN REPOSO)
   • Datos almacenados y unidades de medida: Toda la información residente en unidades de almacenamiento se denomina datos almacenados (cuantificados en bit, byte = 8 bits, KB, MB, GB, TB, PB).
   • Encriptación en la Base de Datos en Tránsito: Protege la información mientras viaja por la red entre la aplicación cliente y el servidor de base de datos mediante canales TLS/SSL.
   • Encriptación en la Base de Datos en Reposo (Data at Rest): Protege los archivos físicos de la base de datos, tablas, columnas y copias de seguridad (backups) almacenados en disco mediante cifrado simétrico AES-256 (ej. TDE - Transparent Data Encryption).`,
  },
  {
    id: 'caso_netflix_arquitectura_clave_valor_tablas_hash',
    title: 'Caso de Estudio Netflix: Base de Datos Políglota, Arquitectura, Clave-Valor, Tablas Hash, Cassandra y EVCache',
    category: 'Funciones Hash y NoSQL',
    citation: '(Lakshman & Malik, 2010; Netflix TechBlog, 2023; Kleppmann, 2017, pp. 69–90)',
    content: `ANÁLISIS DEL CASO NETFLIX: ARQUITECTURA DE DATOS, CLAVE-VALOR Y TABLAS HASH (TAREA DE EXPOSICIÓN)
────────────────────────────────────────────────────────────────────────
Cita académica: (Lakshman & Malik / Apache Cassandra, 2010; Netflix TechBlog, 2023; Kleppmann, 2017)

1. ¿CON QUÉ TIPO DE BASE DE DATOS TRABAJA NETFLIX? (PERSISTENCIA POLÍGLOTA)
   Netflix no utiliza un único motor, sino una arquitectura de persistencia políglota en la nube (AWS), seleccionando la base de datos óptima según el patrón de acceso:
   • Bases de Datos NoSQL (Columna Ancha y Clave-Valor):
     - Apache Cassandra (NoSQL Wide-Column / Basada en modelo clave-valor distribuido): Es la columna vertebral para datos masivos de escritura intensiva, alta disponibilidad mundial y cero puntos únicos de fallo.
     - EVCache (Ephemeral Volatile Cache - Almacén Clave-Valor distribuido en memoria basado en Memcached): Capa de caché ultrarrápida para lecturas en milisegundos.
   • Bases de Datos Relacionales (SQL):
     - Amazon Aurora (PostgreSQL / MySQL distribuido): Utilizada para datos estructurados que exigen transacciones ACID estrictas, como facturación, cobros y gestión contable.

2. ¿QUÉ TIPO DE ARQUITECTURA UTILIZA EN SU NEGOCIO?
   • Arquitectura de Microservicios Distribuida en la Nube:
     Cientos de microservicios desacoplados donde cada servicio gestiona su propio almacenamiento sin bloqueos centralizados.
   • Capa de Abstracción de Datos Clave-Valor (Netflix Key-Value Data Abstraction Layer - KV DAL):
     Para estandarizar el acceso a motores subyacentes como Cassandra y EVCache, Netflix diseñó una capa de abstracción basada en un mapa de dos niveles:
     - Primer nivel: Un identificador de cadena hasheado (Idempotency / Partition Key) que distribuye la carga mediante Consistent Hashing.
     - Segundo nivel: Un mapa ordenado de pares clave-valor de bytes.

3. ¿UTILIZA CLAVE-VALOR Y TABLAS HASH?
   Sí, Netflix utiliza extensivamente el modelo clave-valor y las tablas hash tanto en infraestructura como en algoritmos:
   • En Infraestructura Distribuida:
     - EVCache opera como una tabla hash distribuida en memoria RAM (Key-Value Store) donde la clave es el identificador de perfil/recurso y el valor es el bloque JSON/binario precalculado.
     - El particionamiento en Cassandra utiliza funciones hash (Murmur3Partitioner) sobre la clave primaria para ubicar en O(1) a qué nodo del anillo pertenece el dato.
   • En Algoritmos de Recomendación en Tiempo Real:
     - Los servicios de personalización emplean tablas hash en memoria para consultar calificaciones y vectores de características en tiempo constante O(1), indexados por ID de usuario e ID de título.

4. ¿QUÉ BASE DE DATOS SE REQUIERE PARA LAS PREFERENCIAS DEL USUARIO Y EL HISTORIAL?
   La entrega de preferencias e historial de visualización opera en una arquitectura dual de dos capas:
   1. Persistencia Duradera del Historial y Preferencias (Datos en Bruto):
      Se requiere Apache Cassandra (NoSQL), capaz de registrar millones de escrituras por segundo (qué vio el usuario, en qué segundo pausó, calificaciones e interacciones).
   2. Entrega Instantánea al Usuario en Tiempo Real (Baja Latencia):
      Los motores de recomendación procesan el historial de Cassandra y precalculan la página de inicio personalizada de cada perfil, guardando el resultado en EVCache (base de datos clave-valor en memoria). Cuando el usuario abre Netflix, sus preferencias se sirven en milisegundos desde EVCache con complejidad O(1).`,
  },
  {
    id: 'iso27001_control_a824_gestion_claves',
    title: 'NTP-ISO/IEC 27001:2022 y Control A.8.24: Uso de la Criptografía y Ciclo de Vida de Claves en el SGSI',
    category: 'Estándar de Seguridad / Gestión de Riesgos',
    citation: '(INACAL / ISO/IEC 27001, 2022; Centro Criptológico Nacional [CCN], 2026)',
    content: `1. CONTEXTO NORMATIVO: LA NORMA NTP-ISO/IEC 27001:2022 EN EL PERÚ
La norma técnica peruana NTP-ISO/IEC 27001:2022, adoptada por el Instituto Nacional de Calidad (INACAL) en alineación con el estándar internacional ISO/IEC 27001:2022, define los requisitos formales para establecer, implementar, mantener y mejorar continuamente un Sistema de Gestión de Seguridad de la Información (SGSI).

En su edición 2022, el Anexo A de controles fue completamente reestructurado y simplificado en 4 temáticas esenciales (reduciendo de 114 a 93 controles):
   • Cláusula 5: Controles Organizacionales (37 controles).
   • Cláusula 6: Controles de Personas (8 controles).
   • Cláusula 7: Controles Físicos (14 controles).
   • Cláusula 8: Controles Tecnológicos (34 controles).

2. EL CONTROL TECNOLÓGICO A.8.24 ("USO DE LA CRIPTOGRAFÍA"):
El Control A.8.24 exige que la organización defina, implemente y supervise políticas estrictas sobre el uso de la criptografía y la gestión de claves para proteger la confidencialidad, autenticidad, integridad y el no repudio de la información crítica:
   • Política de Criptografía:
     - Definición de algoritmos aprobados según el nivel de sensibilidad de los activos (ej. AES-256 para reposo, TLS 1.3 para tránsito, SHA-256 / SHA-3 para integridad, y RSA >= 3072 bits o ECDSA P-384 para firmas digitales).
     - Prohibición expresa de algoritmos obsoletos o vulnerables a ataques de colisión y compromiso de clave (DES, 3DES, RC4, MD5, SHA-1).
   • Control A.8.20 ("Seguridad en Redes"):
     - Complementa al Control A.8.24 exigiendo la protección del tráfico que transita por redes internas y públicas mediante canales cifrados de transporte (HTTPS sobre puerto TCP 443, SSH puerto 22, IPSec).

3. GESTIÓN INTEGRAL DEL CICLO DE VIDA DE CLAVES CRIPTOGRÁFICAS (KEY LIFECYCLE MANAGEMENT):
El control A.8.24 estipula que la robustez de un sistema criptográfico no depende únicamente del algoritmo, sino primordialmente de la custodia y administración de sus claves. El ciclo de vida de claves consta de 7 fases obligatorias:
   1. Generación Segura:
      - Las claves deben crearse utilizando Generadores de Números Aleatorios Criptográficamente Seguros (CSPRNG) o fuentes de entropía física en hardware.
      - Se deben emplear longitudes conformes a las recomendaciones vigentes (NIST SP 800-57 y CCN-STIC 825).
   2. Almacenamiento Protegido:
      - Las claves maestras y privadas nunca deben almacenarse en texto plano en el código fuente, repositorios Git ni bases de datos convencionales.
      - Se exige el uso de Módulos de Seguridad de Hardware (Hardware Security Modules - HSM certificados FIPS 140-2/140-3 Nivel 3), Módulos de Plataforma Confiable (TPM) o tarjetas inteligentes con microcontroladores seguros (Smart Cards como el DNI electrónico).
   3. Distribución Segura:
      - Transporte mediante canales autenticados y cifrados, o derivación de claves mediante protocolos de acuerdo como Diffie-Hellman Efímero con Curvas Elípticas (ECDHE) o encapsulamiento KEM.
   4. Respaldo y Custodia (Key Escrow & Recovery):
      - Procedimientos de respaldo cifrado y recuperación ante desastres mediante esquemas de control dual y división de secretos (ej. Secreto Compartido de Shamir, donde se requieren M de N custodios para recomponer una clave raíz).
   5. Rotación Periódica:
      - Reemplazo programado de claves criptográficas según su criptoperiodo (tiempo máximo durante el cual una clave puede utilizarse legítimamente para evitar acumulación de texto cifrado susceptible a criptoanálisis).
   6. Revocación Inmediata:
      - Mecanismos de desactivación instantánea en caso de sospecha de compromiso, pérdida de custodia o cese de personal autorizado, publicando listas de revocación de certificados (CRL) y servicios de validación de estado en línea (OCSP).
   7. Destrucción Definitiva (Crypto-Shredding):
      - Sobreescritura criptográfica irreversible y desmagnetización física de los medios de almacenamiento para asegurar que las claves retiradas no puedan recuperarse bajo ninguna técnica forense.

4. CORRESPONDENCIA CON EL ESQUEMA NACIONAL DE SEGURIDAD (CCN-STIC 825 / ENS):
La guía CCN-STIC 825 del Centro Criptológico Nacional establece el puente entre ISO/IEC 27001 y las medidas de seguridad del Esquema Nacional de Seguridad (ENS, RD 311/2022):
   • Categoría Básica: Aplicación de cifrado estándar (AES-128, RSA 2048, SHA-256) en transacciones no críticas.
   • Categoría Media: Cifrado robusto obligatorio en reposo y tránsito (AES-256, RSA >= 3072 o curvas elípticas P-256/P-384, SHA-384/512) y gestión de claves con segregación de funciones.
   • Categoría Alta: Almacenamiento exclusivo en HSM certificados, autenticación mutua TLS obligatoria (mTLS), firmas digitales cualificadas y planificación de migración hacia criptografía post-cuántica (PQC).`,
  },
  {
    id: 'iofe_peru_reniec_refirma_pdf_dnie',
    title: 'Infraestructura Oficial de Firma Electrónica (IOFE), RENIEC ReFirma PDF y el Ecosistema de Firma Digital en el Perú',
    category: 'Marco Legal y Normativo Nacional',
    citation: '(RENIEC / DCSD, 2023; Presidencia del Consejo de Ministros [PCM], 2021; INDECOPI, 2021)',
    content: `1. MARCO LEGAL DE LA FIRMA DIGITAL EN EL PERÚ: LEY N° 27269 Y D.S. N° 029-2021-PCM
En el ordenamiento jurídico peruano, la firma digital goza de la misma validez y eficacia jurídica que la firma manuscrita, otorgando garantías plenas de:
   • Autenticidad: Vinculación fehaciente entre el firmante y el documento.
   • Integridad: Certeza matemática de que el documento no fue alterado tras su firma.
   • No Repudio: Imposibilidad de que el emisor niegue la autoría o suscripción del mensaje.

Marco normativo aplicable:
   • Ley N° 27269 (Ley de Firmas y Certificados Digitales): Base legal fundamental que reconoce la firma electrónica y define a la firma digital como aquella firma electrónica que utiliza una técnica de criptografía asimétrica y cuenta con un certificado digital emitido por una entidad acreditada.
   • D.S. N° 052-2008-PCM y D.S. N° 029-2021-PCM (Reglamento de la Ley de Gobierno Digital): Regulan la Infraestructura Oficial de Firma Electrónica (IOFE) y las plataformas de servicios digitales del Estado peruano.

2. ARQUITECTURA DE LA INFRAESTRUCTURA OFICIAL DE FIRMA ELECTRÓNICA (IOFE):
La IOFE es el sistema confiable, acreditado y supervisado por el Estado peruano, estructurado en roles jerárquicos:
   • Autoridad Administrativa Competente (AAC - INDECOPI):
     - Acredita, supervisa y audita a los Prestadores de Servicios de Certificación Digital (PSCD).
   • Entidad de Certificación Nacional del Estado Peruano (ECERNEP - RENIEC):
     - Administrada por la Dirección de Certificación y Servicios Digitales (DCSD) del RENIEC. Actúa como Autoridad de Certificación Raíz para el sector público peruano, emitiendo certificados para entidades de certificación subordinadas.
   • Entidades de Certificación (EC):
     - Emiten certificados digitales a personas naturales (ciudadanos con DNIe), personas jurídicas y servidores públicos.
   • Entidades de Registro o Verificación (EREP):
     - Comprueban la identidad física y los datos biométricos de los solicitantes antes de autorizar la emisión de certificados.

3. EL SOFTWARE OFICIAL "REFIRMA PDF" (DOCUMENTO TÉCNICO DT-DCSD/SDSCD-011):
El RENIEC desarrolló la plataforma ReFirma PDF como el aplicativo informático oficial para la firma y validación de documentos en formato PDF en el Estado:
   • Estándar PAdES (PDF Advanced Electronic Signatures):
     - Genera perfiles PAdES-BES (Basic Electronic Signature) y PAdES-LTV (Long Term Validation), incrustando en el contenedor PDF el certificado X.509, la firma digital y las respuestas OCSP / CRL para permitir la verificación forense incluso décadas después de la firma.
   • Sellado de Tiempo (Time Stamping Authority - TSA):
     - Integra marcas de tiempo provistas por un prestador de valor añadido acreditado (TSA), probando con certeza legal el instante cronológico exacto en que se suscribió el documento.
   • Validación en Línea:
     - ReFirma consulta automáticamente las Listas de Revocación de Certificados (CRL) y el protocolo de estado de certificados en línea (OCSP - RFC 6960) para garantizar que el certificado no esté revocado, vencido o suspendido al momento de la firma.

4. INTERACCIÓN CRIPTOGRÁFICA CON EL DNI ELECTRÓNICO (DNIe):
El proceso de firma digital mediante DNIe y ReFirma PDF demuestra la separación rigurosa de responsabilidades:
   1. Lectura de Identidad: El lector de tarjetas inteligentes establece comunicación mediante el estándar ISO/IEC 7816 y el controlador PKCS#11 / Minidriver de Microsoft CAPI.
   2. Hashing en la Estación de Trabajo: ReFirma PDF procesa el archivo PDF localmente y calcula su digest SHA-256 (32 bytes).
   3. Transmisión del Resumen: La computadora envía exclusivamente los 32 bytes del hash hacia el chip del DNIe a través de una trama APDU (Application Protocol Data Unit). El archivo PDF original de 10 MB, 50 MB o más jamás entra al chip.
   4. Firma en Coprocesador Seguro: El chip valida el PIN del usuario. Tras la autorización, el coprocesador criptográfico interno cifra el hash con la clave privada RSA de 2048 bits sellada en el chip: S = (Hash)^d mod n. La clave privada 'd' NUNCA viaja a la memoria RAM de la computadora.
   5. Incrustación en el PDF: El chip devuelve los bytes de la firma digital 'S', los cuales son ensamblados por ReFirma PDF junto con la cadena X.509 en el archivo firmado final.`,
  },
  {
    id: 'ciberdelincuencia_ley30096_salvaguardas_cripto',
    title: 'Ciberdelincuencia en el Perú (Informe Defensorial N° 001-2023), Ley N° 30096 y Salvaguardas Criptográficas Obligatorias',
    category: 'Ciberdelincuencia y Marco Penal Digital',
    citation: '(Defensoría del Pueblo del Perú, 2023; Congreso de la República del Perú, 2013; SBS, 2021)',
    content: `1. DIAGNÓSTICO DE LA CIBERDELINCUENCIA EN EL PERÚ (INFORME DEFENSORIAL N° 001-2023-DP/ADHPD):
El Informe Defensorial N° 001-2023-DP/ADHPD, elaborado por la Defensoría del Pueblo del Perú, documenta un incremento exponencial en los delitos cometidos en entornos digitales a raíz de la digitalización bancaria y el comercio electrónico post-pandemia.

La Defensoría concluye que la ciberdelincuencia no solo lesiona el patrimonio de los usuarios, sino que vulnera derechos fundamentales como la privacidad (secreto de las comunicaciones), la identidad digital y la seguridad ciudadana. La brecha principal identificada radica en la insuficiente implementación de controles técnicos de ciberseguridad y criptografía defensiva en las plataformas de intermediación financiera y servicios públicos.

2. MARCO PENAL DE DELITOS INFORMÁTICOS EN EL PERÚ: LEY N° 30096 (Y SU MODIFICATORIA LEY N° 30171):
La Ley N° 30096 tipifica las conductas delictivas que vulneran sistemas y datos informáticos en el Perú:
   • Artículo 2 (Acceso Ilícito): Penetración no autorizada a sistemas informáticos o vulneración de medidas de seguridad.
   • Artículo 3 (Atentado a la Integridad de Datos): Alteración, daño, borrado o modificación indebida de datos almacenados o en tránsito.
   • Artículo 4 (Interceptación Indebida de Datos): Escucha o captura no autorizada de transmisiones de datos no públicas (ataques Sniffing y Man-in-the-Middle).
   • Artículo 8 (Fraude Informático): El delito con mayor incidencia en el Perú (más del 70% de las denuncias según la División de Investigación de Delitos de Alta Tecnología - DIVINDAT de la Policía Nacional). Implica la manipulación indebida de transferencias, transacciones bancarias y fondos utilizando datos sustraídos.
   • Artículo 9 (Suplantación de Identidad): Creación de identidades digitales ficticias o apropiación ilegítima de la identidad de un tercero en medios digitales, redes sociales o plataformas transaccionales.

3. VECTORES DE ATAQUE FRECUENTES EN EL ENTORNO PERUANO:
   • Phishing y Smishing: Sitios web clones de entidades bancarias peruanas y mensajes SMS engañosos para cosechar credenciales.
   • SIM Swapping (Clonación de Línea Móvil): Suplantación física o digital ante operadoras telefónicas para desviar los códigos de verificación SMS (OTP) utilizados indebidamente como segundo factor.
   • Man-in-the-Middle (MITM) en Redes Públicas: Interceptación de credenciales bancarias transmitidas por canales no cifrados (HTTP puerto 80) o con validación deficiente de certificados X.509.

4. LA CRIPTOGRAFÍA COMO CONTROL MITIGANTE OBLIGATORIO:
La Defensoría del Pueblo y la Superintendencia de Banca, Seguros y AFP (SBS - Resolución SBS N° 504-2021 "Reglamento para la Gestión de la Seguridad de la Información y la Ciberseguridad") establecen salvaguardas técnicas ineludibles:
   1. Mitigación contra Interceptación (Art. 4) y MITM:
      - Uso obligatorio de TLS 1.3 con Ciphersuites AEAD (AES-256-GCM / ChaCha20-Poly1305), desactivación de puertos inseguros (80, 21, 23) y adopción forzada de HSTS (HTTP Strict Transport Security).
   2. Mitigación contra Fraude Informático (Art. 8):
      - Cifrado en reposo (TDE con AES-256) de bases de datos de clientes, tokenización de números de tarjetas de crédito (PCI-DSS) y almacenamiento de contraseñas con funciones de dispersión lentas y con sal (Argon2id, PBKDF2 o bcrypt), impidiendo el descifrado masivo en caso de filtración de bases de datos.
   3. Mitigación contra Suplantación de Identidad (Art. 9) y SIM Swapping:
      - Despliegue de Firma Digital acreditada (IOFE / DNIe) y sustitución del SMS inseguro por mecanismos de Autenticación Multifactor Robusta (MFA FIDO2 / WebAuthn basada en criptografía asimétrica de clave pública y pares de claves en hardware).
   4. Mitigación contra Atentado a la Integridad (Art. 3):
      - Códigos de Autenticación de Mensajes basados en Hash (HMAC-SHA256) y sellos digitales de integridad, evidenciando de forma matemática e inmediata cualquier alteración de montos o cuentas de destino en transferencias electrónicas.`,
  },
  {
    id: 'colapso_sha1_shattered_sac_sha256_postcuantica',
    title: 'De la Ruptura de SHA-1 (Ataque SHAttered de Google) al Criterio Estricto de Avalancha (SAC) de SHA-256 y la Criptografía Post-Cuántica',
    category: 'Criptoanálisis de Hashes y Transición Cuántica',
    citation: '(Stevens et al. / SHAttered, 2017; Vaughn & Borowczak, 2024; Sookhak et al. / Electronics, 2026)',
    content: `1. EL COLAPSO PRÁCTICO DE SHA-1: EL ATAQUE SHATTERED (CWI & GOOGLE, 2017)
Durante años, los estándares criptográficos asumieron que las debilidades teóricas de SHA-1 no amenazaban aplicaciones del mundo real. Sin embargo, en febrero de 2017, investigadores del CWI Amsterdam y Google (Marc Stevens, Elie Bursztein et al.) publicaron el ataque "SHAttered", produciendo la primera colisión completa en archivos PDF del mundo real:
   • Dos documentos PDF con contenido visual radicalmente distinto (uno con fondo azul y otro con fondo rojo, contratos contradictorios) arrojaron exactamente el mismo hash SHA-1:
     38762cf7f55934b34d179ae6a4c80cadccbb7f0a
   • Complejidad del ataque: Requirió 2^63.1 evaluaciones de la función de compresión SHA-1. Aunque enorme, fue 100,000 veces más rápido que la fuerza bruta genérica predicha por la paradoja del cumpleaños (2^80).
   • Consecuencia inmediata: Demostró que un atacante puede inducir a una víctima a firmar digitalmente un documento legítimo y luego transferir la firma válida a un documento malicioso con hash idéntico. La comunidad internacional, el CA/Browser Forum, NIST y los navegadores web revocaron SHA-1 de inmediato en certificados SSL/TLS y firmas digitales.

2. EL CRITERIO ESTRICTO DE AVALANCHA (STRICT AVALANCHE CRITERION - SAC) EN SHA-256:
Para reemplazar funciones comprometidas como MD5 y SHA-1, el estándar SHA-256 (FIPS 180-4) fue diseñado con un estricto cumplimiento del principio de difusión formulado por Claude Shannon:
   • Definición de SAC (Vaughn & Borowczak, 2024):
     Una función hash satisface el Criterio Estricto de Avalancha si, cada vez que un único bit del mensaje de entrada es invertido (de 0 a 1 o viceversa), cada bit individual del resumen de salida (digest) de 256 bits cambia con una probabilidad exacta de p = 0.5 (50%).
   • Demostración Experimental en Laboratorio:
     - Archivo base: "prueba.txt" -> Hash SHA-256 (64 caracteres hexadecimales / 256 bits).
     - Archivo modificado: "prueba.txt." (se añade un único carácter / 8 bits) -> El hash resultante difiere en aproximadamente 128 de los 256 bits (difusión ~50%).
     - Los primeros caracteres hexadecimales divergen de inmediato, demostrando que no existe correlación lineal entre entrada y salida.

3. EVOLUCIÓN DESDE TABLAS HASH CLÁSICAS HASTA FUNCIONES CRIPTOGRÁFICAS (UTP SOFTSOLUTION, 2024):
Es crucial distinguir entre las funciones de hash para estructuras de datos y las funciones hash criptográficas:
   • Hashing en Estructuras de Datos (Búsqueda en O(1)):
     - Métodos: Residuo de división h(k) = k mod m, Plegamiento (Folding) y Cuadrado Medio (Mid-Square).
     - Objetivo: Distribución uniforme de claves en cubetas (buckets) de memoria RAM para lograr búsquedas instantáneas O(1).
     - Manejo de colisiones: Direccionamiento abierto (sondeo lineal, sondeo cuadrático, doble dispersión) o encadenamiento separado (Separate Chaining). No ofrecen resistencia frente a atacantes maliciosos.
   • Funciones Hash Criptográficas (One-Way Hash Functions - OWHF):
     - Exigen tres propiedades inviolables: Resistencia a la Preimagen (unidireccionalidad), Resistencia a la Segunda Preimagen (imposible encontrar M2 tal que H(M1)=H(M2)) y Resistencia a Colisiones (imposible encontrar cualquier par M1 != M2 con H(M1)=H(M2)).

4. LA AMENAZA CUÁNTICA Y LA TRANSICIÓN A LA CRIPTOGRAFÍA POST-CUÁNTICA (PQC):
La computación cuántica introduce algoritmos que alteran la seguridad de la criptografía actual:
   • Algoritmo de Shor (1994): Resuelve el problema del logaritmo discreto y la factorización de enteros en tiempo polinómico O(log N). Rompe por completo RSA, DSA, Diffie-Hellman y Curvas Elípticas (ECDSA/ECDH).
   • Algoritmo de Grover (1996): Acelera la búsqueda en bases de datos no estructuradas de O(N) a O(sqrt(N)).
     - Para funciones hash: Reduce la resistencia a preimágenes de 2^n a 2^(n/2). Una función de 256 bits como SHA-256 o SHA3-256 conserva 128 bits de seguridad cuántica efectiva, lo cual permanece seguro contra computadoras cuánticas de gran escala.
     - Para cifrado simétrico: AES-128 se reduce a 64 bits (inseguro); por ello, los estándares exigen migrar a AES-256 (que mantiene 128 bits de seguridad cuántica).
   • Estándares Post-Cuánticos del NIST (FIPS 203, 204 y 205):
     - FIPS 203 (ML-KEM): Intercambio de claves basado en retículos modulares (Kyber).
     - FIPS 204 (ML-DSA): Firmas digitales basadas en retículos (Dilithium).
     - FIPS 205 (SLH-DSA): Firmas digitales sin estado basadas estrictamente en árboles de funciones hash (SPHINCS+), inmunes a ataques algebraicos cuánticos.`,
  },
  {
    id: 'matriz_relaciones_multidisciplinaria',
    title: 'Matriz Multidisciplinaria de Relaciones Criptográficas: Fundamento Matemático, Implementación Técnica, Normativa Internacional, Marco Legal Peruano y Amenazas Mitigadas',
    category: 'Arquitectura y Mapeo Multidisciplinario',
    citation: '(INACAL / ISO/IEC 27001, 2022; Centro Criptológico Nacional [CCN], 2026; Defensoría del Pueblo del Perú, 2023; RENIEC / DCSD, 2023)',
    content: `1. VISIÓN INTEGRAL: EL MAPA DE RELACIONES CRIPTOGRÁFICAS
La criptografía no es una colección de algoritmos aislados, sino un ecosistema interconectado donde la teoría matemática alimenta la implementación tecnológica, la cual se regula mediante estándares internacionales (ISO 27001, ENS, NIST) y marcos jurídicos nacionales (RENIEC, INDECOPI, Ley de Delitos Informáticos) para neutralizar amenazas del mundo real.

2. MAPEO MULTIDIMENSIONAL POR DOMINIO CRIPTOGRÁFICO:

DOMINIO 1: CRIPTOGRAFÍA CLÁSICA (SUSTITUCIÓN, TRANSPOSICIÓN Y CRIPTOANÁLISIS)
   • Algoritmos: Cifrado César, Afín, Disco de Alberti (polialfabético con índices móviles), Tabula Recta de Trithemius, Vigenère, Playfair (digrámico 5x5), Hill (álgebra matricial mod 26/27) y Transposiciones (Series m1/m2/m3, Filas, Columnar, Escítala).
   • Fundamento Matemático: Aritmética modular mod m, matrices invertibles (det(K) coprimo con m), permutaciones geométricas y análisis de frecuencias estadísticas (Kasiski e Índice de Friedman IC).
   • Relación con Criptografía Moderna: Constituyen la base conceptual del principio de Confusión y Difusión postulado por Claude Shannon (1949). La sustitución clásica evolucionó hacia las S-Boxes de DES/AES (confusión) y la transposición clásica evolucionó hacia ShiftRows / MixColumns / P-Boxes (difusión).
   • Vulnerabilidad Histórica Mitigada: Criptoanálisis de frecuencia sobre monoalfabetos mediante distribución uniforme y dispersión de caracteres.

DOMINIO 2: CRIPTOGRAFÍA SIMÉTRICA DE BLOQUES Y FLUJO
   • Algoritmos: DES (Red de Feistel de 16 rondas, 56 bits), Triple DES (3DES con 2 o 3 claves), AES-128 / AES-192 / AES-256 (Rijndael, estructura SPN de 10/12/14 rondas en campos finitos GF(2^8)) y Modos de Operación (ECB inseguro vs CBC con vector de inicialización IV).
   • Fundamento Matemático: Operaciones a nivel de bit (XOR, rotaciones), polinomios irreducibles m(x) = x^8 + x^4 + x^3 + x + 1 en GF(2^8), y matrices de multiplicación lineal.
   • Normativa Internacional: ISO/IEC 27001:2022 Control A.8.24 ("Uso de la criptografía"), Guía CCN-STIC 825 (categorías Media y Alta del ENS exigen AES-256), NIST FIPS 197 Update 1.
   • Marco Legal Peruano: Ley N° 29733 (Ley de Protección de Datos Personales - Directiva de Seguridad de Información), exigiendo cifrado robusto de bases de datos que albergan datos sensibles de ciudadanos.
   • Amenaza Mitigada: Acceso ilícito a medios físicos (Art. 2 Ley N° 30096), robo de laptops/discos duros y fuga de información en servidores corporativos.

DOMINIO 3: CRIPTOGRAFÍA ASIMÉTRICA, PKI Y OPENSSL CLI
   • Algoritmos: RSA (2048 y 3072 bits, factorización de enteros grandes n = p*q), Curvas Elípticas (ECDSA / Ed25519 sobre campos finitos), Diffie-Hellman Efímero (DHE / ECDHE) y suite OpenSSL CLI (openssl genrsa 2048, rsa -pubout, pkeyutl -encrypt / -decrypt).
   • Fundamento Matemático: Teorema de Euler, Pequeño Teorema de Fermat, Algoritmo Extendido de Euclides para el inverso modular d = e^-1 mod phi(n), y el Problema del Logaritmo Discreto en Curvas Elípticas (ECDLP).
   • Normativa Internacional: ISO/IEC 27001 Control A.8.24 (Gestión del ciclo de vida de claves y certificados), NIST FIPS 186-5 (Digital Signature Standard) y BSI TR-02102.
   • Marco Legal Peruano: Ley N° 27269 (Ley de Firmas y Certificados Digitales), D.S. N° 029-2021-PCM, Infraestructura Oficial de Firma Electrónica (IOFE) y acreditación de Entidades de Certificación por INDECOPI.
   • Amenaza Mitigada: Suplantación de identidad en canales digitales (Art. 9 Ley N° 30096) y repudio de firmas y transacciones contractuales.

DOMINIO 4: FUNCIONES HASH CRIPTOGRÁFICAS Y SELLADO DE INTEGRIDAD
   • Algoritmos: SHA-256, SHA-384, SHA-512 (familia SHA-2), SHA-3 (Keccak, estructura esponja de absorción y exprimido) y Códigos de Autenticación HMAC-SHA256.
   • Fundamento Matemático: Construcción Merkle-Damgard con compresión Davies-Meyer, transformaciones no lineales, y Criterio Estricto de Avalancha (SAC p = 0.5).
   • Normativa Internacional: NIST FIPS 180-4 (SHA-2), FIPS 202 (SHA-3), y deprecación global de SHA-1 tras el ataque SHAttered de Google (2017).
   • Marco Legal Peruano: Ley N° 27269 (Integridad inviolable de documentos digitales firmados), Documento Técnico DT-DCSD/SDSCD-011 de RENIEC (ReFirma PDF).
   • Amenaza Mitigada: Atentado a la integridad de datos informáticos (Art. 3 Ley N° 30096), fraude informático por alteración de montos o beneficiarios en archivos de pago (Art. 8 Ley N° 30096) y colisiones deliberadas de contratos.

DOMINIO 5: PROTOCOLOS SEGUROS DE COMUNICACIÓN (SSL/TLS Y AUDITORÍA DE RED)
   • Protocolos: SSL/TLS (Subprotocolos Handshake, Record, ChangeCipherSpec y Alert), Handshake de 8 pasos, flujo de paquetes en Wireshark sobre puerto TCP 443, y transición a TLS 1.3 con PFS (Perfect Forward Secrecy).
   • Fundamento Matemático: Criptografía híbrida: intercambio de claves asimétrico (ECDHE / RSA) para acordar el secreto maestro (Master Secret) + derivación pseudoaleatoria (PRF) + cifrado simétrico masivo autenticado (AEAD AES-256-GCM).
   • Normativa Internacional: ISO/IEC 27001 Control A.8.20 ("Seguridad en redes"), RFC 5246 (TLS 1.2), RFC 8446 (TLS 1.3), RFC 6335 (Puertos IANA) y Guía CCN-STIC 825 (prohibición de SSL 3.0, TLS 1.0 y TLS 1.1).
   • Marco Legal Peruano: Resolución SBS N° 504-2021 (Reglamento de Ciberseguridad de la SBS para banca, seguros y AFPs), exigiendo conexiones encriptadas de extremo a extremo en banca por internet y aplicaciones móviles.
   • Amenaza Mitigada: Interceptación no autorizada de datos (Art. 4 Ley N° 30096), ataques Man-in-the-Middle (MITM), Sniffing en redes Wi-Fi públicas, downgrade de cifrado (FREAK / POODLE) y recolección de credenciales por Phishing.

DOMINIO 6: ESTRUCTURAS DE DATOS, TABLAS HASH Y PERSISTENCIA POLÍGLOTA NoSQL
   • Tecnologías: Tablas hash con acceso O(1), técnicas de dispersión (Residuo, Cuadrado Medio, Plegamiento), resolución de colisiones (Linear Probing, Double Hashing, Chaining), bases de datos NoSQL clave-valor (Apache Cassandra con Consistent Hashing Murmur3, EVCache en memoria RAM) y bases SQL transaccionales (Amazon Aurora).
   • Caso de Estudio: Arquitectura de streaming de Netflix (KV DAL de dos niveles para servir recomendaciones e historial personalizado a 260+ millones de usuarios con latencia inferior a 5 milisegundos).
   • Fundamento Matemático: Mapeo de espacio de claves infinito a espacio de direcciones finito h: K -> {0, 1, ..., m-1}, minimización de agrupamiento primario y secundario, y balanceo de carga en topologías de anillo distribuido.
   • Relación con la Seguridad: Las tablas hash proveen indexación en tiempo constante O(1) pero requieren funciones de dispersión criptográficamente robustas cuando se exponen a entradas externas, previniendo ataques de Denegación de Servicio por Inundación de Colisiones (HashDoS).`,
  },
  {
    id: 'cifrado_datos_bancarios_defensa_profundidad',
    title: 'Cifrado de Datos Bancarios, Tokenización y Defensa en Profundidad',
    category: 'Banca Digital y Seguridad Financiera',
    citation: 'PCI SSC (2022); SBS Res. N° 504-2021 (2021); Polanía Tovar (2024); Rescorla / RFC 8446 (2018)',
    content: `1. DEFINICIÓN Y PRINCIPIO DE INUTILIDAD DEL DATO ROBADO
El cifrado de datos bancarios protege pagos, transferencias y accesos a la banca digital mediante algoritmos matemáticos que convierten información legible (texto plano) en un criptograma ilegible (texto cifrado). Su objetivo operativo central es garantizar la "inutilidad del dato robado": incluso si un atacante logra interceptar el tráfico de red mediante un ataque de hombre en el medio (MITM), la información capturada carece de valor práctico sin la clave de descifrado correspondiente.

2. TIPOS DE CIFRADO EN BANCA DIGITAL (SIMÉTRICO, ASIMÉTRICO E HÍBRIDO)
Las entidades financieras combinan dos familias complementarias:
- Cifrado simétrico (ej. AES-256): emplea una única clave compartida para cifrar y descifrar. Destaca por su alta velocidad y eficiencia computacional, por lo que se utiliza para proteger la transferencia masiva de datos y el almacenamiento en bases de datos.
- Cifrado asimétrico (ej. RSA 2048/3072 o ECC): emplea un par de claves vinculadas matemáticamente (clave pública para cifrar o verificar, y clave privada para descifrar o firmar). Se utiliza en la conexión inicial, autenticación de servidores y validación de identidad.
- Criterio práctico para comunicaciones bancarias: para establecer comunicaciones bancarias seguras sobre redes abiertas se recomienda priorizar la criptografía asimétrica en la autenticación y negociación inicial (evitando compartir claves secretas por canales inseguros), combinada con AES-256 para el tráfico continuo.

3. FLUJO PASO A PASO DE UNA TRANSACCIÓN BANCARIA SEGURA
1) Captura y cifrado en origen: el usuario ingresa los datos de su tarjeta (número PAN, fecha y código CVV) en el navegador o aplicación móvil. Los datos se cifran antes de salir del dispositivo.
2) Transporte por túnel seguro: el criptograma viaja protegido a través de un canal cifrado (HTTPS sobre TLS 1.2/1.3 o túnel VPN) que impide la lectura y manipulación en tránsito.
3) Recepción y descifrado en el servidor bancario: el servidor utiliza exclusivamente su clave privada para descifrar el intercambio inicial y recuperar los parámetros de sesión.
4) Validación y autorización: el sistema verifica usuario, contraseña, segundo factor (2FA/MFA) y fondos disponibles antes de autorizar y registrar la operación.

4. TECNOLOGÍAS BANCARIAS CLAVE
- SSL/TLS y HTTPS con certificados digitales X.509: autentican la identidad legítima del banco y mitigan ataques MITM y sitios fraudulentos de phishing.
- Cifrado de extremo a extremo (E2EE): garantiza que solo el emisor y el receptor puedan leer el contenido (modelo popularizado en mensajería como WhatsApp y aplicado a canales sensibles de banca móvil).
- Tokenización de tarjetas (PCI DSS): sustituye los datos sensibles reales de la tarjeta (PAN y CVV) por un identificador único aleatorio (token) que carece de valor fuera de esa transacción o comercio específico.
- Estándares modernos: combinación de AES-256 (simétrico) con RSA o curvas elípticas (asimétrico).

5. ARQUITECTURA DE DEFENSA EN PROFUNDIDAD (5 CAPAS SUCESIVAS)
La encriptación no opera aislada, sino como la última línea crítica dentro de una estrategia escalonada:
- Capa 1 (Seguridad perimetral): firewalls, sistemas de detección y prevención de intrusiones (IDS/IPS), antivirus corporativo y herramientas de prevención de pérdida de datos (DLP).
- Capa 2 (Seguridad de red): segmentación VLAN, túneles VPN cifrados y monitoreo de tráfico.
- Capa 3 (Seguridad en equipos finales / Endpoints): endurecimiento de dispositivos, parches y control de accesos locales.
- Capa 4 (Seguridad en aplicaciones): validación de entradas, autenticación multifactor (MFA) y auditoría de código.
- Capa 5 (Seguridad de la data): capa nuclear donde reside el cifrado en reposo y la tokenización. El atacante tendría que vulnerar las cuatro capas previas y aun así enfrentaría datos cifrados inútiles sin las claves.

6. PREVENCIÓN DE FRAUDES, ROBO DE IDENTIDAD Y BILLETERAS DIGITALES
El cifrado sustenta los pilares de confidencialidad, integridad, disponibilidad y no repudio. Como medidas preventivas para el usuario se recomienda:
- Verificar siempre la dirección URL exacta (https://) y la validez del certificado digital del banco.
- Evitar realizar operaciones financieras conectado a redes Wi-Fi públicas o no confiables.
- Activar la autenticación de dos factores (2FA/MFA) en todas las cuentas.
- Mantener precaución ante ingeniería social y suplantación de identidad en billeteras digitales de uso masivo (como Yape), verificando destinatarios, comprobantes reales dentro de la app y nunca compartiendo códigos OTP.`,
  },
  {
    id: 'proteccion_datos_peru_ds016_envelope_fortinet',
    title: 'Protección de Datos en el Perú (D.S. 016-2024-JUS), Envelope Encryption y Fortinet',
    category: 'Normativa Peruana e Ingeniería Criptográfica',
    citation: 'MINJUSDH (2024); PCM - SGTD (2023); MINSA (2025); NIST SP 800-38D (2007); INACAL (2022)',
    content: `1. MARCO LEGAL PERUANO ACTUALIZADO (LEY N° 29733 Y D.S. N° 016-2024-JUS)
El Reglamento de la Ley de Protección de Datos Personales aprobado por D.S. N° 016-2024-JUS (vigente desde el 31 de marzo de 2025) fija exigencias concretas y auditables para almacenar y transferir datos personales:
- Art. 46 (Accesos y trazabilidad): control de privilegios mínimos, autenticación verificable y conservación de registros (logs) de actividad.
- Art. 47 (Documento de seguridad): documento aprobado y actualizado con inventario de bancos de datos y ciclo de vida de la información.
- Arts. 48 y 51 (Almacenamiento y respaldo): controles físicos y lógicos, copias de seguridad seguras, pruebas de restauración y verificación de integridad.
- Art. 52 (Transferencia electrónica): uso de medios autorizados y salvaguardas como cifrado en tránsito y certificados digitales.
- Principio de neutralidad tecnológica: la legislación exige seguridad demostrable y evidencia acorde al riesgo; no impone un algoritmo único universal, pero requiere estándares vigentes sin vulnerabilidades conocidas.
- R.S.G.T.D. N° 003-2023-PCM/SGTD: establece la obligatoriedad de implementar un SGSI basado en NTP-ISO/IEC 27001 para las entidades de la Administración Pública del Sistema Nacional de Transformación Digital.

2. APLICACIONES REALES EN ENTIDADES PÚBLICAS DEL PERÚ
- Banco de la Nación: uso de certificados digitales X.509 (TLS/SSL, operando sobre TLS 1.2/1.3 dado que SSL v2/v3 está deprecado por RFC 7568) para banca web, intranet y VPN, junto con políticas de cifrado de datos sensibles y respaldos.
- Petroperú: su Mesa de Partes Virtual exige certificados digitales acreditados dentro de la IOFE (INDECOPI) para contratos y órdenes de servicio bajo la Ley N° 27269.
- OSIPTEL: exige HTTPS (web), SFTP (archivos), IPsec (túneles VPN) y SSH (administración remota), junto con controles formales de generación, custodia y acceso a claves.
- MINSA (R.M. N° 673-2025/MINSA): aprueba el documento de seguridad para el Sistema de Información de Historias Clínicas Electrónicas (SIHCE), resguardando datos sensibles de salud.

3. PROCEDIMIENTO TÉCNICO EN REPOSO: ENVELOPE ENCRYPTION CON AES-256-GCM
Conforme a NIST FIPS 197 (Upd. 1) y NIST SP 800-38D, la arquitectura recomendada para datos sensibles separa los datos de las llaves maestras:
- Parámetros de AES-256-GCM: bloques de 128 bits (Nb=4), clave DEK de 256 bits (Nk=8) y 14 rondas sobre GF(2^8). Utiliza un Nonce único de 96 bits (jamás reutilizable bajo la misma DEK), autentica datos asociados (AAD) y produce una etiqueta GHASH de 128 bits.
- Flujo de envoltura (Envelope Encryption): el KMS/HSM (validado FIPS 140-3) genera una clave de datos (DEK) de 256 bits mediante CSPRNG y la envuelve con la clave maestra (KEK, no exportable) usando AES-KW (RFC 3394).
- Persistencia y descifrado seguro: tras cifrar, la aplicación borra la DEK de la memoria RAM (zeroization, NIST SP 800-88) y guarda en base de datos la tupla {Criptograma, Nonce_96b, Tag_128b, DEK_cifrada, KeyVersion}. Al descifrar, GCM verifica el Tag de 128 bits antes de liberar el texto plano.
- Algoritmos descartados: se deben evitar DES, 3DES y Blowfish en diseños nuevos por usar bloques de 64 bits vulnerables a colisiones (Sweet32).

4. DE LA POLÍTICA ISO/IEC 27001 (A.8.24 Y A.8.20) A FORTINET
En infraestructura de red corporativa (ej. túneles sitio a sitio entre gateways FortiGate):
- Protocolos de túnel VPN: IKEv2 realiza la autenticación mutua mediante certificados X.509 y la negociación Diffie-Hellman de claves de sesión; ESP encapsula, cifra y autentica cada paquete IP con AES-256-GCM.
- Validación FIPS 140-3 (sucesor de FIPS 140-2): exige activar el modo FIPS en FortiOS y conservar el certificado NIST CMVP del módulo, la versión de firmware y logs de VPN como evidencia auditable.
- Aclaración crítica de arquitectura: una VPN IPsec protege exclusivamente el tráfico en tránsito entre sedes, pero no cifra la base de datos en reposo.`,
  },
  {
    id: 'iso27001_ccn807_soportes_disco_berkeley',
    title: 'ISO 27001 (A.8.24), Guía CCN-STIC 807, Soportes, Cifrado de Disco (R1) y Algoritmo de Berkeley',
    category: 'Gobernanza ISO 27001, CCN-STIC y Sincronización',
    citation: 'INACAL (2022); CCN (2022, 2023); Gusella & Zatti (1989)',
    content: `1. CLASIFICACIÓN DE LA INFORMACIÓN Y CONTROL A.8.24 (ISO/IEC 27001)
Antes de encriptar cualquier base de datos local o en la nube, la organización debe clasificar su información para decidir qué datos se cifran, en qué estado (en tránsito o en reposo) y con qué nivel de protección.
- Control 8.24 (Uso de la criptografía): exige definir e implementar reglas claras para el uso eficaz de la criptografía, incluyendo la gestión integral de claves criptográficas.
- Pilares que protege: garantiza principalmente la confidencialidad, además de la integridad y la autenticación.
- Control complementario de información de autenticación (categoría media): protege credenciales y datos de acceso (como los datos de tarjeta cifrados asimétricamente y descifrados con la clave privada en el servidor bancario).
- Guía CCN-STIC 807 y requisitos legales: a partir de la clasificación, la entidad define estándares, algoritmos autorizados, fuerza de cifrado y prácticas de implementación conforme a la guía CCN-STIC 807 y respetando las leyes y restricciones del país.

2. GESTIÓN Y PROTECCIÓN DE CLAVES CRIPTOGRÁFICAS (CICLO DE VIDA COMPLETO)
Las claves deben protegerse de extremo a extremo durante siete etapas: generación, uso, transporte, almacenamiento, retención, archivo y eliminación.
- Procesos y herramientas: la entidad debe mantener un repositorio o almacén seguro, un inventario actualizado y un análisis periódico de la vigencia de algoritmos.
- Aislamiento crítico: los medios de generación de claves y los entornos de explotación (producción) deben mantenerse estrictamente aislados para reducir la superficie de compromiso.
- Retención, archivo y nube: se debe contemplar el archivo seguro de claves históricas (necesarias para verificar firmas o descifrar respaldos antiguos), el manejo de certificados y firmas cualificadas, y la verificación contractual y técnica del control 8.24 cuando se utilizan servicios gestionados por terceros en la nube.

3. APLICACIÓN DE LA CRIPTOGRAFÍA EN OTROS ÁMBITOS (ISO 27001 Y CCN)
- Copias de seguridad y medios extraíbles: todo soporte (cintas, memorias USB, discos SSD externos) se gestiona durante todo su ciclo de vida (adquisición, uso, transporte y eliminación) según la clasificación de los datos. Las copias deben cifrarse con algoritmos y parámetros autorizados por el CCN, en especial cuando salen de las instalaciones. Se exige una política formal de medios extraíbles con autorización previa, supervisión y registro de entrada y salida.
- Transporte físico de soportes: la información confidencial trasladada entre centros debe viajar cifrada, empleando transporte y mensajeros de confianza junto con procedimientos de verificación de entrega e integridad.
- Confidencialidad en red y virtualización: uso de VPN con algoritmos aprobados, segmentación de redes, protección de entornos virtualizados y seguridad en aplicaciones (tráfico cifrado, autenticación e integridad).
- Cifrado de disco (Refuerzo R1 del ENS): aplica a equipos portátiles y dispositivos finales de usuario. Regla operativa: todo disco o equipo que se moviliza fuera del perímetro seguro debe estar cifrado por completo (ej. BitLocker o LUKS respaldado por TPM) para impedir el acceso a datos en caso de robo o extravío.
- Firma electrónica y certificados de sitio web: exige certificados digitales válidos, algoritmos y parámetros autorizados y verificación sistemática de firmas.

4. SELLOS DE TIEMPO, SINCRONIZACIÓN DE RELOJES Y ALGORITMO DE BERKELEY
La exactitud temporal es indispensable para la criptografía y la auditoría: valida vigencias de certificados X.509, respalda sellos de tiempo (TSA, categoría alta en sistemas críticos con renovación regular de sellos) y asegura la trazabilidad forense de registros (logs).

¿Cómo funciona el Algoritmo de Berkeley (Gusella & Zatti, 1989)?
Es un algoritmo clásico de sincronización interna de relojes en sistemas distribuidos que no depende de un reloj atómico UTC externo y ofrece tolerancia a fallos mediante umbrales:
1) Consulta periódica: un nodo coordinador (maestro) solicita la hora local a todos los nodos participantes y compensa el retardo de red estimado (RTT / 2).
2) Filtrado por umbral (tolerancia a fallos): el maestro calcula las diferencias respecto a su propia hora y descarta cualquier reloj cuya desviación supere un umbral máximo permitido (evitando que un nodo averiado o manipulado contamine el promedio).
3) Cálculo de hora de consenso: el maestro promedia únicamente las horas válidas (incluyendo la suya) para determinar el tiempo de referencia del grupo.
4) Envío de ajustes relativos: en lugar de imponer una hora absoluta brusca, el maestro envía a cada nodo el desplazamiento exacto (+Δt o -Δt) que debe aplicar gradualmente (clock slewing). Así se evitan saltos hacia atrás que romperían la trazabilidad de logs o sellos de tiempo.

Ejemplo práctico paso a paso (Umbral tolerado: ±30 minutos):
- Relojes reportados: Maestro = 10:00 (0 min), Nodo A = 09:50 (-10 min), Nodo B = 10:15 (+15 min), Nodo C = 13:00 (+180 min).
- Paso 1 (Filtro de umbral): Nodo C tiene +180 min (> 30 min), por lo que se descarta del cálculo del promedio por tolerancia a fallos.
- Paso 2 (Promedio de nodos válidos): (0 - 10 + 15) / 3 = +5 / 3 = +1 min 40 s. La hora de consenso es 10:01:40.
- Paso 3 (Ajustes enviados a cada nodo): Maestro (+1 min 40 s), Nodo A (+11 min 40 s), Nodo B (-13 min 20 s) y Nodo C (-178 min 20 s para corregirlo hacia la hora consensuada).`,
  },
  {
    id: 'cripto_peru_contrasenas_tres_estados_datos',
    title: 'Criptografía en el Perú (Firma Digital vs Simple), Gestión de Contraseñas y los 3 Estados de los Datos',
    category: 'Fundamentos Aplicados, Sistemas Operativos y Marco Legal Peruano',
    citation: 'Congreso de la República del Perú (2000); PCM (2008); RENIEC (2023); NIST SP 800-63B (2017); Microsoft (2024); Apple (2024)',
    content: `1. CRIPTOGRAFÍA EN EL PERÚ: FIRMA DIGITAL (IOFE) VS FIRMA ELECTRÓNICA SIMPLE
En el ordenamiento jurídico peruano, la aplicación criptográfica más regulada es la firma digital bajo la Ley N° 27269 (Ley de Firmas y Certificados Digitales) y su Reglamento (D.S. N° 052-2008-PCM):
- Firma digital (criptografía asimétrica): se define como aquella firma electrónica que utiliza técnicas de criptografía asimétrica basadas en un par de claves (clave privada y clave pública) relacionadas matemáticamente, permitiendo verificar la identidad del firmante y detectar cualquier alteración posterior del documento.
- Infraestructura Oficial de Firma Electrónica (IOFE): para que una firma digital tenga la misma validez y eficacia jurídica que una firma manuscrita (con presunción legal de autoría, integridad y no repudio), debe generarse dentro de la IOFE utilizando un certificado emitido por una Entidad de Certificación acreditada por INDECOPI.
- Certificado digital del DNI electrónico (DNIe de RENIEC): se gestiona ante RENIEC, cuenta con una vigencia estándar de 4 años para sus certificados digitales y se activa o utiliza mediante una contraseña personal (PIN) de 6 dígitos, manteniendo la clave privada protegida dentro del microchip de la tarjeta.
- Diferencia clave frente a la firma electrónica simple: pegar una imagen escaneada de tu firma manuscrita en un documento Word o PDF NO constituye firma digital. Técnicamente es solo una "firma electrónica simple": no aplica criptografía asimétrica, no está respaldada por un certificado acreditado por INDECOPI, no detecta modificaciones del archivo y no otorga la misma presunción probatoria ni validez jurídica.

2. PROCEDIMIENTOS CRIPTOGRÁFICOS EN GESTIÓN DE CONTRASEÑAS
¿Dónde se encuentran las contraseñas cifradas o protegidas con hash en los sistemas informáticos?
- Sistemas operativos (hashes, nunca texto plano): los sistemas operativos modernos no guardan contraseñas legibles. Windows almacena hashes de contraseñas locales en la base de datos SAM (Security Account Manager, ubicada en %SystemRoot%\System32\config\SAM y cifrada con la clave del sistema), mientras que Linux guarda hashes con sal (como SHA-512 o yescrypt) en el archivo /etc/shadow, legible únicamente por root. Conforme a NIST SP 800-63B, la verificación compara el hash recalculado sin necesidad de recuperar la contraseña original.
- Aplicaciones y gestores de contraseñas: cuando una aplicación o gestor de contraseñas necesita recuperar una credencial para autollenado o conexión, cifra la bóveda con cifrado simétrico robusto (como AES-256) y resguarda las claves de cifrado en los almacenes criptográficos nativos del sistema operativo: DPAPI (Data Protection API) en Windows y Keychain (respaldado por hardware Secure Enclave) en macOS e iOS.
- Directivas institucionales en el Perú: las políticas internas de seguridad de la información exigen el uso de gestores de contraseñas autorizados, contraseñas robustas de al menos 8 a 12 caracteres combinando mayúsculas, minúsculas, números y símbolos, prohibición de reutilización y cambios periódicos o inmediatos ante sospecha de compromiso.

3. LOS 3 ESTADOS DE LA INFORMACIÓN CIFRADA EN SISTEMAS DE COMUNICACIÓN Y SEGURIDAD
Para auditar dónde existe información encriptada dentro de una arquitectura tecnológica, la seguridad de la información clasifica los datos en tres estados fundamentales:
1) Datos en tránsito (Data in Transit): información que viaja a través de redes locales o Internet. Se protege con protocolos de canal cifrado como HTTPS/TLS 1.2 y 1.3 sobre el puerto TCP 443, túneles VPN IPsec o WireGuard, SSH y SFTP.
2) Datos en reposo (Data at Rest): información almacenada de forma persistente en discos duros, unidades SSD, bases de datos y copias de seguridad (backups). Se protege mediante cifrado de volumen completo (BitLocker en Windows, FileVault en macOS, LUKS en Linux) y cifrado en bases de datos como TDE (Transparent Data Encryption) o AES-256-GCM con KMS/HSM.
3) Datos en proceso o en uso (Data in Use): información cargada en la memoria RAM o registros del procesador mientras una aplicación ejecuta cálculos sobre ella. En sistemas convencionales, los datos se descifran temporalmente en memoria para poder procesarse (exigiendo aislamiento de procesos, permisos mínimos y borrado seguro de memoria o zeroization al finalizar); en arquitecturas avanzadas se protege también mediante Confidential Computing (enclaves cifrados en hardware como Intel SGX/TDX o AMD SEV).`,
  },
  {
    id: 'autenticacion_mpv_reniec_cinco_pilares_criptoanalisis',
    title: 'Los 5 Pilares de Seguridad (incluyendo Validación), Autenticación en Mesa de Partes Virtual de RENIEC (ID Perú) y Criptoanálisis',
    category: 'Identidad Digital Estatal, Pilares Criptográficos y Criptoanálisis',
    citation: 'PCM (2018, 2021); RENIEC (2023, 2024); INACAL (2022); Stallings (2017); Ramió Aguirre (2020)',
    content: `1. LOS 5 PILARES DE LA SEGURIDAD DE LA INFORMACIÓN EN CRIPTOGRAFÍA
Además de la tríada clásica CIA, la criptografía moderna incorpora el no repudio y la validación (autenticación) como pilares operativos inseparables:
1) Confidencialidad: asegura que la información sea legible únicamente por entidades autorizadas. Mecanismos: cifrado simétrico (AES-256-GCM en reposo) y cifrado en tránsito (TLS 1.3 / IPsec). Mitiga espionaje y fuga de datos.
2) Integridad: garantiza que los datos no hayan sido alterados ni manipulados de forma no autorizada en tránsito o almacenamiento. Mecanismos: funciones hash criptográficas (SHA-256 con efecto avalancha SAC), códigos HMAC y modos autenticados AEAD (Tag de 128 bits).
3) Disponibilidad: asegura que los sistemas, claves y datos cifrados estén accesibles y recuperables para usuarios legítimos cuando se requieran. Mecanismos: respaldos cifrados con pruebas de restauración (Arts. 48 y 51 D.S. 016-2024-JUS), alta disponibilidad, KMS redundante y protección anti-DoS.
4) No repudio: impide que el autor de un mensaje o documento firmado niegue posteriormente haberlo emitido o aprobado. Mecanismos: firma digital con criptografía asimétrica (clave privada exclusiva del titular), certificados X.509 acreditados en la IOFE y Sellado de Tiempo (TSA RFC 3161).
5) Validación (Autenticación): verifica de manera fehaciente la identidad de usuarios, servidores, certificados y firmas antes de conceder acceso o aceptar una transacción. Mecanismos: certificados digitales X.509 (DV, OV, EV), validación de cadena CA y estado en tiempo real (CRL/OCSP), autenticación multifactor (MFA), DNIe (chip + PIN) y biometría con prueba de vida.

2. AUTENTICACIÓN EN LA MESA DE PARTES VIRTUAL (MPV) DE RENIEC A DETALLE
Respaldada por el Decreto Legislativo N° 1412 (Ley de Gobierno Digital) y su Reglamento (D.S. N° 029-2021-PCM), la plataforma ID GOB.PE designa a RENIEC como gestor de la identidad digital de los ciudadanos peruanos mediante la plataforma ID Perú (idperu.reniec.gob.pe). El flujo completo de autenticación y trámite en la Mesa de Partes Virtual de RENIEC sigue cinco etapas técnicas:
- Etapa 1 (Canal cifrado y validación del sitio): el ciudadano accede al portal oficial en dominio .gob.pe sobre HTTPS/TLS (puerto TCP 443). El navegador valida el certificado X.509 institucional emitido por una CA confiable, previniendo ataques de phishing y hombre en el medio (MITM).
- Etapa 2 (Identificación inicial y derivación a ID Perú): se selecciona el tipo de administrado (persona natural o jurídica), se registra el número de DNI y se activa la verificación de identidad en línea mediante ID Perú según el nivel de criticidad del trámite.
- Etapa 3 (Autenticación fuerte en dos modalidades):
  a) Modalidad DNI electrónico (DNIe + lector smart card): el ciudadano inserta el DNIe; el componente criptográfico local (interfaz PKCS#11 / ISO 7816) invoca el certificado digital de autenticación del chip y solicita el PIN personal de 6 dígitos. El microchip firma internamente un desafío criptográfico (challenge-response) sin que la clave privada salga jamás del silicio. El servidor de ID Perú verifica la firma con la clave pública X.509, valida la cadena de confianza ECEP/INDECOPI y comprueba que el certificado no esté revocado (CRL/OCSP).
  b) Modalidad App móvil ID Perú + biometría facial con prueba de vida: para usuarios sin lector físico, el portal web muestra un código QR de sesión única. Al escanearlo desde la app móvil oficial ID Perú, el sistema solicita una captura facial con prueba de vida (liveness detection, que bloquea fotografías o videos suplantados) y contrasta los rasgos en tiempo real contra la base biométrica oficial de RENIEC. Al aprobarse, ID Perú emite un token de sesión firmado (arquitectura OIDC/JWT) hacia la Mesa de Partes Virtual.
- Etapa 4 (Presentación de documentos y firma digital PAdES): el administrado carga su solicitud en formato PDF. Cuando el trámite requiere eficacia jurídica plena, el documento se firma digitalmente mediante RENIEC ReFirma PDF (hash SHA-256 + firma RSA-2048 dentro del chip del DNIe + sello de tiempo TSA RFC 3161 en formato PAdES).
- Etapa 5 (Validación criptográfica y cargo electrónico): la Mesa de Partes Virtual valida la integridad del PDF (recalculando SHA-256 y comparándolo con la firma descifrada mediante la clave pública), verifica la cadena IOFE y vigencia CRL/OCSP, registra la hora oficial sincronizada y genera un número de expediente con cargo electrónico verificable (garantizando trazabilidad y no repudio).

3. SUSTITUCIÓN, CIFRADORES POR SUSTITUCIÓN Y CRIPTOANÁLISIS CLÁSICO
- Cifrado por sustitución: transforma cada carácter o bloque del texto plano reemplazándolo por otro símbolo según una regla o clave, manteniendo sus posiciones originales (propiedad de confusión de Shannon):
  a) Sustitución monoalfabética (1 a 1 fija): Cifrado César (desplazamiento modular C = (P + k) mod m), Cifrado Afín (C = (a*P + b) mod m con mcd(a, m) = 1) y Cuadrado de Polibio (coordenadas 5x5). Son vulnerables al análisis de frecuencias porque conservan la distribución estadística del idioma.
  b) Sustitución polialfabética (múltiples alfabetos según clave): Disco de Alberti, Cifrado de Vigenère (tabula recta), Beaufort y Autokey. Ocultan las frecuencias simples, pero introducen periodicidad si la clave se repite.
  c) Sustitución poligrámica (bloques de caracteres): Playfair (digramas en matriz 5x5) y Cifrado de Hill (multiplicación matricial modular C = K * P mod m con matriz invertible mcd(det(K), m) = 1).
- Técnicas fundamentales de criptoanálisis:
  a) Análisis de frecuencias: compara la aparición porcentual de letras del criptograma con el idioma natural (en español E, A, O, S lideran la distribución) para romper cifrados monoalfabéticos.
  b) Test de Kasiski: localiza secuencias repetidas en un criptograma polialfabético (Vigenère), mide las distancias entre apariciones y calcula el máximo común divisor (MCD) para estimar la longitud de la clave.
  c) Índice de Coincidencia (IC) de Friedman: mide la probabilidad de que dos letras tomadas al azar sean iguales (cercano a 0.074 en español/inglés frente a ~0.037 en texto aleatorio uniforme) para distinguir monoalfabéticos de polialfabéticos y estimar el periodo de clave.
  d) Crib dragging y fuerza bruta: el crib dragging desliza palabras probables conocidas (cribs) sobre textos cifrados para deducir fragmentos de clave; la fuerza bruta recorre exhaustivamente el espacio de claves de tamaño 2^k.`,
  },
  {
    id: 'kleopatra_openpgp_y_handshake_tls12_vs_tls13',
    title: 'Guía Profunda de Kleopatra (Gpg4win / OpenPGP) y Protocolo Handshake (TLS 1.2 vs TLS 1.3)',
    category: 'Herramientas Criptográficas (OpenPGP) y Protocolos de Transporte Seguro',
    citation: 'Callas et al. / RFC 4880 (2007); Gpg4win Initiative (2024); Dierks & Rescorla / RFC 5246 (2008); Rescorla / RFC 8446 (2018); Polanía Tovar (2024)',
    content: `1. KLEOPATRA (GPG4WIN / GNUPG): ARQUITECTURA Y GESTIÓN DE CLAVES OPENPGP
Kleopatra es la interfaz gráfica oficial de Gpg4win y del proyecto KDE para administrar certificados OpenPGP (RFC 4880) y X.509 (S/MIME). Internamente opera sobre el motor criptográfico GnuPG y el servicio gpg-agent, que gestiona la caché temporal de la frase de paso en memoria segura y permite integración con tarjetas inteligentes (smart cards como OpenPGP Card o YubiKey).

1.1 Anatomía interna de un certificado OpenPGP en Kleopatra:
- Clave primaria (Sign & Certify, SC): identifica al titular, sirve para firmar documentos y certificar otras claves.
- Subclave de cifrado (Encrypt, E): dedicada exclusivamente a cifrar y descifrar datos; si se compromete puede revocarse sin destruir la identidad principal.
- Huella digital (Fingerprint): resumen hexadecimal de 40 caracteres (SHA-1/SHA-256) que identifica de forma única la clave pública y previene suplantaciones.
- Protección S2K (String-to-Key): cifra la clave privada en disco aplicando miles de iteraciones de hash con sal sobre la frase de paso (passphrase).
- Certificado de revocación: archivo de emergencia generado para invalidar públicamente la clave si se pierde el acceso o se sospecha compromiso.

1.2 Flujo operativo completo paso a paso en Kleopatra:
1) Generación: Archivo -> Nuevo par de claves OpenPGP -> Nombre y correo -> Configuración avanzada (RSA 3072/4096 bits o Ed25519/cv25519, vigencia recomendada de 2 años) -> Definir frase de paso robusta.
2) Exportación e intercambio: "Exportar" guarda la clave pública en formato ASCII Armor (.asc, encabezado -----BEGIN PGP PUBLIC KEY BLOCK-----) para compartir libremente o subir a servidores de claves (keys.openpgp.org). "Exportar claves secretas" respalda la clave privada solo en almacenamiento cifrado offline y nunca se comparte.
3) Verificación y confianza (Web of Trust): tras importar la clave pública de un contacto (.asc), se verifica su Fingerprint por un canal alterno (llamada o presencial) y se usa "Certificar" para marcarla como confiable.
4) Firmar y Cifrar (Sign/Encrypt, criptografía híbrida automática): al cifrar un archivo para un destinatario, Kleopatra genera una clave de sesión simétrica aleatoria (AES-256) para cifrar el archivo con alta velocidad, cifra esa clave de sesión con la clave pública del destinatario y, si se marca "Firmar", calcula el hash SHA-256 del archivo y lo firma con la clave privada del emisor (generando un archivo .gpg o .asc).
5) Descifrar y Verificar (Decrypt/Verify): el destinatario abre el archivo .gpg en Kleopatra, introduce su passphrase para desbloquear su clave privada, recupera la clave de sesión AES-256, descifra el contenido y valida automáticamente la firma del emisor (verde si es íntegra y auténtica; rojo si fue alterada).
6) Equivalencia por consola (GnuPG CLI):
   - gpg --full-generate-key
   - gpg --armor --export usuario@correo.com > publica.asc
   - gpg --import publica.asc
   - gpg --encrypt --sign -r destinatario@correo.com documento.pdf
   - gpg --decrypt documento.pdf.gpg > documento_recuperado.pdf

2. PROTOCOLO HANDSHAKE EN PROFUNDIDAD: TLS 1.2 (RFC 5246) VS TLS 1.3 (RFC 8446)
El Protocolo Handshake es la negociación criptográfica inicial que precede al intercambio de datos en HTTPS (puerto TCP 443). Su finalidad doble es autenticar la identidad del servidor (y del cliente en mTLS) mediante certificados X.509 y acordar claves simétricas efímeras de sesión sobre una red pública hostil.

2.1 Los 4 subprotocolos de la arquitectura SSL/TLS (Polanía Tovar, 2024):
- Handshake Protocol: negocia versión, suites criptográficas, certificados e intercambio de claves.
- Change Cipher Spec (CCS): señal de cambio de estado que marca la transición de la fase asimétrica a la fase simétrica cifrada (en TLS 1.3 se conserva solo como mensaje de compatibilidad para equipos intermedios).
- Record Protocol: fragmenta el flujo de datos, aplica cifrado simétrico autenticado (AEAD) y transporta los paquetes Application Data.
- Alert Protocol: envía avisos de cierre controlado (close_notify) o errores fatales que abortan la conexión (certificado revocado, bad_record_mac, fallo de handshake).

2.2 Comparativa paso a paso: TLS 1.2 (2-RTT, 8 pasos) vs TLS 1.3 (1-RTT, 5 pasos):
- En TLS 1.2 (RFC 5246, requiere 2 viajes de ida y vuelta):
  1) ClientHello: versión TLS 1.2, Random del cliente y lista de cipher suites.
  2) ServerHello + Certificate (viaja en claro) + ServerKeyExchange (parámetros ECDHE) + ServerHelloDone.
  3) ClientKeyExchange: el cliente envía el Pre-Master Secret cifrado con la clave pública del servidor o su clave pública efímera ECDHE; ambos derivan el Master Secret mediante PRF.
  4) ChangeCipherSpec + Finished (cliente) y ChangeCipherSpec + Finished (servidor).
  5) Application Data cifrado simétricamente.
- En TLS 1.3 (RFC 8446, reducido a 1 viaje de ida y vuelta):
  1) ClientHello: versión 0x0304, Random (32B), suites AEAD (ej. TLS_AES_256_GCM_SHA384) y key_share con clave pública efímera Q_C = d_C * G (curva X25519).
  2) ServerHello: suite elegida, Random (32B) y key_share Q_S = d_S * G. Ambos calculan el secreto compartido S = d_C * Q_S y derivan handshake_traffic_keys mediante HKDF (RFC 5869).
  3) Mensajes del servidor YA CIFRADOS: EncryptedExtensions + Certificate (X.509 oculto a espías pasivos) + CertificateVerify (firma del Transcript-Hash con la clave privada del servidor) + Finished (HMAC).
  4) Validación del cliente (cadena CA, dominio SAN, OCSP Stapling/CRL y firma) + envío de Finished cifrado. Ambos derivan application_traffic_keys con HKDF.
  5) Application Data bidireccional cifrado con AES-256-GCM o ChaCha20-Poly1305; se destruyen las claves efímeras d_C y d_S asegurando Perfect Forward Secrecy (PFS).

2.3 Ventajas críticas de seguridad de TLS 1.3 frente a TLS 1.2:
- Menor latencia (1-RTT frente a 2-RTT) y cifrado del certificado del servidor durante el handshake.
- Perfect Forward Secrecy (PFS) obligatorio: se prohíbe el intercambio RSA estático.
- Eliminación de algoritmos y modos vulnerables documentados por Polanía Tovar (2024): RC4, DES, 3DES, MD5, SHA-1, modos CBC (BEAST y POODLE), compresión TLS (CRIME) y suites EXPORT (FREAK).
- Verificación práctica en Wireshark (puerto TCP 443): tras el saludo TCP (SYN, SYN-ACK, ACK), se observa el Handshake TLS, la transición con Change Cipher Spec y el tráfico Application Data completamente ilegible.`,
  },
];

export const CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX: CryptographicRelationship[] = [
  {
    id: 'rel_clasica_sustitucion_shannon',
    technique: 'Cifrados Clásicos de Sustitución (Alberti, César, Vigenère, Playfair)',
    domain: 'Clásica',
    mathFoundation: 'Aritmética modular mod 26/27, sustitución digrámica y tabula recta',
    isoControl: 'A.8.24 (Fundamento histórico de la confusión)',
    peruvianLegalFramework: 'NTP-ISO/IEC 27001:2022 (Evolución histórica de algoritmos)',
    mitigatedThreat: 'Criptoanálisis lingüístico básico sobre textos en lenguaje natural',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Discos de Alberti, Rueda César y Tabula Vigenère',
    description: 'Pioneros en introducir la propiedad de confusión de Shannon. Su evolución directa derivó en las cajas de sustitución no lineal (S-Boxes) del estándar moderno AES (FIPS 197).',
  },
  {
    id: 'rel_clasica_transposicion_difusion',
    technique: 'Cifrados de Transposición (Series m1/m2/m3, Columnas, Filas, Escítala)',
    domain: 'Clásica',
    mathFoundation: 'Permutaciones finitas y matrices de reordenamiento posicional sin alteración de alfabeto',
    isoControl: 'A.8.24 (Fundamento histórico de la difusión)',
    peruvianLegalFramework: 'NTP-ISO/IEC 27001:2022 (Diseño seguro de transformaciones)',
    mitigatedThreat: 'Ataques de correlación posicional directa',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Calculadora de Transposición y Escítala',
    description: 'Fundamento geométrico de la propiedad de difusión de Shannon. La reorganización de bytes sin sustitución constituye la base de las capas ShiftRows y MixColumns en AES.',
  },
  {
    id: 'rel_simetrica_aes_tde_reposo',
    technique: 'Criptografía Simétrica Robusta (AES-256 en Modos CBC y GCM)',
    domain: 'Simétrica',
    mathFoundation: 'Redes de Sustitución-Permutación (SPN) en campos finitos Galois GF(2^8) con clave de 256 bits',
    isoControl: 'A.8.24 (Cifrado de datos en reposo y gestión de claves)',
    peruvianLegalFramework: 'Ley N° 29733 (Protección de Datos Personales) y Res. SBS N° 504-2021',
    mitigatedThreat: 'Acceso Ilícito (Art. 2 Ley N° 30096) y Fuga de Datos por Robo de Servidores / Backups',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Simulador de Bloques AES-128 y Modos ECB vs CBC',
    description: 'Estándar federal e internacional obligatorio para cifrado masivo de discos duros, bases de datos (TDE) y canales de comunicación privada. Resistente a ataques de fuerza bruta.',
  },
  {
    id: 'rel_asimetrica_rsa_openssl_cli',
    technique: 'Criptografía Asimétrica de Clave Pública (RSA 2048/3072 y OpenSSL CLI)',
    domain: 'Asimétrica',
    mathFoundation: 'Teorema de Euler, primalidad y dificultad computacional de la factorización entera grande',
    isoControl: 'A.8.24 (Gestión de pares de claves públicas/privadas)',
    peruvianLegalFramework: 'Ley N° 27269 (Firmas Digitales) e Infraestructura Oficial IOFE / INDECOPI',
    mitigatedThreat: 'Suplantación de Identidad Digital (Art. 9 Ley N° 30096) y Repudio Transaccional',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Consola OpenSSL CLI (genrsa, rsa -pubout, pkeyutl) y Firma Digital',
    description: 'La clave pública cifra y la clave privada descifra. Permite autenticación inequívoca del emisor y acuerdos seguros de clave en OpenSSL conforme a las directivas de INDECOPI.',
  },
  {
    id: 'rel_hash_sha256_sac_integridad',
    technique: 'Funciones Hash Criptográficas (SHA-256 con SAC y SHA-3 Esponja)',
    domain: 'Hash & Integridad',
    mathFoundation: 'Construcción Merkle-Damgard con compresión unidireccional y Criterio Estricto de Avalancha (p = 0.5)',
    isoControl: 'A.8.24 (Integridad criptográfica y resumen de datos)',
    peruvianLegalFramework: 'Ley N° 27269 (Validez de documentos electrónicos) y DT-DCSD/SDSCD-011 (RENIEC)',
    mitigatedThreat: 'Atentado a la Integridad de Datos (Art. 3 Ley N° 30096) y Fraude Informático (Art. 8)',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Laboratorio de Integridad SHA-256 (prueba.txt) y HMAC',
    description: 'Garantiza que cualquier modificación en un documento genera un digest completamente divergente. Esencial para la firma de contratos PDF en ReFirma y sellado de auditoría.',
  },
  {
    id: 'rel_hash_shattered_sha1_deprecacion',
    technique: 'Análisis de Colisiones de Hash (Caso SHAttered SHA-1 y Transición Post-Cuántica)',
    domain: 'Hash & Integridad',
    mathFoundation: 'Criptoanálisis diferencial de caminos de colisión (2^63.1) y aceleración cuántica de Grover O(sqrt(N))',
    isoControl: 'A.8.24 (Prohibición de algoritmos con colisiones conocidas)',
    peruvianLegalFramework: 'Guía CCN-STIC 825 ENS y Estándares de Acreditación INDECOPI',
    mitigatedThreat: 'Falsificación de Certificados Digitales y Alteración Silenciosa de Contratos Firmados',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Efecto Avalancha y Comparativa de Funciones Hash',
    description: 'El ataque SHAttered de Google (2017) produjo dos PDFs distintos con el mismo hash SHA-1, provocando la prohibición global de SHA-1 y obligando a la migración a SHA-256 y SHA-3.',
  },
  {
    id: 'rel_protocolo_tls13_handshake_wireshark',
    technique: 'Protocolo Seguro SSL/TLS (Handshake de 8 Pasos y Wireshark TCP 443)',
    domain: 'Protocolos & Redes',
    mathFoundation: 'Criptografía híbrida: intercambio ECDHE efímero + cifrado simétrico autenticado AEAD + firmas X.509',
    isoControl: 'A.8.20 (Seguridad en redes) y A.8.24 (Cifrado en tránsito)',
    peruvianLegalFramework: 'Resolución SBS N° 504-2021 (Seguridad en canales digitales de la banca peruana)',
    mitigatedThreat: 'Interceptación Indebida (Art. 4 Ley N° 30096), Ataques Man-in-the-Middle (MITM) y Sniffing',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Explorador TLS/PKI (8 Pasos, Wireshark 443 y Taxonomía de Ataques)',
    description: 'Canal cifrado obligatorio para transacciones web y móviles (HTTPS). Protege credenciales de usuarios frente a espías en redes públicas mediante secreto perfecto hacia adelante (PFS).',
  },
  {
    id: 'rel_dnie_reniec_refirma_iofe',
    technique: 'Firma Digital Cualificada con DNI Electrónico (RENIEC ReFirma PDF)',
    domain: 'Asimétrica',
    mathFoundation: 'Coprocesador criptográfico en hardware (Smart Card ISO 7816) con RSA 2048 y padding PKCS#1 v1.5',
    isoControl: 'A.8.24 (Protección de claves privadas en hardware seguro)',
    peruvianLegalFramework: 'Ley N° 27269, D.S. N° 029-2021-PCM y Documento DT-DCSD/SDSCD-011 de RENIEC',
    mitigatedThreat: 'Suplantación de Identidad (Art. 9 Ley N° 30096) y Desconocimiento de Firma Manuscrita',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Simulador de Firma Digital y DNIe en Smart Cards',
    description: 'Equivalencia legal plena a la firma manuscrita. La clave privada nunca sale del chip del DNIe; el software ReFirma calcula el hash en la PC y el chip firma únicamente el resumen.',
  },
  {
    id: 'rel_nosql_netflix_tablas_hash',
    technique: 'Bases de Datos NoSQL y Tablas Hash O(1) (Caso Netflix: Cassandra & EVCache)',
    domain: 'Bases de Datos & NoSQL',
    mathFoundation: 'Funciones de dispersión consistente (Murmur3 Consistent Hashing) y tiempo de búsqueda O(1)',
    isoControl: 'A.8.24 (Disponibilidad y distribución segura de datos)',
    peruvianLegalFramework: 'NTP-ISO/IEC 27001:2022 (Gestión de la disponibilidad y arquitectura resiliente)',
    mitigatedThreat: 'Denegación de Servicio (DoS por colisiones) y Pérdida de Disponibilidad Transaccional',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Laboratorio de Hashes y Caso Netflix Clave-Valor',
    description: 'Implementación industrial de tablas hash para atender 260+ millones de suscriptores con latencia de milisegundos, particionando datos en anillo sin puntos únicos de fallo.',
  },
  {
    id: 'rel_banca_tokenizacion_defensa_profundidad',
    technique: 'Cifrado Bancario, Tokenización (PCI DSS) y Defensa en Profundidad (5 Capas)',
    domain: 'Protocolos & Redes',
    mathFoundation: 'Cifrado híbrido (RSA/ECC + AES-256), sustitución irreversible por tokens aleatorios y arquitectura en capas',
    isoControl: 'A.8.20 (Perímetro y redes) y A.8.24 (Cifrado en la capa de data)',
    peruvianLegalFramework: 'Resolución SBS N° 504-2021 (MFA y canales seguros) y Ley N° 30096 (Delitos Informáticos)',
    mitigatedThreat: 'Fraude Informático (Art. 8), Suplantación en billeteras como Yape (Art. 9), Phishing y MITM',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Explorador TLS/PKI y Simulador de Firma y Cifrado',
    description: 'Asegura la inutilidad del dato robado en pagos y transferencias (tarjeta y CVV), combinando túneles HTTPS/TLS, tokenización y cinco capas de defensa desde el perímetro (Firewall, IDS/IPS, DLP) hasta la data.',
  },
  {
    id: 'rel_envelope_encryption_fortinet_ds016',
    technique: 'Envelope Encryption (AES-256-GCM + HSM) y Túneles IPsec Fortinet (FIPS 140-3)',
    domain: 'Simétrica',
    mathFoundation: 'AES-256-GCM (14 rondas, Nonce 96b, Tag 128b, AES-KW RFC 3394) e IPsec (IKEv2 + ESP)',
    isoControl: 'A.8.24 (Ciclo de vida DEK/KEK y FIPS 140-3) y A.8.20 (VPN sitio a sitio)',
    peruvianLegalFramework: 'Ley N° 29733 y D.S. N° 016-2024-JUS (Arts. 46-52), R.S.G.T.D. 003-2023 y R.M. 673-2025 (MINSA)',
    mitigatedThreat: 'Acceso Ilícito a bases de datos (Art. 2) e Interceptación de tráfico entre sedes (Art. 4)',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Simulador de Bloques AES y Explorador TLS/PKI',
    description: 'Separa de forma estricta la protección de datos en reposo (DEK/KEK en KMS/HSM) de la protección en tránsito entre sedes (VPN IPsec FortiGate), recordando que una VPN no cifra la base de datos.',
  },
  {
    id: 'rel_ccn807_soportes_r1_berkeley',
    technique: 'Guía CCN-STIC 807, Soportes Extraíbles, Cifrado de Disco (Refuerzo R1) y Algoritmo de Berkeley',
    domain: 'Protocolos & Redes',
    mathFoundation: 'Parámetros criptográficos autorizados (CCN), cifrado de volumen completo y promedio tolerante a fallos por umbral',
    isoControl: 'A.8.24 (Retención, archivo, terceros en nube y soportes) y Sincronización de relojes / Sellos de tiempo',
    peruvianLegalFramework: 'NTP-ISO/IEC 27001:2022, D.S. N° 016-2024-JUS (Arts. 46, 48 y 51) y ENS (CCN-STIC 807 y 825)',
    mitigatedThreat: 'Robo físico de portátiles o cintas/USB, pérdida de trazabilidad forense y desfase malicioso de sellos de tiempo',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Simulador de Bloques AES y Laboratorio de Integridad',
    description: 'Extiende la criptografía más allá de servidores hacia soportes extraíbles, transporte físico entre centros, discos portátiles (Refuerzo R1) y sincronización distribuida de relojes con el Algoritmo de Berkeley.',
  },
  {
    id: 'rel_tres_estados_contrasenas_firma_simple_digital',
    technique: 'Gestión de Contraseñas (SAM, /etc/shadow, DPAPI, Keychain), 3 Estados de Datos y Firma Digital vs Simple',
    domain: 'Hash & Integridad',
    mathFoundation: 'Hashing unidireccional con sal (NIST SP 800-63B), cifrado simétrico AES-256 y criptografía asimétrica PKI',
    isoControl: 'A.8.24 (Uso de criptografía en tránsito, reposo y uso) y Control de información de autenticación',
    peruvianLegalFramework: 'Ley N° 27269, D.S. N° 052-2008-PCM (IOFE/INDECOPI), DNIe RENIEC (4 años / PIN 6 dígitos) y Ley N° 29733',
    mitigatedThreat: 'Robo de credenciales en texto plano, falsificación de firmas escaneadas y lectura de discos o memoria',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Laboratorio de Integridad Hash y Simulador de Firma Digital',
    description: 'Distingue firma digital acreditada frente a imagen escaneada (firma simple), ubica dónde se guardan contraseñas hasheadas o cifradas en SO y clasifica la protección en tránsito, reposo y en proceso/uso.',
  },
  {
    id: 'rel_mpv_reniec_idperu_cinco_pilares',
    technique: 'Autenticación en Mesa de Partes Virtual RENIEC (ID Perú, DNIe y Biometría) y los 5 Pilares',
    domain: 'Asimétrica',
    mathFoundation: 'Autenticación challenge-response PKI (RSA-2048/X.509), tokens firmados OIDC, biometría con prueba de vida y validación CRL/OCSP',
    isoControl: 'A.8.24 (Criptografía y PKI) y Controles de identidad, validación y trazabilidad',
    peruvianLegalFramework: 'D.L. N° 1412 (Ley de Gobierno Digital), D.S. N° 029-2021-PCM (ID GOB.PE), Ley N° 27269 (IOFE) y RENIEC',
    mitigatedThreat: 'Suplantación de identidad en trámites estatales (Art. 9 Ley N° 30096), falsificación documental y phishing',
    practicalLabRoute: 'lab',
    practicalLabLabel: 'Simulador de Firma Digital PKI y Explorador TLS',
    description: 'Integra los 5 pilares (confidencialidad, disponibilidad, integridad, no repudio y validación) en el flujo real de la Mesa de Partes Virtual de RENIEC mediante ID Perú, DNIe con PIN de 6 dígitos y biometría facial.',
  },
];
