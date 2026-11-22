// TLS / SSL Handshake Simulator, Wireshark Flow Graph & PKI X.509 Engine (S15-S16)
// Compliance with Polania Tovar (2024), RFC 5246 (TLS 1.2), RFC 8446 (TLS 1.3), RFC 5280 (X.509 v3)
// Pure TypeScript Domain - Zero DOM/React dependencies

export type CertificateValidationType = 'DV' | 'OV' | 'EV';

export interface X509Certificate {
  id: string;
  type: 'Root_CA' | 'Intermediate_CA' | 'Leaf_Server';
  validationLevel: CertificateValidationType;
  commonName: string;
  organization: string;
  country: string;
  issuerCN: string;
  serialNumber: string;
  validFrom: string;
  validTo: string;
  publicKeyAlgorithm: string;
  keyLengthBits: number;
  signatureAlgorithm: string;
  signatureHex: string;
  subjectAltNames: string[];
  ocspUrl: string;
  crlUrl: string;
}

export interface CanonicalHandshakeStep8 {
  stepNumber: number;
  title: string;
  actor: 'Cliente SSL/TLS' | 'Servidor SSL/TLS';
  direction: 'Cliente -> Servidor (Puerto 443)' | 'Servidor (Puerto 443) -> Cliente';
  cryptoType: 'Texto Limpio (Negociacion CipherSuite)' | 'Criptografia Asimetrica' | 'Criptografia Simetrica' | 'Confirmacion de Enlace';
  pdfQuote: string;
  pdfPage: string;
  technicalExplanation: string;
  wiresharkFilterPacket: string;
}

export interface WiresharkFlowPacket {
  packetNo: number;
  timeOffset: string;
  source: string;
  sourcePort: number;
  destination: string;
  destPort: number;
  protocol: 'TCP' | 'TLSv1.2';
  messageType: string;
  contentType: string;
  cryptoPhase: 'Negociacion en Texto Limpio' | 'Autenticacion Asimetrica' | 'Transicion Critica (Activa Cifrado)' | 'Confirmacion Simetrica' | 'Datos de Aplicacion Cifrados';
  details: string;
  isCriticalActivation?: boolean;
}

export interface NetworkPortComparison {
  insecurePort: number;
  insecureProtocol: string;
  serviceType: string;
  riskDescription: string;
  securePort: string;
  secureProtocol: string;
  protectionMechanism: string;
}

export interface SslTlsAttackItem {
  id: string;
  group: 'Pasivo' | 'Activo';
  name: string;
  pdfSection: string;
  pdfPage: string;
  mechanism: string;
  impact: string;
  mitigation: string;
}

export interface TlsHandshakeStep {
  stepIndex: number;
  protocol: 'TLS 1.3' | 'TLS 1.2';
  direction: 'Client -> Server' | 'Server -> Client' | 'Internal Calculation';
  messageName: string;
  summary: string;
  packetDetails: {
    cipherSuites?: string[];
    selectedCipherSuite?: string;
    keyExchange?: string;
    certificatesChain?: string[];
    keysDerived?: string[];
    encryptedDataPreview?: string;
  };
  explanation: string;
}

export interface TlsSessionState {
  domain: string;
  validationType: CertificateValidationType;
  protocolVersion: 'TLS 1.3' | 'TLS 1.2';
  cipherSuite: string;
  certificateChain: X509Certificate[];
  handshakeSteps: TlsHandshakeStep[];
  sessionKeyHex: string;
  isConnected: boolean;
}

/**
 * Los 4 Subprotocolos de la arquitectura SSL/TLS segun Polania Tovar (2024, pp. 30-32)
 */
export const SSL_TLS_SUBPROTOCOLS = [
  {
    id: 'handshake',
    number: 1,
    name: 'Handshake Protocol (Protocolo de enlace o apreton de manos)',
    pdfPage: 'Paginas 31-32',
    description:
      'Realiza el establecimiento de sesion y la negociacion de opciones determinando las claves simetricas por sesion que la capa de registro utiliza de forma masiva. Negocia versiones, conjuntos de cifrado (CipherSuites), intercambio de certificados y autenticacion.',
  },
  {
    id: 'record',
    number: 2,
    name: 'Record Protocol (Protocolo de registro)',
    pdfPage: 'Pagina 32',
    description:
      'En esta capa, los mensajes tienen un encabezado y un valor hash (MAC). La carga util se puede comprimir y los mensajes encapsulan la verificacion de la integridad y longitud de la carga util, asi como los parametros del protocolo.',
  },
  {
    id: 'cipherspec',
    number: 3,
    name: 'Cipher Spec Protocol (Especificacion de cambio de cifrado)',
    pdfPage: 'Pagina 32',
    description:
      'No es un algoritmo de cifrado en si mismo, sino el subprotocolo que marca el comienzo de la comunicacion segura, activando el conjunto criptografico acordado por la pareja servidor/cliente para cifrar todos los mensajes subsiguientes.',
  },
  {
    id: 'alert',
    number: 4,
    name: 'Alert Protocol (Protocolo de alertas)',
    pdfPage: 'Pagina 32',
    description:
      'Cualquier error, fallo de validacion de certificado o advertencia que se produzca en la sesion se informa aqui en forma de descripcion de alerta y nivel de gravedad (warning o fatal).',
  },
];

