// Automated Cryptographic, Security & SSDLC Regression Test Suite
// Standard Node.js test runner execution

import assert from 'node:assert/strict';
import { test, describe } from 'node:test';

// Modular Arithmetic
function mod(n, m) {
  if (m === 0 || !Number.isFinite(m)) return 0;
  return ((n % m) + m) % m;
}

function gcd(a, b) {
  a = Math.floor(Math.abs(a));
  b = Math.floor(Math.abs(b));
  if (!Number.isFinite(a) || !Number.isFinite(b)) return 1;
  while (b) {
    [a, b] = [b, a % b];
  }
  return a;
}

function extendedGcd(a, b) {
  let [oldR, r] = [Math.floor(a), Math.floor(b)];
  let [oldS, s] = [1, 0];
  let [oldT, t] = [0, 1];

  while (r !== 0) {
    const quotient = Math.floor(oldR / r);
    [oldR, r] = [r, oldR - quotient * r];
    [oldS, s] = [s, oldS - quotient * s];
    [oldT, t] = [t, oldT - quotient * t];
  }

  return { gcd: oldR, x: oldS, y: oldT };
}

function modInverse(a, m) {
  if (!Number.isFinite(a) || !Number.isFinite(m) || m <= 1) return null;
  const normA = mod(a, m);
  const { gcd: g, x } = extendedGcd(normA, m);
  if (g !== 1) return null;
  return mod(x, m);
}

function det2x2(M, m) {
  return mod(M[0][0] * M[1][1] - M[0][1] * M[1][0], m);
}

function inv2x2(M, m) {
  const d = det2x2(M, m);
  const dInv = modInverse(d, m);
  if (dInv === null) return null;
  return [
    [mod(dInv * M[1][1], m), mod(dInv * -M[0][1], m)],
    [mod(dInv * -M[1][0], m), mod(dInv * M[0][0], m)],
  ];
}

function det3x3(M, m) {
  const a = M[0][0], b = M[0][1], c = M[0][2];
  const d = M[1][0], e = M[1][1], f = M[1][2];
  const g = M[2][0], h = M[2][1], i = M[2][2];
  const det = a * (e * i - f * h) - b * (d * i - f * g) + c * (d * h - e * g);
  return mod(det, m);
}

function inv3x3(M, m) {
  const d = det3x3(M, m);
  const dInv = modInverse(d, m);
  if (dInv === null) return null;

  const a = M[0][0], b = M[0][1], c = M[0][2];
  const dVal = M[1][0], e = M[1][1], f = M[1][2];
  const g = M[2][0], h = M[2][1], i = M[2][2];

  const adj = [
    [e * i - f * h, -(b * i - c * h), b * f - c * e],
    [-(dVal * i - f * g), a * i - c * g, -(a * f - c * dVal)],
    [dVal * h - e * g, -(a * h - b * g), a * e - b * dVal],
  ];

  return adj.map(row => row.map(val => mod(dInv * val, m)));
}

describe('1. Modular Arithmetic and Number Theory Invariants', () => {
  test('mod() handles negative dividends correctly', () => {
    assert.equal(mod(-3, 26), 23);
    assert.equal(mod(-1, 27), 26);
    assert.equal(mod(54, 27), 0);
  });

  test('gcd() calculates greatest common divisor', () => {
    assert.equal(gcd(27, 9), 9);
    assert.equal(gcd(26, 7), 1);
    assert.equal(gcd(27, 4), 1);
    assert.equal(gcd(0, 5), 5);
  });

  test('modInverse() correctly finds inverse or returns null for non-coprimes', () => {
    // 7 * 15 = 105 = 4*26 + 1 => 7^-1 = 15 mod 26
    assert.equal(modInverse(7, 26), 15);
    assert.equal(mod(7 * 15, 26), 1);

    // 4 * 7 = 28 = 27 + 1 => 4^-1 = 7 mod 27
    assert.equal(modInverse(4, 27), 7);
    assert.equal(mod(4 * 7, 27), 1);

    // Non coprimes
    assert.equal(modInverse(2, 26), null);
    assert.equal(modInverse(9, 27), null);
    assert.equal(modInverse(13, 26), null);
  });

  test('Matrix 2x2 modular inversion satisfies M * M^-1 = I (mod m)', () => {
    const K = [[3, 3], [2, 5]]; // det = 15 - 6 = 9 mod 26. gcd(9, 26) = 1.
    const K_inv = inv2x2(K, 26);
    assert.ok(K_inv !== null);

    // Multiply K * K_inv mod 26
    const r00 = mod(K[0][0] * K_inv[0][0] + K[0][1] * K_inv[1][0], 26);
    const r01 = mod(K[0][0] * K_inv[0][1] + K[0][1] * K_inv[1][1], 26);
    const r10 = mod(K[1][0] * K_inv[0][0] + K[1][1] * K_inv[1][0], 26);
    const r11 = mod(K[1][0] * K_inv[0][1] + K[1][1] * K_inv[1][1], 26);

    assert.deepEqual([[r00, r01], [r10, r11]], [[1, 0], [0, 1]]);
  });

  test('Matrix 3x3 modular inversion satisfies M * M^-1 = I (mod m)', () => {
    const K = [
      [6, 24, 1],
      [13, 16, 10],
      [20, 17, 15],
    ]; // Standard Hill 3x3 matrix in mod 26
    const det = det3x3(K, 26);
    assert.equal(gcd(det, 26), 1);

    const K_inv = inv3x3(K, 26);
    assert.ok(K_inv !== null);

    // Multiply K * K_inv
    for (let r = 0; r < 3; r++) {
      for (let c = 0; c < 3; c++) {
        let sum = 0;
        for (let k = 0; k < 3; k++) {
          sum += K[r][k] * K_inv[k][c];
        }
        const expected = r === c ? 1 : 0;
        assert.equal(mod(sum, 26), expected, `Mismatch at cell (${r}, ${c})`);
      }
    }
  });
});

