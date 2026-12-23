// node worker/add-user.mjs <email> "<name>" : asks for a password (typed, not shown in any file) and prints the
// line to add to the USERS secret. Only the salted hash is kept; nobody can read the password back.
import { webcrypto as crypto } from 'node:crypto';
import readline from 'node:readline';

const [email, name] = process.argv.slice(2);
if (!email || !name) { console.error('usage: node worker/add-user.mjs <email> "<name>"'); process.exit(1); }
const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
const password = await new Promise(r => rl.question('Password (at least 10 characters): ', a => { rl.close(); r(a); }));
if (password.length < 10) { console.error('Too short: use at least 10 characters.'); process.exit(1); }
const b64url = b => Buffer.from(b).toString('base64url');
const salt = crypto.getRandomValues(new Uint8Array(16));
const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
const hash = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
console.log(JSON.stringify({ email: email.toLowerCase(), name, salt: b64url(salt), hash: b64url(hash) }));