/**
 * Los 8 Pasos Formales del Protocolo Handshake segun Polania Tovar (2024, pp. 31-32)
 */
export const CANONICAL_8_HANDSHAKE_STEPS: CanonicalHandshakeStep8[] = [
  {
    stepNumber: 1,
    title: 'Paso 1: Cliente Hola (Client Hello)',
    actor: 'Cliente SSL/TLS',
    direction: 'Cliente -> Servidor (Puerto 443)',
    cryptoType: 'Texto Limpio (Negociacion CipherSuite)',
    pdfQuote:
      'El cliente SSL/TLS envia el mensaje "Cliente Hola", que incluye informacion sobre la version de TLS/SSL y los conjuntos de cifrado admitidos por el cliente.',
    pdfPage: 'Pagina 31 (Visor pag. 5) y Pagina 42',
    technicalExplanation:
      'El cliente inicia siempre la comunicacion. La lista de algoritmos propuestos (CipherSuites) viaja en formato de texto limpio dentro del ClientHello.',
    wiresharkFilterPacket: 'TLSv1.2 Record Layer: Handshake Protocol: Client Hello',
  },
  {
    stepNumber: 2,
    title: 'Paso 2: Hola del Servidor (Server Hello) y Certificado',
    actor: 'Servidor SSL/TLS',
    direction: 'Servidor (Puerto 443) -> Cliente',
    cryptoType: 'Texto Limpio (Negociacion CipherSuite)',
    pdfQuote:
      'El servidor SSL/TLS responde con un "Hola del servidor", que tiene el conjunto de cifrado seleccionado por el servidor. Tambien contiene ID de sesion, ademas de que el servidor envia su certificado digital al cliente.',
    pdfPage: 'Pagina 31 y Pagina 33 (Ciphersuites)',
    technicalExplanation:
      'El conjunto de cifrado (CipherSuite) se determina dinamicamente cuando la conexion se inicia y especifica el metodo de autenticacion, el intercambio de claves, la funcion hash y el algoritmo MAC. El certificado digital entregado transporta la clave publica del servidor.',
    wiresharkFilterPacket: 'TLSv1.2 Record Layer: Handshake Protocol: Server Hello / Certificate',
  },
  {
    stepNumber: 3,
    title: 'Paso 3: Verificacion del Certificado Digital del Servidor',
    actor: 'Cliente SSL/TLS',
    direction: 'Cliente -> Servidor (Puerto 443)',
    cryptoType: 'Criptografia Asimetrica',
    pdfQuote:
      'El cliente SSL/TLS verifica el certificado digital de los servidores mediante la clave publica del servidor.',
    pdfPage: 'Pagina 31 y Pagina 38 (Certificados X.509 y PKI)',
    technicalExplanation:
      'Operacion de Criptografia Asimetrica (Autenticacion): El cliente valida la cadena de confianza del certificado X.509 emitido por la Autoridad de Certificacion (CA) comprobando que la clave publica pertenece legitimamente al servidor.',
    wiresharkFilterPacket: 'Validacion local PKI X.509 en el cliente antes del envio de clave',
  },
  {
    stepNumber: 4,
    title: 'Paso 4: Envio del Byte Aleatorio Cifrado (Secreto Premaster)',
    actor: 'Cliente SSL/TLS',
    direction: 'Cliente -> Servidor (Puerto 443)',
    cryptoType: 'Criptografia Asimetrica',
    pdfQuote:
      'Luego, el cliente SSL/TLS enviara un byte generado aleatoriamente que se utilizara para encontrar la clave secreta que se utilizara para cifrar las proximas conversaciones. Este byte generado aleatoriamente se cifrara con la clave publica del servidor y este podra descifrarlo utilizando su clave privada.',
    pdfPage: 'Pagina 31 (Paso 4) y Pagina 34 (PKC)',
    technicalExplanation:
      'Operacion de Criptografia Asimetrica pura (Intercambio de Claves): La clave publica del servidor cifra el secreto y unicamente el servidor puede descifrarlo con su clave privada. A partir de este secreto ambas partes calculan las claves simetricas maestras de sesion.',
    wiresharkFilterPacket: 'TLSv1.2 Record Layer: Handshake Protocol: Client Key Exchange',
  },
  {
    stepNumber: 5,
    title: 'Paso 5: Envio del Certificado del Cliente (Opcional / Mutuo)',
    actor: 'Cliente SSL/TLS',
    direction: 'Cliente -> Servidor (Puerto 443)',
    cryptoType: 'Criptografia Asimetrica',
    pdfQuote:
      'Si el servidor SSL/TLS solicito al cliente una solicitud de certificado. El paso 4 se realizara ademas del certificado digital de los clientes que se enviara al servidor. Y en esta etapa el servidor puede verificar la identidad del cliente.',
    pdfPage: 'Pagina 31 (Paso 5)',
    technicalExplanation:
      'Se ejecuta unicamente cuando el servidor requiere autenticacion mutua (mTLS), solicitando al cliente su propio certificado digital X.509.',
    wiresharkFilterPacket: 'TLSv1.2 Record Layer: Handshake Protocol: Certificate (Client)',
  },
  {
    stepNumber: 6,
    title: 'Paso 6: Verificacion del Certificado del Cliente',
    actor: 'Servidor SSL/TLS',
    direction: 'Servidor (Puerto 443) -> Cliente',
    cryptoType: 'Criptografia Asimetrica',
    pdfQuote: 'El servidor SSL/TLS verificara el certificado del cliente.',
    pdfPage: 'Pagina 31 (Paso 6)',
    technicalExplanation:
      'Operacion de Criptografia Asimetrica (Autenticacion mutua): El servidor valida la firma digital y la cadena de confianza del certificado presentado por el cliente.',
    wiresharkFilterPacket: 'TLSv1.2 Record Layer: Handshake Protocol: Certificate Verify',
  },
  {
    stepNumber: 7,
    title: 'Paso 7: Cliente Finalizado (Client Finished)',
    actor: 'Cliente SSL/TLS',
    direction: 'Cliente -> Servidor (Puerto 443)',
    cryptoType: 'Criptografia Simetrica',
    pdfQuote:
      'El cliente SSL/TLS envia "cliente finalizado", que esta cifrado con la clave secreta generada antes. Esto sera una indicacion para el servidor de que el cliente termino su parte en el apreton de manos.',
    pdfPage: 'Pagina 31 (Paso 7)',
    technicalExplanation:
      'Operacion de Criptografia Simetrica: Tras notificar el Change Cipher Spec, este es el primer mensaje cifrado con la clave secreta simetrica de sesion derivada tras el paso 4.',
    wiresharkFilterPacket: 'Change Cipher Spec + Encrypted Handshake Message (Client Finished)',
  },
  {
    stepNumber: 8,
    title: 'Paso 8: Servidor Finalizado (Server Finished)',
    actor: 'Servidor SSL/TLS',
    direction: 'Servidor (Puerto 443) -> Cliente',
    cryptoType: 'Confirmacion de Enlace',
    pdfQuote:
      'El servidor SSL/TLS envia el mensaje "servidor finalizado" para indicar que el protocolo de enlace del servidor tambien ha finalizado.',
    pdfPage: 'Pagina 32 (Paso 8)',
    technicalExplanation:
      'Concluye el protocolo Handshake. Entra en vigor plenamente el subprotocolo Cipher Spec y, a lo largo de toda la sesion iniciada, tanto el servidor como el cliente envian y reciben mensajes (Application Data) utilizando un mecanismo de cifrado simetrico (ej. AES).',
    wiresharkFilterPacket: 'Change Cipher Spec + Encrypted Handshake Message (Server Finished)',
  },
];