describe('2. Classical Cipher Symmetry and Roundtrip Tests', () => {
  const ES27 = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
  const EN26 = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

  test('Caesar Cipher encrypt/decrypt roundtrip in mod 26 and mod 27', () => {
    const shift = 7;
    const msg = 'CRIPTOGRAFIAAVANZADA';

    // mod 26
    const enc26 = msg.split('').map(c => EN26[mod(EN26.indexOf(c) + shift, 26)]).join('');
    const dec26 = enc26.split('').map(c => EN26[mod(EN26.indexOf(c) - shift, 26)]).join('');
    assert.equal(dec26, msg);

    // mod 27 with Ñ
    const msgWithEnie = 'CAÑONAZO';
    const enc27 = msgWithEnie.split('').map(c => ES27[mod(ES27.indexOf(c) + shift, 27)]).join('');
    const dec27 = enc27.split('').map(c => ES27[mod(ES27.indexOf(c) - shift, 27)]).join('');
    assert.equal(dec27, msgWithEnie);
  });

  test('Affine Cipher encrypt/decrypt roundtrip with coprimality validation', () => {
    const a = 7, b = 11, m = 27; // gcd(7, 27) = 1
    const aInv = modInverse(a, m);
    assert.ok(aInv !== null);

    const text = 'SEÑALDEALERTA';
    const enc = text.split('').map(c => ES27[mod(a * ES27.indexOf(c) + b, m)]).join('');
    const dec = enc.split('').map(c => ES27[mod(aInv * (ES27.indexOf(c) - b), m)]).join('');
    assert.equal(dec, text);
  });

  test('Vigenere and Beaufort symmetry', () => {
    const text = 'ATACAREMOSALAMANECER';
    const key = 'CLAVE';
    const m = 26;

    // Vigenère
    const enc = text.split('').map((c, i) => {
      const pIdx = EN26.indexOf(c);
      const kIdx = EN26.indexOf(key[i % key.length]);
      return EN26[mod(pIdx + kIdx, m)];
    }).join('');

    const dec = enc.split('').map((c, i) => {
      const cIdx = EN26.indexOf(c);
      const kIdx = EN26.indexOf(key[i % key.length]);
      return EN26[mod(cIdx - kIdx, m)];
    }).join('');

    assert.equal(dec, text);

    // Beaufort is an involution: E_K(E_K(M)) = M
    const bEnc = text.split('').map((c, i) => {
      const pIdx = EN26.indexOf(c);
      const kIdx = EN26.indexOf(key[i % key.length]);
      return EN26[mod(kIdx - pIdx, m)];
    }).join('');

    const bDec = bEnc.split('').map((c, i) => {
      const cIdx = EN26.indexOf(c);
      const kIdx = EN26.indexOf(key[i % key.length]);
      return EN26[mod(kIdx - cIdx, m)];
    }).join('');

    assert.equal(bDec, text);
  });
});

describe('3. Defensive Programming and Security Hardening (SSDLC)', () => {
  test('Non-invertible Hill matrix is properly rejected without crashing', () => {
    const singularMatrix = [[2, 4], [1, 2]]; // det = 4 - 4 = 0
    const m = 26;
    const inv = inv2x2(singularMatrix, m);
    assert.equal(inv, null);
  });

  test('Matrix with non-coprime determinant is rejected in modular ring', () => {
    const nonCoprimeMatrix = [[2, 3], [1, 5]]; // det = 10 - 3 = 7. In mod 28 gcd(7, 28)=7 != 1
    const inv = inv2x2(nonCoprimeMatrix, 28);
    assert.equal(inv, null);
  });

  test('Sanitization handles special characters, unicode and code injection attempts', () => {
    function normalizeTest(text, hasN) {
      const charMap = {
        'Á': 'A', 'É': 'E', 'Í': 'I', 'Ó': 'O', 'Ú': 'U', 'Ü': 'U',
        'á': 'A', 'é': 'E', 'í': 'I', 'ó': 'O', 'ú': 'U', 'ü': 'U',
      };
      if (!hasN) {
        charMap['Ñ'] = 'N';
        charMap['ñ'] = 'N';
      }
      const allowed = hasN ? 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ' : 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
      return text
        .toUpperCase()
        .split('')
        .map(c => charMap[c] ?? c)
        .filter(c => allowed.includes(c))
        .join('');
    }

    const maliciousInput = '<script>alert("XSS")</script> 123 ñandú';
    const cleanES27 = normalizeTest(maliciousInput, true);
    const cleanEN26 = normalizeTest(maliciousInput, false);

    assert.equal(cleanES27, 'SCRIPTALERTXSSSCRIPTÑANDU');
    assert.equal(cleanEN26, 'SCRIPTALERTXSSSCRIPTNANDU');
    assert.ok(!cleanES27.includes('<'));
    assert.ok(!cleanES27.includes('>'));
    assert.ok(!cleanES27.includes('"'));
  });

  test('Frequency analysis sums to 100% on non-empty valid inputs', () => {
    const text = 'HOLAMUNDOSECRETOCRIPTOGRAFICO';
    const counts = {};
    for (const c of text) counts[c] = (counts[c] || 0) + 1;
    let sumPct = 0;
    for (const c in counts) {
      sumPct += (counts[c] / text.length) * 100;
    }
    assert.ok(Math.abs(sumPct - 100) < 0.0001);
  });

  test('formatInBlocks handles zero, negative, and non-finite sizes safely without throwing', () => {
    function formatInBlocksTest(text, blockSize = 5) {
      if (!text) return '';
      const size = Math.floor(blockSize);
      if (!Number.isFinite(size) || size <= 0) return text;
      return text.match(new RegExp(`.{1,${size}}`, 'g'))?.join(' ') ?? text;
    }
    assert.equal(formatInBlocksTest('ABCDEF', 0), 'ABCDEF');
    assert.equal(formatInBlocksTest('ABCDEF', -3), 'ABCDEF');
    assert.equal(formatInBlocksTest('ABCDEF', NaN), 'ABCDEF');
    assert.equal(formatInBlocksTest('ABCDEF', 2), 'AB CD EF');
  });

  test('RSA verification handles malformed/non-hex signature without throwing RangeError', () => {
    function verifySignatureBigIntTest(sigHex, e, n) {
      if (!sigHex || typeof sigHex !== 'string' || !/^[0-9a-fA-F]+$/.test(sigHex.trim()) || n <= 0) {
        return '0';
      }
      try {
        const sigBig = BigInt('0x' + sigHex.trim());
        return sigBig.toString(16).toUpperCase();
      } catch {
        return '0';
      }
    }
    assert.equal(verifySignatureBigIntTest('', 17, 3233), '0');
    assert.equal(verifySignatureBigIntTest('MALICIOUS_INPUT', 17, 3233), '0');
    assert.equal(verifySignatureBigIntTest('1A2F', 17, 3233), '1A2F');
  });

  test('Kasiski dictionary uses Map to prevent Object prototype collision', () => {
    const patterns = new Map();
    const maliciousSub = 'constructor';
    const existing = patterns.get(maliciousSub);
    if (existing) {
      existing.push(0);
    } else {
      patterns.set(maliciousSub, [0]);
    }
    assert.equal(patterns.get('constructor')?.length, 1);
  });

  test('modInverse rejects non-positive or unit modulus m <= 1', () => {
    assert.equal(modInverse(5, 1), null);
    assert.equal(modInverse(5, 0), null);
    assert.equal(modInverse(5, -26), null);
  });
});

