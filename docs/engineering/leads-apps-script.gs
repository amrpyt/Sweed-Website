/**
 * نسخة طلبات الموقع في شيت جوجل. بتستقبل من القاعدة بس، بكلمة تحقق.
 * أسماء الأعمدة في أول سطر، والطلب المكرر ما بيتكتبش مرتين.
 */
var COLUMNS = [
  ['رقم الطلب', function (d) { return d.requestId; }],
  ['الوقت', function (d) { return d.createdAt; }],
  ['تجربة', function (d) { return d.isTest ? 'تجربة' : ''; }],
  ['النوع', function (d) { return { booking: 'حجز', offer: 'عرض', whatsapp: 'واتساب' }[d.form]; }],
  ['الاسم', function (d) { return d.name; }],
  ['الواتساب', function (d) { return d.phone; }],
  ['العرض', function (d) { return d.offer; }],
  ['محتاج إيه', function (d) { return answer(d.need); }],
  ['أكتر حاجة تعباه', function (d) { return answer(d.pain); }],
  ['المجال', function (d) { return answer(d.sec); }],
  ['المرحلة', function (d) { return answer(d.stg); }],
  ['الهدف', function (d) { return answer(d.goal); }],
  ['صاحب القرار', function (d) { return answer(d.who); }],
  ['النشاط ومكانه', function (d) { return d.activity; }],
  ['ملاحظة العميل', function (d) { return d.message; }],
  ['التاريخ', function (d) { return d.date; }],
  ['الساعة', function (d) { return d.hour; }],
  ['المكان', function (d) { return d.place; }],
  ['الموافقة', function (d) { return d.consent ? d.consent.version : ''; }],
  ['الصفحة', function (d) { return d.page; }],
  ['جاي من', function (d) { return d.source; }],
  ['الحملة', function (d) { return d.utm ? [d.utm.source, d.utm.medium, d.utm.campaign].filter(Boolean).join('، ') : ''; }],
  ['كود QR', function (d) { return d.qr; }],
];

function answer(a) {
  return a ? a.text || a.shown : '';
}

/* أي كلام بيبدأ بعلامة معادلة بيتكتب نص. */
function plain(v) {
  v = v === undefined || v === null ? '' : String(v);
  return /^\s*[=+\-@\t\r]/.test(v) ? "'" + v : v;
}

function doPost(e) {
  var reply = function (ok) {
    return ContentService.createTextOutput(JSON.stringify({ ok: ok })).setMimeType(ContentService.MimeType.JSON);
  };
  var props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse(e.postData.contents);
    var secret = props.getProperty('SECRET');
    if (!secret || body.secret !== secret || !body.lead || !body.lead.requestId) return reply(false);
    lock.waitLock(10000);
    var book = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    var sheet = book.getSheetByName('الطلبات');
    if (!sheet) {
      sheet = book.insertSheet('الطلبات');
      sheet.setRightToLeft(true);
    }
    if (sheet.getLastRow() === 0) {
      sheet.appendRow(COLUMNS.map(function (c) { return c[0]; }));
      sheet.setFrozenRows(1);
    }
    var numbers = sheet.getRange(1, 1, sheet.getLastRow(), 1).getValues().map(function (r) { return String(r[0]); });
    if (numbers.indexOf(String(body.lead.requestId)) < 0)
      sheet.appendRow(COLUMNS.map(function (c) { return plain(c[1](body.lead)); }));
    return reply(true);
  } catch (error) {
    /* من غير أي بيانات عميل في السجل. */
    console.error('request not saved');
    return reply(false);
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