/**
 * Secuencia de paquetes en Wireshark (Statistics -> Flow Graph con filtro tls) explicada en el laboratorio
 */
export const WIRESHARK_LAB_FLOW_PACKETS: WiresharkFlowPacket[] = [
  {
    packetNo: 14,
    timeOffset: '0.001240 s',
    source: 'Cliente (192.168.1.45)',
    sourcePort: 54218,
    destination: 'Servidor HTTPS (172.67.150.12)',
    destPort: 443,
    protocol: 'TLSv1.2',
    messageType: 'Client Hello',
    contentType: 'Handshake (22)',
    cryptoPhase: 'Negociacion en Texto Limpio',
    details: 'El cliente inicia la conexion hacia el puerto 443 proponiendo TLS 1.2, ClientRandom y la lista de CipherSuites soportadas.',
  },
  {
    packetNo: 16,
    timeOffset: '0.024810 s',
    source: 'Servidor HTTPS (172.67.150.12)',
    sourcePort: 443,
    destination: 'Cliente (192.168.1.45)',
    destPort: 54218,
    protocol: 'TLSv1.2',
    messageType: 'Server Hello',
    contentType: 'Handshake (22)',
    cryptoPhase: 'Negociacion en Texto Limpio',
    details: 'El servidor responde desde el puerto 443 seleccionando el CipherSuite, asignando Session ID y enviando ServerRandom.',
  },
  {
    packetNo: 17,
    timeOffset: '0.025105 s',
    source: 'Servidor HTTPS (172.67.150.12)',
    sourcePort: 443,
    destination: 'Cliente (192.168.1.45)',
    destPort: 54218,
    protocol: 'TLSv1.2',
    messageType: 'Certificate, Server Key Exchange, Server Hello Done',
    contentType: 'Handshake (22)',
    cryptoPhase: 'Autenticacion Asimetrica',
    details: 'El servidor envia su certificado digital X.509 (con su clave publica visible en el paquete), parametros de intercambio y cierre de saludo.',
  },
  {
    packetNo: 19,
    timeOffset: '0.031940 s',
    source: 'Cliente (192.168.1.45)',
    sourcePort: 54218,
    destination: 'Servidor HTTPS (172.67.150.12)',
    destPort: 443,
    protocol: 'TLSv1.2',
    messageType: 'Client Key Exchange, Change Cipher Spec, Encrypted Handshake Message',
    contentType: 'Handshake (22) + ChangeCipherSpec (20)',
    cryptoPhase: 'Transicion Critica (Activa Cifrado)',
    details: 'FASE DE TRANSICION CRITICA: El cliente envia el secreto premaster cifrado con la clave publica, se calculan las claves de sesion maestras, envia Change Cipher Spec (activa el cifrado simetrico) y el mensaje Client Finished cifrado.',
    isCriticalActivation: true,
  },
  {
    packetNo: 21,
    timeOffset: '0.052400 s',
    source: 'Servidor HTTPS (172.67.150.12)',
    sourcePort: 443,
    destination: 'Cliente (192.168.1.45)',
    destPort: 54218,
    protocol: 'TLSv1.2',
    messageType: 'Change Cipher Spec, Encrypted Handshake Message',
    contentType: 'ChangeCipherSpec (20) + Handshake (22)',
    cryptoPhase: 'Confirmacion Simetrica',
    details: 'El servidor confirma el cambio a especificacion de cifrado simetrico y envia su mensaje Server Finished cifrado.',
  },
  {
    packetNo: 23,
    timeOffset: '0.053110 s',
    source: 'Cliente (192.168.1.45)',
    sourcePort: 54218,
    destination: 'Servidor HTTPS (172.67.150.12)',
    destPort: 443,
    protocol: 'TLSv1.2',
    messageType: 'Application Data',
    contentType: 'Application Data (23)',
    cryptoPhase: 'Datos de Aplicacion Cifrados',
    details: 'Trafico HTTP (peticiones y respuestas web) completamente cifrado con el algoritmo simetrico acordado (ej. AES). El payload es ilegible en Wireshark.',
  },
];