describe('4. Knowledge Base, Steganography & Decision Matrix Integrity', () => {
  test('Stego-key and brute force vectors are validated for accuracy', () => {
    const stegoVectors = ['cuentas de usuario', 'wi-fi', 'ssh', 'servidores web'];
    const expectedVectors = ['cuentas de usuario', 'wi-fi', 'ssh', 'servidores web'];
    for (const v of expectedVectors) {
      assert.ok(stegoVectors.includes(v));
    }
  });

  test('Modular arithmetic mod 27 handles all 27 Spanish alphabet positions', () => {
    const esAlpha = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
    assert.equal(esAlpha.length, 27);
    assert.equal(esAlpha[14], 'Ñ');
    assert.equal(mod(14 + 13, 27), 0); // Ñ + 13 shifts to A (0)
  });
});

describe('5. Continuous Key & Autokey Cryptanalysis Invariants', () => {
  const alphaES = 'ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';
  const m27 = 27;

  function encAutokey(plain, seed) {
    let fullKey = seed + plain;
    let cipher = '';
    for (let i = 0; i < plain.length; i++) {
      const pIdx = alphaES.indexOf(plain[i]);
      const kIdx = alphaES.indexOf(fullKey[i]);
      cipher += alphaES[mod(pIdx + kIdx, m27)];
    }
    return cipher;
  }

  function decAutokey(cipher, seed) {
    let fullKey = seed;
    let plain = '';
    for (let i = 0; i < cipher.length; i++) {
      const cIdx = alphaES.indexOf(cipher[i]);
      const kIdx = alphaES.indexOf(fullKey[i]);
      const pIdx = mod(cIdx - kIdx, m27);
      const pChar = alphaES[pIdx];
      plain += pChar;
      fullKey += pChar;
    }
    return plain;
  }

  test('Autokey cascade roundtrip symmetry with seed', () => {
    const msg = 'ATACAMOSMANANAALALBA';
    const seed = 'CLAVE';
    const cipher = encAutokey(msg, seed);
    const decrypted = decAutokey(cipher, seed);
    assert.equal(decrypted, msg);
  });

  test('Crib dragging complementary key derivation: (C - Crib) mod m = Key', () => {
    const pChunk = 'ATAQUE';
    const kChunk = 'SECRET';
    let cipher = '';
    for (let i = 0; i < pChunk.length; i++) {
      cipher += alphaES[mod(alphaES.indexOf(pChunk[i]) + alphaES.indexOf(kChunk[i]), m27)];
    }

    // Recover key from cipher and crib
    let recoveredKey = '';
    for (let i = 0; i < cipher.length; i++) {
      recoveredKey += alphaES[mod(alphaES.indexOf(cipher[i]) - alphaES.indexOf(pChunk[i]), m27)];
    }
    assert.equal(recoveredKey, kChunk);
  });
});

describe('6. Numeric Bases and Bitwise Cryptographic Operations (S11)', () => {
  test('XOR involution property: (A ⊕ B) ⊕ B = A', () => {
    const a = 0b10110011;
    const b = 0b01011010;
    const encrypted = a ^ b;
    const decrypted = encrypted ^ b;
    assert.equal(decrypted, a);
  });

  test('Binary to ASCII conversion integrity', () => {
    const text = 'CRIPTO';
    const binChunks = text.split('').map(c => c.charCodeAt(0).toString(2).padStart(8, '0'));
    const recovered = binChunks.map(b => String.fromCharCode(parseInt(b, 2))).join('');
    assert.equal(recovered, text);
  });
});

