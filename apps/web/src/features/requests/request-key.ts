/**
 * مفتاح الطلب. بيفضل هو هو طول ما الكلام ما اتغيرش، فالمحاولة التانية ما بتسجلش الطلب مرتين.
 * وأي تعديل بيطلع مفتاح جديد، عشان السيرفر ما يرجعش رقم الطلب القديم ويضيع التعديل.
 */
export function requestKeys() {
  let key = "";
  let sent = "";
  return {
    for(body: object) {
      const now = JSON.stringify(body);
      if (!key || now !== sent) {
        sent = now;
        key = crypto.randomUUID();
      }
      return key;
    },
    /** بعد ما الطلب يتسجل، اللي بعده طلب جديد حتى لو نفس الكلام. */
    done() {
      key = "";
    },
  };
}