/**
 * Tabla comparativa de Puertos Inseguros (Texto Plano) vs Puertos Seguros (Cifrados)
 */
export const NETWORK_PORTS_COMPARISON: NetworkPortComparison[] = [
  {
    insecurePort: 80,
    insecureProtocol: 'HTTP',
    serviceType: 'Navegacion y Aplicaciones Web',
    riskDescription: 'Transmite paginas, formularios, contraseñas y cookies en texto plano legible por cualquier sniffer.',
    securePort: '443',
    secureProtocol: 'HTTPS (HTTP sobre TLS)',
    protectionMechanism: 'Cifrado de transporte mediante protocolo TLS (autenticacion asimetrica + datos con AES/ChaCha20).',
  },
  {
    insecurePort: 21,
    insecureProtocol: 'FTP',
    serviceType: 'Transferencia de Archivos',
    riskDescription: 'Envia usuario, contraseña y contenido de archivos sin cifrar a traves de la red.',
    securePort: '22 (o 990)',
    secureProtocol: 'SFTP (SSH) / FTPS (TLS)',
    protectionMechanism: 'Tunel cifrado mediante protocolo SSH (puerto 22) o FTP explicito/implicito sobre TLS (puerto 990).',
  },
  {
    insecurePort: 23,
    insecureProtocol: 'Telnet',
    serviceType: 'Administracion Remota de Consolas',
    riskDescription: 'Cada tecla pulsada (incluyendo credenciales de root/administrador) viaja en texto limpio.',
    securePort: '22',
    secureProtocol: 'SSH (Secure Shell)',
    protectionMechanism: 'Intercambio de claves Diffie-Hellman/ECDH, autenticacion por clave publica Ed25519/RSA y canal AES.',
  },
  {
    insecurePort: 25,
    insecureProtocol: 'SMTP (Sin TLS)',
    serviceType: 'Envio de Correo Electronico',
    riskDescription: 'Transmite cabeceras y cuerpo de correos en claro si no se negocia cifrado.',
    securePort: '587 / 465',
    secureProtocol: 'SMTP con STARTTLS / SMTPS',
    protectionMechanism: 'El comando STARTTLS (pág. 30 del PDF) eleva la conexion SMTP a una sesion cifrada con TLS.',
  },
  {
    insecurePort: 110,
    insecureProtocol: 'POP3',
    serviceType: 'Recepcion de Correo Electronico',
    riskDescription: 'Descarga buzones de correo y credenciales en texto plano.',
    securePort: '995',
    secureProtocol: 'POP3S (POP3 sobre TLS)',
    protectionMechanism: 'Canal TLS implicito desde el inicio de la conexion en el puerto 995.',
  },
  {
    insecurePort: 143,
    insecureProtocol: 'IMAP',
    serviceType: 'Sincronizacion de Correo Electronico',
    riskDescription: 'Sincroniza carpetas de correo y contraseñas sin proteccion criptografica por defecto.',
    securePort: '993',
    secureProtocol: 'IMAPS (IMAP sobre TLS)',
    protectionMechanism: 'Cifrado integral de sesion mediante TLS sobre el puerto 993.',
  },
  {
    insecurePort: 389,
    insecureProtocol: 'LDAP',
    serviceType: 'Servicios de Directorio / Active Directory',
    riskDescription: 'Consultas de identidad y enlaces de autenticacion expuestos en la red local.',
    securePort: '636',
    secureProtocol: 'LDAPS (LDAP sobre TLS)',
    protectionMechanism: 'Proteccion de consultas de directorio mediante certificados X.509 y TLS.',
  },
];