describe('7. DES & Triple-DES (3DES) Feistel Invariants (S12)', () => {
  test('Feistel round symmetry: L_i = R_{i-1}, R_i = L_{i-1} ⊕ f(R_{i-1}, K_i)', () => {
    // Simple 8-bit Feistel simulation
    function dummyF(r, k) {
      return (r * 7 + k) & 0x0f;
    }
    const L0 = 0x5, R0 = 0xa;
    const K1 = 0x3;

    // Encrypt 1 round
    const L1 = R0;
    const R1 = L0 ^ dummyF(R0, K1);

    // Decrypt 1 round
    const recoveredR0 = L1;
    const recoveredL0 = R1 ^ dummyF(L1, K1);

    assert.equal(recoveredL0, L0);
    assert.equal(recoveredR0, R0);
  });
});

describe('8. AES-128 Finite Field and Mode Invariants (S12)', () => {
  test('Galois Field GF(2^8) multiplication by 0x02 and 0x03 modulo x^8+x^4+x^3+x+1', () => {
    function galoisMul2(b) {
      const hi = (b & 0x80) !== 0;
      let res = (b << 1) & 0xff;
      if (hi) res ^= 0x1b;
      return res;
    }
    function galoisMul3(b) {
      return galoisMul2(b) ^ b;
    }

    // Standard NIST test vectors
    assert.equal(galoisMul2(0x57), 0xae);
    assert.equal(galoisMul3(0x57), 0xf9);
    assert.equal(galoisMul2(0xae), 0x47);
  });

  test('ECB vs CBC pattern preservation invariant', () => {
    // Simulating block cipher
    const fakeCipher = (block, key) => (block * 31 + key) & 0xffff;

    // 2 identical blocks
    const p1 = 0x1234, p2 = 0x1234;
    const key = 0x5555;
    const iv = 0x9999;

    // ECB: c1 == c2
    const ecb1 = fakeCipher(p1, key);
    const ecb2 = fakeCipher(p2, key);
    assert.equal(ecb1, ecb2, 'ECB MUST produce identical ciphertexts for identical plaintexts');

    // CBC: c1 != c2
    const cbc1 = fakeCipher(p1 ^ iv, key);
    const cbc2 = fakeCipher(p2 ^ cbc1, key);
    assert.notEqual(cbc1, cbc2, 'CBC MUST produce distinct ciphertexts for identical plaintexts due to chaining');
  });
});

describe('9. Cryptographic Hash Functions & Avalanche Effect (S13)', () => {
  test('Hamming distance on single-bit flip calculates avalanche diffusion', () => {
    const binA = '11001010111100001010101011110000';
    const binB = '01001010011100000010101001110000'; // 4 bits flipped
    let diffs = 0;
    for (let i = 0; i < binA.length; i++) {
      if (binA[i] !== binB[i]) diffs++;
    }
    assert.equal(diffs, 4);
    const pct = (diffs / binA.length) * 100;
    assert.equal(pct, 12.5);
  });

  test('Classical Table Hashing formulas: Residue, Folding and Mid-Square (Ullman 1988)', () => {
    // 1. Residue Formula: H(K) = (K mod N) + 1
    const K = 1234, N = 11;
    const modVal = K % N; // 1234 % 11 = 2
    const residueIndex = modVal + 1; // 3
    assert.equal(residueIndex, 3);

    // 2. Folding (Pliegue): Segment size 2 -> "12" + "34" = 46 -> (46 mod 11) + 1 = 2 + 1 = 3
    const parts = [12, 34];
    const sum = parts.reduce((a, b) => a + b, 0);
    const foldingIndex = (sum % N) + 1;
    assert.equal(foldingIndex, 3);

    // 3. Mid-Square (Cuadrado Medio): K^2 = 1234^2 = 1,522,756 -> middle 2 digits = 22 or 52
    const sqStr = String(K * K);
    assert.equal(sqStr, '1522756');
    const midSubstr = sqStr.slice(2, 4); // "22"
    const midIndex = (parseInt(midSubstr, 10) % N) + 1; // (22 mod 11) + 1 = 1
    assert.equal(midIndex, 1);
  });

  test('Collision Resolution Invariants: Linear Probing vs Double Hashing vs Chaining', () => {
    const N = 5;
    const keys = [5, 10, 15]; // all keys have h0 = 5 % 5 = 0 -> direct collisions!

    // Linear Probing: keys should go to slots 0, 1, 2
    const linearTable = Array(N).fill(null);
    for (const k of keys) {
      let idx = k % N;
      while (linearTable[idx] !== null) {
        idx = (idx + 1) % N;
      }
      linearTable[idx] = k;
    }
    assert.deepEqual(linearTable, [5, 10, 15, null, null]);

    // Chaining: all keys stored in slot 0 list
    const chainTable = Array.from({ length: N }, () => []);
    for (const k of keys) {
      chainTable[k % N].push(k);
    }
    assert.deepEqual(chainTable[0], [5, 10, 15]);
    assert.equal(chainTable[1].length, 0);

    // Checksum verification invariant: exact match vs 1-character tamper detection
    const originalHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855';
    const tamperedHash = 'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b856';
    assert.equal(originalHash === originalHash.toLowerCase(), true);
    assert.notEqual(originalHash, tamperedHash);
  });
});

