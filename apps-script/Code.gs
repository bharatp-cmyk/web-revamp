/**
 * Website forms (contact, assessment request, quick feedback) -> Google Sheet, plus an email.
 * Paste into Extensions > Apps Script of the Google Sheet, run setup() once, then Deploy > New deployment > Web app.
 */
const SHEET_CONTACT = 'Contact', SHEET_SETTINGS = 'Settings';

function setup() {
  const ss = SpreadsheetApp.getActive();
  const make = (name, headers) => { let s = ss.getSheetByName(name); if (!s) s = ss.insertSheet(name); if (s.getLastRow() === 0) s.appendRow(headers); };
  make(SHEET_CONTACT, ['Received', 'Name', 'Email', 'Organisation', 'Phone', 'Topics', 'Message', 'Page', 'Region']);
  make(SHEET_SETTINGS, ['Setting', 'Value', 'Notes']);
  const st = ss.getSheetByName(SHEET_SETTINGS);
  if (st.getLastRow() === 1) {
    st.appendRow(['notify_default', Session.getActiveUser().getEmail(), 'Who gets contact form emails (comma-separated)']);
    st.appendRow(['notify_Building a team', '', 'Optional: email for this topic']);
    st.appendRow(['notify_Solving a business problem', '', 'Optional: email for this topic']);
    st.appendRow(['notify_Running a public programme', '', 'Optional: email for this topic']);
    st.appendRow(['notify_feedback', Session.getActiveUser().getEmail(), 'Who hears about quick feedback (leave empty for none)']);
  }
}

function setting_(key) {
  const rows = SpreadsheetApp.getActive().getSheetByName(SHEET_SETTINGS).getDataRange().getValues();
  const r = rows.find((x) => x[0] === key); return r ? String(r[1]).trim() : '';
}

function doPost(e) {
  try {
    const d = JSON.parse(e.postData.contents || '{}');
    if (d.website) return json_({ ok: true }); // spam trap
    const clean = (v, n) => String(v || '').slice(0, n || 5000);
    if (d.type === 'contact') return contact_(d, clean);
    if (d.type === 'feedback') return feedback_(d, clean);
    return json_({ ok: false, error: 'unknown type' });
  } catch (err) { return json_({ ok: false, error: String(err) }); }
}

function contact_(d, c) {
  const topics = (d.topics || []).join(', ');
  SpreadsheetApp.getActive().getSheetByName(SHEET_CONTACT).appendRow([new Date(), c(d.name, 200), c(d.email, 200), c(d.organisation, 200), c(d.phone, 40), topics, c(d.message), c(d.page, 300), c(d.region, 10)]);
  const to = [setting_('notify_default'), ...(d.topics || []).map((t) => setting_('notify_' + t))].filter(Boolean).join(',');
  if (to) MailApp.sendEmail({ to, replyTo: c(d.email, 200), subject: `Website enquiry: ${topics || 'General'} · ${c(d.name, 100)}`,
    body: `Name: ${c(d.name)}\nEmail: ${c(d.email)}\nOrganisation: ${c(d.organisation)}\nPhone: ${c(d.phone)}\nTopics: ${topics}\nRegion: ${c(d.region)}\nPage: ${c(d.page)}\n\n${c(d.message)}` });
  return json_({ ok: true });
}

// Quick feedback from the "Feedback" tab on every page. Creates the Feedback tab on first use.
function feedback_(d, c) {
  const ss = SpreadsheetApp.getActive();
  let sh = ss.getSheetByName('Feedback');
  if (!sh) { sh = ss.insertSheet('Feedback'); sh.appendRow(['Received', 'Rating (1-5)', 'Comment', 'Email', 'Page', 'Screen']); }
  sh.appendRow([new Date(), c(d.rating, 2), c(d.comment, 3000), c(d.email, 200), c(d.page, 300), c(d.screen, 20)]);
  const to = setting_('notify_feedback');
  if (to) MailApp.sendEmail({ to, subject: `Website feedback${d.rating ? ' · ' + c(d.rating, 2) + '/5' : ''} · ${c(d.page, 100)}`,
    body: `Rating: ${c(d.rating) || '-'}\nPage: ${c(d.page)}\nScreen: ${c(d.screen)}\nEmail: ${c(d.email) || '-'}\n\n${c(d.comment)}` });
  return json_({ ok: true });
}

function json_(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