/**
 * Desglose de Ataques a la Criptografia y Protocolos SSL/TLS segun Polania Tovar (2024, pp. 39-44)
 */
export const SSL_TLS_ATTACKS_CATALOG: SslTlsAttackItem[] = [
  {
    id: 'pasivo-espionaje',
    group: 'Pasivo',
    name: 'Espionaje de Conexiones (Sniffing y Analisis de Capacidades)',
    pdfSection: 'Ataques al protocolo SSL/TLS',
    pdfPage: 'Pagina 39',
    mechanism: 'Implica espiar conexiones sin alterarlas para conocer identidades, versiones de protocolo, certificados y capacidades criptograficas de clientes y servidores.',
    impact: 'Recoleccion de inteligencia previa para preparar ataques activos de degradacion o suplantacion.',
    mitigation: 'Uso de TLS 1.3 (que cifra los certificados y extensiones tras el ServerHello) y desactivacion de suites debiles.',
  },
  {
    id: 'activo-mitm',
    group: 'Activo',
    name: 'Ataque Man-In-The-Middle (MITM / Hombre en el Medio)',
    pdfSection: 'Ataque Man-In-The-Middle (MITM)',
    pdfPage: 'Pagina 40',
    mechanism: 'El atacante se inserta secretamente entre servidor y cliente. Captura la clave publica del servidor y envia su propia clave publica al cliente, quien cree que es la del servidor.',
    impact: 'Interceptacion, lectura y modificacion de toda la informacion confidencial enviada entre las partes.',
    mitigation: 'Validacion estricta de la cadena de confianza PKI X.509, registros DNS CAA, HSTS y Public Key Pinning (RFC 7469).',
  },
  {
    id: 'mitm-cbc',
    group: 'Activo',
    name: 'Vulnerabilidad MITM 1: Cipher Block Chaining (CBC Padding)',
    pdfSection: 'Clases de vulnerabilidades MITM - Cipher Block Chaining',
    pdfPage: 'Pagina 40',
    mechanism: 'En cifrados de bloque, el espacio sobrante del ultimo bloque se llena con relleno (padding). El servidor solo verifica la longitud del relleno y el MAC, pero ignora si alguien modifico el contenido del relleno.',
    impact: 'Permite a los atacantes manipular el relleno en modo CBC (ej. ataques POODLE / Zombie Poodle) para descifrar mensajes HTTPS.',
    mitigation: 'Abandonar el modo CBC en favor de modos autenticados AEAD como AES-GCM (solo compatible con TLS 1.2 y 1.3, pag. 33).',
  },
  {
    id: 'mitm-compression',
    group: 'Activo',
    name: 'Vulnerabilidad MITM 2: Compression (Compresion HTTPS)',
    pdfSection: 'Clases de vulnerabilidades MITM - Compression',
    pdfPage: 'Pagina 40',
    mechanism: 'Aprovecha la compresion del contenido en HTTPS comparando las diferencias de tamaño de los paquetes cifrados cuando se inyectan textos conocidos.',
    impact: 'Permite inferir y recuperar secretos como cookies de sesion (ataques tipo CRIME / BREACH).',
    mitigation: 'Deshabilitar la compresion a nivel de protocolo TLS (eliminada por completo en TLS 1.3).',
  },
  {
    id: 'mitm-export-key',
    group: 'Activo',
    name: 'Vulnerabilidad MITM 3: Export Key (Claves de Grado de Exportacion)',
    pdfSection: 'Clases de vulnerabilidades MITM - Export Key',
    pdfPage: 'Paginas 40-41',
    mechanism: 'Explota claves criptograficas debiles (limitadas a 40 o 512 bits) creadas antiguamente para cumplir regulaciones de exportacion de EE. UU.',
    impact: 'El atacante fuerza el uso de estas claves cortas y las rompe rapidamente para descifrar la sesion HTTPS.',
    mitigation: 'Eliminar por completo el soporte a conjuntos de cifrado RSA_EXPORT y exigir RSA >= 2048 bits.',
  },
  {
    id: 'mitm-implementation',
    group: 'Activo',
    name: 'Vulnerabilidad MITM 4: Implementation Error (Errores de Implementacion)',
    pdfSection: 'Clases de vulnerabilidades MITM - Implementation Error',
    pdfPage: 'Pagina 41',
    mechanism: 'Resultado de una caracteristica de seguridad mal aplicada o un defecto de programacion en la biblioteca criptografica (ej. Heartbleed en OpenSSL).',
    impact: 'Exposicion de memoria privada, robo de claves privadas de certificados y ruptura del canal.',
    mitigation: 'Auditorias continuas de codigo, actualizacion de librerias y pruebas automatizadas de vulnerabilidades.',
  },
  {
    id: 'mitm-renegotiation',
    group: 'Activo',
    name: 'Vulnerabilidad MITM 5: Renegotiation (Renegociacion)',
    pdfSection: 'Clases de vulnerabilidades MITM - Renegotiation',
    pdfPage: 'Pagina 41',
    mechanism: 'Explota la funcion que permite cambiar los parametros de conexion HTTPS y las claves dentro de una conexion ya existente a pedido.',
    impact: 'Inyeccion de comandos del atacante al inicio de una sesion autenticada del cliente.',
    mitigation: 'Implementar la extension de renegociacion segura (RFC 5746) o utilizar TLS 1.3 (que elimina la renegociacion).',
  },
  {
    id: 'ataque-ciphersuites',
    group: 'Activo',
    name: 'Ataque a "Ciphersuites" en el ClientHello',
    pdfSection: 'Ataque a "ciphersuites"',
    pdfPage: 'Pagina 42',
    mechanism: 'La lista de algoritmos propuestos viaja en formato de texto limpio en el mensaje inicial ClientHello; el atacante MITM lo intercepta y reemplaza por algoritmos debiles o lista de cifrado NULL.',
    impact: 'La comunicacion continua con algoritmos faciles de quebrar o sin cifrado alguno, exponiendo credenciales.',
    mitigation: 'Autenticacion de todos los mensajes del handshake en el mensaje Finished final mediante codigos MAC derivados del secreto maestro.',
  },
  {
    id: 'ataque-claves-cortas-freak',
    group: 'Activo',
    name: 'Ataque por Longitudes Cortas de Claves (Ataque FREAK y Fuerza Bruta)',
    pdfSection: 'Ataque por longitudes cortas de claves criptograficas',
    pdfPage: 'Paginas 36, 42 y 43',
    mechanism: 'En simetrica, claves cortas como DES (56 bits) se rompen por fuerza bruta. En TLS, el ataque FREAK engaña a servidores y navegadores para aceptar suites RSA_EXPORT de 512 bits.',
    impact: 'Factorizacion de la clave RSA de 512 bits en horas y suplantacion del servidor.',
    mitigation: 'Desactivar suites de exportacion en servidores y exigir longitudes minimas vigentes (AES-128/256, RSA-2048/3072, ECC-256).',
  },
  {
    id: 'ataque-entre-protocolos-ecc',
    group: 'Activo',
    name: 'Ataques entre Protocolos (Cross-Protocol) e Intercambio de Claves ECC',
    pdfSection: 'Ataques entre protocolos / Intercambio de claves ECC',
    pdfPage: 'Paginas 43-44',
    mechanism: 'El atacante intercepta y altera mensajes del handshake (ServerKeyExchange) haciendo que el cliente crea que negocia ECDHE mientras el servidor negocia DHE (o modos antiguos de exportacion).',
    impact: 'El atacante logra posicionarse como servidor ante el cliente para leer, cambiar y reenviar todos los mensajes.',
    mitigation: 'Extension de protocolo en ServerKeyExchange con indicadores explicitos de la entidad, tipo de algoritmo y parametros firmados.',
  },
];

