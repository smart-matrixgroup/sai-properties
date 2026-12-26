/*
 * SAI Properties website: sends every contact form message to the client's inbox and keeps a copy in a Google Sheet.
 * It runs in the Google account that deploys it (the company Gmail). The client does not have to accept anything.
 *
 * First time:  run setup   -> allow the permissions; it makes the Sheet and sends a test mail to YOUR account
 *              Deploy > New deployment > Web app > Execute as: Me, Who has access: Anyone -> copy the /exec link
 * When tested: run goLive  -> from now on the messages go to the client
 * To go back:  run testMode -> the messages come to your own account again
 */
const CLIENT = 'saipropertiesfzllc@gmail.com';
const NAME = 'SAI Properties website';
const MAX_PER_DAY = 80;    // stays under Gmail's daily limit
const MAX_PER_SENDER = 5;  // from one email address in an hour

const props = () => PropertiesService.getScriptProperties();
const me = () => Session.getEffectiveUser().getEmail();
const inbox = () => (props().getProperty('live') === 'yes' ? CLIENT : me());

function setup() {
  if (!props().getProperty('sheet')) {
    const book = SpreadsheetApp.create('SAI Properties website enquiries');
    book.getSheets()[0].appendRow(['Date', 'Name', 'Email', 'Phone', 'Interested in', 'Message', 'Page', 'Mail']);
    props().setProperty('sheet', book.getId());
  }
  MailApp.sendEmail({ to: me(), name: NAME, subject: 'Test: the website mail script works', body: 'The script can send mail. Next: Deploy > New deployment > Web app.' });
  Logger.log('Enquiries sheet: ' + SpreadsheetApp.openById(props().getProperty('sheet')).getUrl());
  Logger.log('Messages now go to: ' + inbox());
}
function goLive() { props().setProperty('live', 'yes'); Logger.log('Messages now go to: ' + inbox()); }
function testMode() { props().deleteProperty('live'); Logger.log('Messages now go to: ' + inbox()); }

// opening the /exec link in a browser shows that it is running
function doGet() { return reply({ success: true, message: 'The mail script is running.' }); }

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents);
    const line = (v, n) => String(v || '').replace(/[\r\n\t]+/g, ' ').trim().slice(0, n);
    const m = { name: line(d.name, 100), email: line(d.email, 120), phone: line(d.phone, 40), interest: line(d.interest, 60), page: line(d.page, 200), message: String(d.message || '').trim().slice(0, 5000) };
    if (m.name.length < 2 || m.message.length < 3 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(m.email)) return reply({ success: false, message: 'A field is missing.' });
    if (tooMany(m.email)) return reply({ success: false, message: 'Too many messages.' });

    let sent = 'sent', error = '';
    try {
      MailApp.sendEmail({
        to: inbox(), replyTo: m.email, name: NAME, subject: 'Property enquiry from ' + m.name,
        body: `New enquiry from your website.\n\nName: ${m.name}\nEmail: ${m.email}\nPhone: ${m.phone || 'Not given'}\nInterested in: ${m.interest || 'Not given'}\n\n${m.message}\n\nPress Reply to answer ${m.name} directly.\n${m.page}`
      });
    } catch (x) { sent = 'NOT SENT'; error = String(x); }
    save(m, sent);
    return reply(sent === 'sent' ? { success: true } : { success: false, message: error });
  } catch (x) { return reply({ success: false, message: String(x) }); }
}

function tooMany(email) {
  const lock = LockService.getScriptLock(); lock.waitLock(8000);
  try {
    const c = CacheService.getScriptCache(), who = 'from:' + email.toLowerCase(), n = +(c.get(who) || 0);
    const day = 'day:' + Utilities.formatDate(new Date(), 'Asia/Dubai', 'yyyy-MM-dd'), [d0, k0] = (props().getProperty('count') || '|0').split('|'), k = d0 === day ? +k0 : 0;
    if (n >= MAX_PER_SENDER || k >= MAX_PER_DAY) return true;
    c.put(who, String(n + 1), 3600); props().setProperty('count', day + '|' + (k + 1));
    return false;
  } finally { lock.releaseLock(); }
}

// a problem with the Sheet never stops the mail
function save(m, sent) {
  try {
    const id = props().getProperty('sheet'); if (!id) return;
    const safe = v => (/^[=+\-@]/.test(v) ? "'" + v : v); // text stays text, never a formula
    SpreadsheetApp.openById(id).getSheets()[0].appendRow([new Date(), m.name, m.email, m.phone, m.interest, m.message, m.page, sent].map(v => (typeof v === 'string' ? safe(v) : v)));
  } catch (x) { console.error('Sheet: ' + x); }
}

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
