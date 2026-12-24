// node worker/make-logins.mjs <out-folder> "<email>|<name>[|<password>]" ...  (no password given: a strong random one)
// Makes a strong random password for each editor. Writes two files into <out-folder> (keep it out of git):
//   admin-logins.txt  the emails and passwords, to hand to each person
//   users.json        the USERS secret for the admin server (salted hashes only)
// Nothing is printed, so no password lands in a terminal log.
import { webcrypto as crypto } from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import { SITE_URL } from '../site-url.mjs';

const [out, ...people] = process.argv.slice(2);
if (!out || !people.length) { console.error('usage: node worker/make-logins.mjs <out-folder> "<email>|<name>" ...'); process.exit(1); }
const b64url = b => Buffer.from(b).toString('base64url');
const ABC = 'abcdefghijkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // no 0/O, 1/l/I look-alikes
const pick = n => [...crypto.getRandomValues(new Uint8Array(n))].map(x => ABC[x % ABC.length]).join('');
const users = [], lines = ['SAI Properties website admin: ' + SITE_URL + 'SM-ADMIN/', ''];
for (const p of people) {
  const [email, name, given] = p.split('|').map(s => s.trim());
  if (given && given.length < 10) { console.error('A password needs at least 10 characters.'); process.exit(1); }
  const password = given || `${pick(4)}-${pick(4)}-${pick(4)}-${pick(4)}`;
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const hash = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt, iterations: 100000 }, key, 256);
  users.push({ email: email.toLowerCase(), name, salt: b64url(salt), hash: b64url(hash) });
  lines.push(`${name}\n  Email:    ${email.toLowerCase()}\n  Password: ${password}\n`);
}
fs.mkdirSync(out, { recursive: true });
fs.writeFileSync(path.join(out, 'users.json'), JSON.stringify(users));
fs.writeFileSync(path.join(out, 'admin-logins.txt'), lines.join('\n'));
console.log(`made ${users.length} logins in ${out} (admin-logins.txt, users.json)`);
