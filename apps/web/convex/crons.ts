import { cronJobs } from "convex/server";
import { internal } from "./_generated/api";

const crons = cronJobs();

crons.interval("إرسال اللي في الطابور", { minutes: 1 }, internal.delivery.run, {});
crons.interval("مسح الحدود المنتهية", { hours: 1 }, internal.limits.removeExpired, {});

export default crons;