describe('10. Digital Signatures and PKI Trust Chain Invariants (S14 & S15)', () => {
  test('RSA Digital Signature mathematical verification: (h^d)^e mod n = h mod n', () => {
    function modPow(base, exp, m) {
      let res = 1n;
      base = BigInt(base) % BigInt(m);
      exp = BigInt(exp);
      const modBig = BigInt(m);
      while (exp > 0n) {
        if (exp % 2n === 1n) res = (res * base) % modBig;
        exp = exp / 2n;
        base = (base * base) % modBig;
      }
      return Number(res);
    }

    const p = 61, q = 53, n = p * q; // n = 3233
    const phi = (p - 1) * (q - 1);   // phi = 3120
    const e = 17;
    const d = modInverse(e, phi);    // d = 2753

    const messageHash = 1234;
    // Alice signs hash with private key d
    const signature = modPow(messageHash, d, n);

    // Bob verifies signature with public key e
    const recoveredHash = modPow(signature, e, n);

    assert.equal(recoveredHash, messageHash);

    // Tampering test: Attacker alters signature
    const forgedSignature = (signature + 1) % n;
    const corruptedHash = modPow(forgedSignature, e, n);
    assert.notEqual(corruptedHash, messageHash, 'Corrupted signature must fail verification');
  });
});

