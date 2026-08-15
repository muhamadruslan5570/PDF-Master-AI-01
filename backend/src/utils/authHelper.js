// Enkripsi Password (SHA-256)
export async function hashPassword(password) {
  const msgUint8 = new TextEncoder().encode(password);
  const hashBuffer = await crypto.subtle.digest('SHA-256', msgUint8);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// Generate Simple JWT / Secure Session Token
export function createToken(user) {
  const payload = {
    id: user.id || Date.now(),
    email: user.email,
    name: user.name,
    role: user.role || 'free',
    exp: Math.floor(Date.now() / 1000) + (86400 * 7) // Berlaku 7 hari
  };
  return 'cf_jwt_' + btoa(JSON.stringify(payload));
}
