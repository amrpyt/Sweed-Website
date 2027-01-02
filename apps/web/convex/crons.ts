import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval("إرسال اللي في الطابور", { minutes: 1 }, internal.delivery.run, {});
crons.interval("إرسال اللي فات للسي ار ام", { minutes: 10 }, internal.outbox.sendMissed, {});
crons.interval("تذكير اللي سكت في نص الأسئلة", { minutes: 15 }, internal.whatsapp.remind, {});
crons.cron("النسخة الاحتياطية", "17 1 * * *", internal.backup.run, {});
crons.cron("مسح اللي عدت مدته", "47 2 * * *", internal.settings.removeOld, {});
crons.interval("مسح الحدود المنتهية", { hours: 1 }, internal.limits.removeExpired, {});

export default crons;