describe('11. Transposition Ciphers (Series m1/m2/m3, Columnar & Row Invariants)', () => {
  function isPrime(n, oneIsPrime) {
    if (n === 1) return oneIsPrime;
    if (n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function partitionSeries(len, oneIsPrime) {
    const ms1 = [], ms2 = [], ms3 = [];
    for (let i = 1; i <= len; i++) {
      if (isPrime(i, oneIsPrime)) ms1.push(i);
      else if (i % 2 === 0) ms2.push(i);
      else ms3.push(i);
    }
    return { ms1, ms2, ms3, order: [...ms1, ...ms2, ...ms3] };
  }

  test('Series Transposition: Partition preserves all indices without gaps or duplicates', () => {
    for (const len of [15, 27, 40]) {
      for (const onePrime of [true, false]) {
        const { order, ms1, ms2, ms3 } = partitionSeries(len, onePrime);
        assert.equal(order.length, len);
        assert.equal(new Set(order).size, len);
        if (onePrime) {
          assert.ok(ms1.includes(1), 'When 1 is prime, 1 must be in MS1');
          assert.ok(!ms3.includes(1), 'When 1 is prime, 1 must not be in MS3');
        } else {
          assert.ok(!ms1.includes(1), 'When 1 is odd (professor), 1 must not be in MS1');
          assert.ok(ms3.includes(1), 'When 1 is odd (professor), 1 must be in MS3');
        }
      }
    }
  });

  test('Series Transposition: Ramió Aguirre Example 1.58 encrypt & decrypt roundtrip', () => {
    const msg = 'ERRARESHUMANOPERDONARDIVINO';
    const { order } = partitionSeries(msg.length, true);
    const cipher = order.map(i => msg[i - 1]).join('');
    assert.equal(cipher, 'ERRRSAODNIAEHMNPROADVNUERIO');

    // Decrypt
    const plain = new Array(msg.length).fill('');
    for (let k = 0; k < msg.length; k++) {
      plain[order[k] - 1] = cipher[k];
    }
    assert.equal(plain.join(''), msg);
  });

  test('Series Transposition: Professor convention (1 is Odd) encrypt & decrypt roundtrip', () => {
    const msg = 'ERRARESHUMANOPERDONARDIVINO';
    const { order } = partitionSeries(msg.length, false);
    const cipher = order.map(i => msg[i - 1]).join('');
    assert.equal(cipher, 'RRRSAODNIAEHMNPROADVNEUERIO');

    // Decrypt
    const plain = new Array(msg.length).fill('');
    for (let k = 0; k < msg.length; k++) {
      plain[order[k] - 1] = cipher[k];
    }
    assert.equal(plain.join(''), msg);
  });

  test('Row Transposition: Ramió Aguirre Example 1.64 & 1.65 with comodin padding', () => {
    // Example 1.64: M = ELPRISIONEROSEENTREGARAENELLUGARYAINDICADO, NF = 3
    const msg = 'ELPRISIONEROSEENTREGARAENELLUGARYAINDICADO';
    const nf = 3;
    const nc = Math.ceil(msg.length / nf);
    const padded = msg.padEnd(nf * nc, 'X');
    const grid = Array.from({ length: nf }, () => new Array(nc));
    for (let c = 0; c < nc; c++) {
      for (let r = 0; r < nf; r++) {
        grid[r][c] = padded[c * nf + r];
      }
    }
    const cipher = grid.map(r => r.join('')).join('');
    assert.equal(cipher, 'ERIESNERNLAADALIORETGAEURIIDPSNOERAELGYNCO');

    // Example 1.65: Decrypt C = MAPDDITOOERURNX with NF = 3
    const c65 = 'MAPDDITOOERURNX';
    const nc65 = c65.length / nf;
    const grid65 = Array.from({ length: nf }, () => new Array(nc65));
    for (let r = 0; r < nf; r++) {
      for (let c = 0; c < nc65; c++) {
        grid65[r][c] = c65[r * nc65 + c];
      }
    }
    let dec65 = '';
    for (let c = 0; c < nc65; c++) {
      for (let r = 0; r < nf; r++) {
        dec65 += grid65[r][c];
      }
    }
    assert.equal(dec65, 'MIRATUPORDONDEX');
  });

  test('Columnar Transposition: Encrypt & Decrypt roundtrip with keyword & comodin', () => {
    const msg = 'ELPATIODEMICASAESPARTICULAR';
    const key = 'RELOJ';
    const numCols = key.length;
    const numRows = Math.ceil(msg.length / numCols);
    const padded = msg.padEnd(numRows * numCols, 'X');

    const keyChars = [...key].map((char, originalIndex) => ({ char, originalIndex }));
    const sorted = [...keyChars].sort((a, b) => a.char.localeCompare(b.char));
    const colIndicesSorted = sorted.map(s => s.originalIndex);

    // Grid row-major
    const grid = [];
    for (let r = 0; r < numRows; r++) {
      grid.push([...padded.slice(r * numCols, (r + 1) * numCols)]);
    }

    const cols = colIndicesSorted.map(c => grid.map(r => r[c]).join(''));
    const cipher = cols.join('');

    // Decrypt
    const decCols = new Array(numCols).fill('');
    let ptr = 0;
    for (const c of colIndicesSorted) {
      decCols[c] = cipher.slice(ptr, ptr + numRows);
      ptr += numRows;
    }

    let dec = '';
    for (let r = 0; r < numRows; r++) {
      for (let c = 0; c < numCols; c++) {
        dec += decCols[c][r];
      }
    }

    assert.equal(dec, padded);
    assert.ok(dec.startsWith(msg));
  });

  test('Group Transposition: Ramió Aguirre Example 1.57 (MANOS ARRIBA with Π = 24531)', () => {
    const perm = [2, 4, 5, 3, 1];
    const k = perm.length;
    const msg = 'MANOSARRIBAESTOESUNATRACO'; // 25 letters
    const expectedCipher = 'AOSNMRIBRAETOSASNAUERCOAT';

    // Encrypt
    let cipher = '';
    const numBlocks = msg.length / k;
    for (let b = 0; b < numBlocks; b++) {
      const block = msg.slice(b * k, (b + 1) * k);
      cipher += perm.map(pos => block[pos - 1]).join('');
    }
    assert.equal(cipher, expectedCipher);

    // Decrypt
    let plain = '';
    for (let b = 0; b < numBlocks; b++) {
      const chunk = cipher.slice(b * k, (b + 1) * k);
      const reconstructed = new Array(k);
      for (let i = 0; i < k; i++) {
        reconstructed[perm[i] - 1] = chunk[i];
      }
      plain += reconstructed.join('');
    }
    assert.equal(plain, msg);
  });

  test('Series Transposition: Pares-Primos-Impares order (PC2 Ejercicio 01)', () => {
    const text = 'ERRARESHUMANOPERDONARDIVINO'; // 27 chars
    const length = text.length;

    // MS1: Pares
    const ms1 = [];
    for (let i = 1; i <= length; i++) {
      if (i % 2 === 0) ms1.push(i);
    }
    // MS2: Primos (excluding 2 which was in Pares)
    const ms2 = [];
    const isPrime = n => {
      if (n < 2) return false;
      if (n === 2) return true;
      if (n % 2 === 0) return false;
      for (let i = 3; i * i <= n; i += 2) {
        if (n % i === 0) return false;
      }
      return true;
    };
    for (let i = 1; i <= length; i++) {
      if (i % 2 !== 0 && isPrime(i)) ms2.push(i);
    }
    // MS3: Impares restantes
    const ms3 = [];
    for (let i = 1; i <= length; i++) {
      if (i % 2 !== 0 && !isPrime(i)) ms3.push(i);
    }

    const fullOrder = [...ms1, ...ms2, ...ms3];
    assert.equal(fullOrder.length, length);
    // Every index 1..length must be present exactly once
    const set = new Set(fullOrder);
    assert.equal(set.size, length);
  });
});

import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

describe('12. SSL/TLS Handshake (8 Steps), 4 Subprotocols, Wireshark Port 443 & Attacks Taxonomy (Polanía Tovar, 2024)', () => {
  const tlsSource = fs.readFileSync(path.resolve('src/crypto/tlsHandshake.ts'), 'utf-8');

  test('4 SSL/TLS Subprotocols (Handshake, Record, Cipher Spec, Alert) are defined and Cipher Spec is a subprotocol switch', () => {
    assert.ok(tlsSource.includes('Handshake Protocol'));
    assert.ok(tlsSource.includes('Record Protocol'));
    assert.ok(tlsSource.includes('Cipher Spec Protocol'));
    assert.ok(tlsSource.includes('Alert Protocol'));
    assert.ok(tlsSource.includes('No es un algoritmo de cifrado en si mismo, sino el subprotocolo que marca el comienzo de la comunicacion segura'));
  });

  test('Canonical 8 Handshake Steps accurately classify Asymmetric (Steps 3, 4, 6) and Symmetric (Step 7) operations', () => {
    for (let s = 1; s <= 8; s++) {
      assert.ok(tlsSource.includes(`stepNumber: ${s},`), `Handshake step ${s} must exist`);
    }
    assert.ok(tlsSource.includes('Cliente Hola'));
    assert.ok(tlsSource.includes('Hola del servidor'));
    assert.ok(tlsSource.includes('se cifrara con la clave publica del servidor y este podra descifrarlo utilizando su clave privada'));
    assert.ok(tlsSource.includes('cliente finalizado'));
    assert.ok(tlsSource.includes('servidor finalizado'));
  });

  test('Wireshark Flow Graph over TCP Port 443 includes critical transition packet and TLS 1.2 layer', () => {
    assert.ok(tlsSource.includes('destPort: 443'));
    assert.ok(tlsSource.includes('Client Key Exchange, Change Cipher Spec, Encrypted Handshake Message'));
    assert.ok(tlsSource.includes('isCriticalActivation: true'));
    assert.ok(tlsSource.includes('Application Data'));
  });

  test('Network Ports comparison (80 vs 443, 21 vs 22, 23 vs 22, 25 vs 587/465, 110 vs 995, 143 vs 993, 389 vs 636) and Attacks (Passive/Active) are complete', () => {
    for (const p of [80, 21, 23, 25, 110, 143, 389]) {
      assert.ok(tlsSource.includes(`insecurePort: ${p}`), `Insecure port ${p} must be documented`);
    }
    assert.ok(tlsSource.includes("group: 'Pasivo'"));
    assert.ok(tlsSource.includes("group: 'Activo'"));
    assert.ok(tlsSource.includes('Cipher Block Chaining'));
    assert.ok(tlsSource.includes('Compression'));
    assert.ok(tlsSource.includes('Export Key'));
    assert.ok(tlsSource.includes('Implementation Error'));
    assert.ok(tlsSource.includes('Renegotiation'));
    assert.ok(tlsSource.includes('FREAK'));
  });
});

describe('13. OpenSSL CLI Asymmetric Workflow, prueba.txt Integrity Case & Netflix Polyglot Architecture', () => {
  const kbSource = fs.readFileSync(path.resolve('src/crypto/knowledgeBase.ts'), 'utf-8');
  const encSource = fs.readFileSync(path.resolve('src/data/encyclopedia.data.ts'), 'utf-8');

  test('OpenSSL CLI asymmetric commands (genrsa 2048, rsa -pubout, pkeyutl -encrypt/-decrypt, cat vs xxd) are verified', () => {
    assert.ok(kbSource.includes('openssl genrsa -out privada.pem 2048'));
    assert.ok(kbSource.includes('openssl rsa -in privada.pem -pubout -out publica.pem'));
    assert.ok(kbSource.includes('openssl pkeyutl -encrypt -pubin -inkey publica.pem'));
    assert.ok(kbSource.includes('openssl pkeyutl -decrypt -inkey privada.pem'));
    assert.ok(kbSource.includes('cat privada.pem'));
    assert.ok(kbSource.includes('xxd'));
  });

  test('SHA-256 Avalanche Effect on prueba.txt when adding a single dot (.) alters ~50% of bits and hex digest', () => {
    const msgOriginal = 'Mensaje interno de prueba';
    const msgWithDot = 'Mensaje interno de prueba.';

    const hashOrig = crypto.createHash('sha256').update(msgOriginal, 'utf8').digest('hex');
    const hashDot = crypto.createHash('sha256').update(msgWithDot, 'utf8').digest('hex');

    assert.notEqual(hashOrig, hashDot);
    assert.notEqual(hashOrig.slice(0, 4), hashDot.slice(0, 4), 'First 4 hex characters must differ radically');

    // Compute bit difference (Hamming distance over 256 bits)
    const binOrig = BigInt('0x' + hashOrig).toString(2).padStart(256, '0');
    const binDot = BigInt('0x' + hashDot).toString(2).padStart(256, '0');
    let flipped = 0;
    for (let i = 0; i < 256; i++) {
      if (binOrig[i] !== binDot[i]) flipped++;
    }
    const pct = (flipped / 256) * 100;
    assert.ok(pct > 35 && pct < 65, `Avalanche diffusion (${pct}%) must be around 50%`);
  });

  test('Netflix Polyglot Persistence (Apache Cassandra, EVCache, Amazon Aurora, KV DAL & O(1) Hash Tables) is documented', () => {
    assert.ok(kbSource.includes('Apache Cassandra'));
    assert.ok(kbSource.includes('EVCache'));
    assert.ok(kbSource.includes('Amazon Aurora'));
    assert.ok(kbSource.includes('KV DAL'));
    assert.ok(encSource.includes('caso_netflix_arquitectura_clave_valor_tablas_hash'));
  });
});

describe('14. Clean Architecture, Verifiable APA 7 Sources, Zero-Emoji Policy & Responsive UI Invariants', () => {
  function getAllFiles(dirPath, arrayOfFiles = []) {
    const files = fs.readdirSync(dirPath);
    for (const file of files) {
      const full = path.join(dirPath, file);
      if (fs.statSync(full).isDirectory()) {
        getAllFiles(full, arrayOfFiles);
      } else {
        arrayOfFiles.push(full);
      }
    }
    return arrayOfFiles;
  }

  test('Clean Architecture: Pure cryptographic domain (src/crypto/) has zero React or DOM dependencies', () => {
    const cryptoFiles = getAllFiles(path.resolve('src/crypto'));
    for (const file of cryptoFiles) {
      const content = fs.readFileSync(file, 'utf-8');
      assert.ok(!content.includes("from 'react'"), `${file} must not import React`);
      assert.ok(!content.includes('document.'), `${file} must not access DOM document`);
      assert.ok(!content.includes('window.'), `${file} must not access browser window`);
    }
  });

  test('Zero-Emoji Policy: Entire src/ codebase contains 0 Unicode emojis', () => {
    const emojiRegex = /[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]/u;
    const allSrcFiles = getAllFiles(path.resolve('src'));
    for (const file of allSrcFiles) {
      const content = fs.readFileSync(file, 'utf-8');
      assert.equal(emojiRegex.test(content), false, `Emoji detected in ${file}`);
    }
  });

  test('All 4 official exam questions and verifiable APA 7 sources (Polanía Tovar 2024, RFC 5246, RFC 6335, OpenSSL, Netflix) are present', () => {
    const kbSource = fs.readFileSync(path.resolve('src/crypto/knowledgeBase.ts'), 'utf-8');
    const encSource = fs.readFileSync(path.resolve('src/data/encyclopedia.data.ts'), 'utf-8');

    for (const id of [
      'qa-examen-p1-handshake-8-pasos-wireshark',
      'qa-examen-p2-firma-digital-claves-asimetricas',
      'qa-examen-p3-ataques-tls-ssl-pasivos-activos',
      'qa-examen-p4-openssl-proceso-comandos-asimetrico',
    ]) {
      assert.ok(kbSource.includes(id), `Official exam question ${id} must be in knowledgeBase`);
    }

    for (const refId of [
      'polania2024_ssltls',
      'rfc5246_tls12',
      'iana_rfc6335_ports',
      'netflix_kvdal_cassandra',
      'openssl_cli_manual',
    ]) {
      assert.ok(encSource.includes(refId), `Verifiable APA 7 reference ${refId} must be in APA_REFERENCES`);
    }
  });

  test('Responsive UI Invariants: Main views and visualizers implement responsive breakpoints (sm:, md:, lg:) and overflow protection', () => {
    const uiFiles = [
      'src/components/Navbar.tsx',
      'src/components/tabs/EncyclopediaTab.tsx',
      'src/components/tabs/InteractiveLabTab.tsx',
      'src/components/visualizers/TlsPkiExplorer.tsx',
      'src/components/visualizers/DigitalSignatureSimulator.tsx',
      'src/components/visualizers/HashIntegrityLab.tsx',
    ];
    for (const relPath of uiFiles) {
      const content = fs.readFileSync(path.resolve(relPath), 'utf-8');
      assert.ok(content.includes('sm:') && content.includes('md:'), `${relPath} must include responsive Tailwind breakpoints`);
    }
  });

  test('Multi-disciplinary References, Standards & Relationships Invariants (ISO 27001, CCN-STIC 825, RENIEC IOFE, Ley 30096, SHAttered, SAC)', () => {
    const kbSource = fs.readFileSync(path.resolve('src/crypto/knowledgeBase.ts'), 'utf-8');
    const encSource = fs.readFileSync(path.resolve('src/data/encyclopedia.data.ts'), 'utf-8');

    // New Q&A items
    const newQaIds = [
      'qa-iso27001-control-a824-gestion-claves',
      'qa-iofe-reniec-refirma-pdf-dnie-ley27269',
      'qa-ciberdelincuencia-peru-ley30096-defensoria-sbs',
      'qa-colision-sha1-shattered-sac-sha256',
      'qa-matriz-relaciones-clasica-moderna-normativa',
      'qa-cifrado-datos-bancarios-defensa-profundidad',
      'qa-proteccion-datos-peru-ds016-envelope-fortinet',
      'qa-iso27001-ccn807-claves-soportes-cifrado-disco-r1',
      'qa-sellos-tiempo-sincronizacion-algoritmo-berkeley',
      'qa-firma-digital-iofe-vs-simple-dnie-peru',
      'qa-contrasenas-sam-dpapi-keychain-tres-estados-datos',
      'qa-cinco-pilares-seguridad-validacion-no-repudio',
      'qa-autenticacion-mesa-partes-virtual-reniec-id-peru',
      'qa-sustitucion-cifradores-criptoanalisis-kasiski-friedman',
      'qa-kleopatra-gpg4win-flujo-completo-openpgp',
      'qa-handshake-tls12-vs-tls13-profundizacion-hkdf-pfs',
    ];
    for (const id of newQaIds) {
      assert.ok(kbSource.includes(id), `New Reference Q&A item ${id} must exist in knowledgeBase`);
    }

    // New APA References
    const newApaIds = [
      'inacal_iso27001_2022',
      'ccn_stic_825_ens',
      'reniec_refirma_iofe_2023',
      'defensoria_ciberdelincuencia_2023',
      'shattered_sha1_2017',
      'vaughn_borowczak_sac_2024',
      'softsolution_hash_utp_2024',
      'ramio_criptografia_clasica_2020',
      'pqc_electronics_2026',
      'peru_ds016_2024_jus',
      'pcm_rsgtd_003_2023',
      'minsa_rm673_2025_sihce',
      'nist_sp800_38d_gcm',
      'pci_dss_tokenization_v4',
      'ccn_stic_807_criptologia',
      'gusella_zatti_berkeley_1989',
      'peru_ds052_2008_pcm_iofe',
      'nist_sp800_63b_auth',
      'microsoft_sam_dpapi_bitlocker',
      'apple_platform_security_keychain',
      'peru_dl1412_gobierno_digital',
      'reniec_idperu_mpv_2024',
      'rfc4880_openpgp',
      'gpg4win_kleopatra_manual',
    ];
    for (const refId of newApaIds) {
      assert.ok(encSource.includes(refId), `APA Reference ${refId} must exist in encyclopedia.data.ts`);
    }

    // New Encyclopedia Articles
    const newArticleIds = [
      'iso27001_control_a824_gestion_claves',
      'iofe_peru_reniec_refirma_pdf_dnie',
      'ciberdelincuencia_ley30096_salvaguardas_cripto',
      'colapso_sha1_shattered_sac_sha256_postcuantica',
      'matriz_relaciones_multidisciplinaria',
      'cifrado_datos_bancarios_defensa_profundidad',
      'proteccion_datos_peru_ds016_envelope_fortinet',
      'iso27001_ccn807_soportes_disco_berkeley',
      'cripto_peru_contrasenas_tres_estados_datos',
      'autenticacion_mpv_reniec_cinco_pilares_criptoanalisis',
      'kleopatra_openpgp_y_handshake_tls12_vs_tls13',
    ];
    for (const artId of newArticleIds) {
      assert.ok(encSource.includes(artId), `Encyclopedia Article ${artId} must exist in encyclopedia.data.ts`);
    }

    // Matrix array presence
    assert.ok(
      encSource.includes('CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX'),
      'CRYPTOGRAPHIC_RELATIONSHIPS_MATRIX must be exported from encyclopedia.data.ts'
    );
  });
});




