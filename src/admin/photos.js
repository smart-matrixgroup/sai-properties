// A chosen photo becomes a WebP (JPEG where the browser cannot make WebP) at the width the page uses, before upload.
const slug = s => String(s || 'photo').toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 32) || 'photo';
const toData = blob => new Promise((ok, no) => { const r = new FileReader(); r.onload = () => ok(String(r.result)); r.onerror = no; r.readAsDataURL(blob); });

export async function makePhoto(file, width, name) {
  if (!/^image\//.test(file.type)) throw new Error('Choose a photo (JPG, PNG or WebP).');
  let bmp;
  try { bmp = await createImageBitmap(file); } catch { throw new Error('This photo could not be opened. Try a JPG or PNG.'); }
  if (bmp.width < 480) throw new Error(`This photo is only ${bmp.width} pixels wide. Choose one at least 480 wide so it stays sharp.`);
  const scale = Math.min(1, width / bmp.width), w = Math.round(bmp.width * scale), h = Math.round(bmp.height * scale);
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  c.getContext('2d').drawImage(bmp, 0, 0, w, h);
  const shot = (type, q) => new Promise(r => c.toBlob(r, type, q));
  let blob = await shot('image/webp', 0.82), ext = 'webp';
  if (!blob || blob.type !== 'image/webp') { blob = await shot('image/jpeg', 0.85); ext = 'jpg'; }
  if (blob.size > 2.8 * 1024 * 1024) blob = await shot(ext === 'webp' ? 'image/webp' : 'image/jpeg', 0.7);
  const rand = Math.random().toString(36).slice(2, 8);
  return { path: `assets/img/cms/${slug(name)}-${rand}-${w}.${ext}`, data: await toData(blob), url: URL.createObjectURL(blob) };
}

export const dataToUrl = data => { const [head, b64] = data.split(','); const bin = atob(b64); const a = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) a[i] = bin.charCodeAt(i); return URL.createObjectURL(new Blob([a], { type: head.slice(5, head.indexOf(';')) })); };