/**
 * Creates realistic educational X.509 certificate chains based on validation level
 */
export function buildCertificateChain(domain: string, validationType: CertificateValidationType): X509Certificate[] {
  const rootCA: X509Certificate = {
    id: 'root-ca',
    type: 'Root_CA',
    validationLevel: 'EV',
    commonName: 'GlobalTrust Root Certification Authority G3',
    organization: 'GlobalTrust PKI Trust Services LLC',
    country: 'US',
    issuerCN: 'GlobalTrust Root Certification Authority G3',
    serialNumber: '04:A2:89:11:F5:BB:90:3E',
    validFrom: '2015-01-01',
    validTo: '2040-12-31',
    publicKeyAlgorithm: 'RSA',
    keyLengthBits: 4096,
    signatureAlgorithm: 'SHA384withRSA',
    signatureHex: '9E:4B:1A:F0:88:C2:... (Autofirmado Confiable en Almacen del SO)',
    subjectAltNames: ['GlobalTrust Root CA'],
    ocspUrl: 'http://ocsp.globaltrust.org',
    crlUrl: 'http://crl.globaltrust.org/root-g3.crl',
  };

  const intermediateCA: X509Certificate = {
    id: 'intermediate-ca',
    type: 'Intermediate_CA',
    validationLevel: 'OV',
    commonName: 'GlobalTrust Server TLS CA 2024',
    organization: 'GlobalTrust Intermediate Services',
    country: 'US',
    issuerCN: 'GlobalTrust Root Certification Authority G3',
    serialNumber: '1A:88:CC:34:00:FF:12:90',
    validFrom: '2020-06-01',
    validTo: '2030-05-31',
    publicKeyAlgorithm: 'ECDSA',
    keyLengthBits: 384,
    signatureAlgorithm: 'SHA384withECDSA',
    signatureHex: '3C:F1:8A:29:44:B0:... (Firmado por Root CA)',
    subjectAltNames: ['GlobalTrust Intermediate CA'],
    ocspUrl: 'http://ocsp.globaltrust.org/intermediate',
    crlUrl: 'http://crl.globaltrust.org/intermediate-2024.crl',
  };

  let orgName = 'Domain Registrant (Solo Control de Dominio)';
  if (validationType === 'OV') orgName = 'Acme Corporation S.A.C. (Organizacion Verificada Legalmente)';
  if (validationType === 'EV') orgName = 'Acme Global Banking Technologies Inc. (Auditoria Exhaustiva CA/B Forum)';

  const leafCert: X509Certificate = {
    id: 'leaf-cert',
    type: 'Leaf_Server',
    validationLevel: validationType,
    commonName: domain,
    organization: orgName,
    country: validationType === 'DV' ? 'N/A (Solo Validacion de Dominio)' : 'PE',
    issuerCN: 'GlobalTrust Server TLS CA 2024',
    serialNumber: '7F:33:9A:12:E4:88:61:C0',
    validFrom: '2026-01-01',
    validTo: '2027-01-01',
    publicKeyAlgorithm: 'RSA / ECDSA (NIST P-256)',
    keyLengthBits: 2048,
    signatureAlgorithm: 'SHA256withRSA',
    signatureHex: '8A:90:EE:12:77:4B:... (Firmado por Intermediate CA)',
    subjectAltNames: [domain, `www.${domain}`, `api.${domain}`],
    ocspUrl: 'http://ocsp.globaltrust.org/check',
    crlUrl: 'http://crl.globaltrust.org/leaf-status.crl',
  };

  return [rootCA, intermediateCA, leafCert];
}

