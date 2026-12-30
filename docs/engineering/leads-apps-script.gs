/**
 * سكريبت استقبال الطلبات من موقع سويد.
 *
 * بيحفظ الطلب في شيت، وبيبعت إيميل للمسؤول، وبيرجع { "ok": true }.
 * خطوات التركيب مكتوبة في آخر الملف.
 */
function doPost(e) {
  var out = function (o) {
    return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  };
  var props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  try {
    var b = JSON.parse(e.postData.contents);
    if (!b || !props.getProperty('SECRET') || b.secret !== props.getProperty('SECRET')) return out({ ok: false });
    var d = b.lead;
    lock.waitLock(10000);
    var ss = SpreadsheetApp.openById(props.getProperty('SHEET_ID'));
    var sh = ss.getSheetByName('الطلبات') || ss.insertSheet('الطلبات');
    var safe = function (v) {
      v = v === undefined || v === null ? '' : String(v);
      return /^[=+\-@\t\r]/.test(v) ? "'" + v : v;
    };
    var ids = sh.getLastRow() > 0 ? sh.getRange(1, 1, sh.getLastRow(), 1).getValues().map(String) : [];
    var at = ids.indexOf(String(d.requestId));
    var a = d.answers || {};
    if (b.type === 'answers') {
      if (at < 0) return out({ ok: false });
      sh.getRange(at + 1, 16, 1, 5).setValues([[safe(a.sec), safe(a.stg), safe(a.goal), safe(a.who), safe(a.need)]]);
      return out({ ok: true });
    }
    if (at >= 0) return out({ ok: true });
    var cache = CacheService.getScriptCache();
    var key = 'p' + d.phone;
    var n = Number(cache.get(key) || 0);
    if (n >= 3) return out({ ok: true, repeated: true });
    var u = d.utm || {};
    sh.appendRow([d.requestId, d.createdAt, d.name, d.phone, d.activity, d.city, d.serviceId, d.packageId,
      d.note, d.consent ? 'موافق' : 'لا', d.page, d.source, u.source, u.campaign, d.qr,
      a.sec, a.stg, a.goal, a.who, a.need].map(safe));
    cache.put(key, String(n + 1), 21600);
    try {
      MailApp.sendEmail(props.getProperty('NOTIFY_EMAIL'), 'طلب جديد من الموقع ' + d.requestId,
        'الاسم: ' + d.name + '\nالموبايل: ' + d.phone + '\nالنشاط: ' + d.activity +
        '\nالمدينة: ' + d.city + '\nالخدمة: ' + (d.serviceId || d.packageId || 'مش محدد') +
        '\nالكلام: ' + (d.note || '') + '\nالصفحة: ' + d.page);
    } catch (mailErr) { console.error('mail failed'); }
    return out({ ok: true });
  } catch (err) {
    console.error('lead failed');
    return out({ ok: false });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}