/**
 * Generates TLS 1.3 and TLS 1.2 Handshake simulation steps
 */
export function simulateTlsHandshake(
  domain: string,
  validationType: CertificateValidationType,
  protocol: 'TLS 1.3' | 'TLS 1.2' = 'TLS 1.2'
): TlsSessionState {
  const certChain = buildCertificateChain(domain, validationType);
  const cipherSuite =
    protocol === 'TLS 1.3'
      ? 'TLS_AES_256_GCM_SHA384'
      : 'TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384';

  const steps: TlsHandshakeStep[] = [];

  if (protocol === 'TLS 1.3') {
    steps.push({
      stepIndex: 1,
      protocol: 'TLS 1.3',
      direction: 'Client -> Server',
      messageName: 'ClientHello + KeyShare (ECDH Share)',
      summary: 'El cliente propone suites criptograficas y envia su clave publica efimera ECDH de antemano.',
      packetDetails: {
        cipherSuites: ['TLS_AES_256_GCM_SHA384', 'TLS_CHACHA20_POLY1305_SHA256', 'TLS_AES_128_GCM_SHA256'],
        keyExchange: 'ECDH Share (x25519 Clave Publica Efimera del Cliente)',
      },
      explanation:
        'En TLS 1.3 (RFC 8446), el cliente envia su aporte para el intercambio Diffie-Hellman en el primer paquete, reduciendo el retraso de ida y vuelta a 1 RTT.',
    });

    steps.push({
      stepIndex: 2,
      protocol: 'TLS 1.3',
      direction: 'Server -> Client',
      messageName: 'ServerHello + KeyShare + EncryptedExtensions',
      summary: 'El servidor selecciona la suite AES-256-GCM y envia su parte ECDH.',
      packetDetails: {
        selectedCipherSuite: cipherSuite,
        keyExchange: 'ECDH Share (x25519 Clave Publica Efimera del Servidor)',
        certificatesChain: [certChain[2].commonName, certChain[1].commonName],
      },
      explanation:
        'Ambas partes combinan sus aportes ECDH para derivar el secreto compartido Handshake Secret. A partir de este momento, el resto del handshake viaja cifrado.',
    });

    steps.push({
      stepIndex: 3,
      protocol: 'TLS 1.3',
      direction: 'Server -> Client',
      messageName: 'Certificate + CertificateVerify + Finished',
      summary: 'El servidor envia su cadena de certificados X.509 y la firma digital que prueba la posesion de la clave privada.',
      packetDetails: {
        certificatesChain: certChain.map(c => `${c.commonName} (${c.type})`),
        keysDerived: ['Client Application Traffic Secret', 'Server Application Traffic Secret', 'Master Secret'],
      },
      explanation:
        'El navegador verifica la cadena criptografica hasta la Root CA almacenada en el sistema operativo y comprueba la vigencia y no-revocacion.',
    });

    steps.push({
      stepIndex: 4,
      protocol: 'TLS 1.3',
      direction: 'Client -> Server',
      messageName: 'Finished + Cifrado de Datos de Aplicacion (HTTPS)',
      summary: 'El canal seguro queda establecido y se inicia la transmision HTTPS con AES-256-GCM.',
      packetDetails: {
        encryptedDataPreview: 'GET / HTTP/2 (Payload cifrado con AEAD AES-256-GCM)',
      },
      explanation:
        'Canal seguro 100% operativo con Secreto Perfecto hacia Adelante (PFS - Perfect Forward Secrecy).',
    });
  } else {
    steps.push({
      stepIndex: 1,
      protocol: 'TLS 1.2',
      direction: 'Client -> Server',
      messageName: 'ClientHello (Paso 1)',
      summary: 'El cliente anuncia versiones compatibles (TLS 1.2) y lista de CipherSuites soportadas en texto limpio.',
      packetDetails: {
        cipherSuites: ['TLS_ECDHE_RSA_WITH_AES_256_GCM_SHA384', 'TLS_RSA_WITH_AES_128_CBC_SHA'],
      },
      explanation:
        'El cliente inicia la conexion hacia el puerto 443 enviando la version y los conjuntos de cifrado admitidos.',
    });

    steps.push({
      stepIndex: 2,
      protocol: 'TLS 1.2',
      direction: 'Server -> Client',
      messageName: 'ServerHello + Certificate + ServerHelloDone (Pasos 2 y 3)',
      summary: 'El servidor elige CipherSuite, asigna Session ID y entrega su certificado digital X.509 con su clave publica.',
      packetDetails: {
        selectedCipherSuite: cipherSuite,
        certificatesChain: certChain.map(c => c.commonName),
      },
      explanation:
        'El cliente verifica el certificado digital del servidor mediante la clave publica (Criptografia Asimetrica).',
    });

    steps.push({
      stepIndex: 3,
      protocol: 'TLS 1.2',
      direction: 'Client -> Server',
      messageName: 'ClientKeyExchange + ChangeCipherSpec + Client Finished (Pasos 4 y 7)',
      summary: 'El cliente envia el byte/secreto aleatorio cifrado con la clave publica del servidor, activa ChangeCipherSpec y envia Cliente Finalizado cifrado con la clave secreta.',
      packetDetails: {
        keysDerived: ['Pre-Master Secret (Cifrado con Publica, Descifrado con Privada)', 'Master Secret (Clave Simetrica de Sesion)'],
      },
      explanation:
        'Fase de transicion critica: el paso 4 usa Criptografia Asimetrica para compartir el secreto; luego se calculan las claves maestras, se activa el cifrado con Change Cipher Spec y el paso 7 (Cliente Finalizado) viaja con Criptografia Simetrica.',
    });

    steps.push({
      stepIndex: 4,
      protocol: 'TLS 1.2',
      direction: 'Server -> Client',
      messageName: 'ChangeCipherSpec + Server Finished + Application Data (Paso 8 y Sesion)',
      summary: 'El servidor envia Servidor Finalizado y toda la sesion continua con cifrado simetrico.',
      packetDetails: {
        encryptedDataPreview: 'Application Data: Trafico HTTPS cifrado simetricamente con AES-256-GCM en puerto 443',
      },
      explanation:
        'Finalizado el handshake, entra en accion el subprotocolo Cipher Spec y tanto cliente como servidor intercambian mensajes utilizando un mecanismo de cifrado simetrico.',
    });
  }

  return {
    domain,
    validationType,
    protocolVersion: protocol,
    cipherSuite,
    certificateChain: certChain,
    handshakeSteps: steps,
    sessionKeyHex: 'A7:9F:44:B2:81:CC:09:55:E2:31:8B:7F:40:99:2D:14',
    isConnected: true,
  };
}
